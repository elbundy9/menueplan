import { File, Paths } from 'expo-file-system';

// Liegt im Dokumente-Ordner der App und ist damit Teil der iCloud-Sicherung des iPhones
const datei = () => new File(Paths.document, 'menueplan.json');

/** Gespeicherter Stand als JSON-Text, oder null, wenn es keinen lesbaren gibt. */
export function ladeStand(): string | null {
  try {
    const f = datei();
    if (!f.exists) return null;
    const text = f.textSync();
    const x = JSON.parse(text);
    return x && typeof x === 'object' && !Array.isArray(x) ? text : null;
  } catch (e) {
    console.warn('Stand nicht lesbar', e);
    return null;
  }
}

/** Zuerst daneben schreiben, dann ersetzen: Ein Absturz mittendrin zerstört den alten Stand nicht. */
export function sichereStand(text: string) {
  const neu = new File(Paths.document, 'menueplan.neu.json');
  neu.writeSync(text);
  neu.moveSync(datei(), { overwrite: true });
}
