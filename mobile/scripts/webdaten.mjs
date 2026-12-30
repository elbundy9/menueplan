// Packt die Web-App aus dem Hauptordner samt Schriften und PDF-Bibliothek in eine einzige HTML-Seite.
// Die Webdateien selbst bleiben unverändert, die App braucht so kein Internet.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const hier = dirname(fileURLToPath(import.meta.url));
const wurzel = join(hier, '../..');
const lies = (n) => readFileSync(join(wurzel, n), 'utf8');
const skript = (code) => `<script>${code.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--')}</script>`;

let html = lies('index.html');
const ersetze = (muster, neu, was) => {
  const vorher = html;
  html = html.replace(muster, neu);
  if (html === vorher) throw new Error(`index.html hat sich geändert: ${was} nicht gefunden`);
};

ersetze(/url\(([\w-]+\.woff2)\)/g, (_, n) => `url(data:font/woff2;base64,${readFileSync(join(wurzel, n)).toString('base64')})`, 'Schriften');
ersetze(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g, '', 'Verweise auf Symbole');
// Vor den Skripten einsetzen: Die PDF-Bibliothek enthält selbst ein </body>
ersetze('</body>', () => `<!--START-->${skript(readFileSync(join(hier, '../web/bruecke.js'), 'utf8'))}</body>`, 'Seitenende');
ersetze(/<script src="([\w.-]+)"><\/script>/g, (_, n) => (n === 'app.js' ? skript(lies('jspdf.umd.min.js')) : '') + skript(lies(n)), 'Skripte');

const rest = html.replace(/<script>[\s\S]*?<\/script>/g, '').match(/<script src=|url\((?!data:)[\w./-]+\)/);
if (rest) throw new Error(`Diese Datei ist nicht eingepackt: ${rest[0]}`);

for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(code); // wirft bei beschädigtem Skript

writeFileSync(join(hier, '../src/webdaten.ts'), `// Erzeugt von scripts/webdaten.mjs, nicht von Hand ändern\nexport const HTML: string = ${JSON.stringify(html)};\n`);
console.log(`Web-App eingepackt: ${Math.round(html.length / 1024)} KB`);
