// Verbindet die Web-App mit dem iPhone. Läuft nach web.js und ersetzt nur, was in einer App anders geht.
{
  const offen = new Map();
  let nr = 0;
  const rufe = (art, daten) => new Promise((ok, fehler) => {
    offen.set(++nr, { ok, fehler });
    window.ReactNativeWebView.postMessage(JSON.stringify({ nr, art, daten }));
  });
  window.__antwort = (n, gut, wert) => {
    const o = offen.get(n);
    offen.delete(n);
    if (o) gut ? o.ok(wert) : o.fehler(new Error(wert));
  };

  // Speichern: Die Datei in der App ist massgebend, der Browserspeicher nur die Reserve
  const lokalWeb = lokal;
  let folge = 0;
  lokal = () => {
    lokalWeb();
    const f = ++folge;
    saveInfo = 'Speichert …';
    stand();
    rufe('speichern', JSON.stringify({ cfg, plaene, eigene })).then(
      () => { if (f == folge) { saveInfo = 'Gespeichert auf diesem Gerät'; stand(); } },
      () => { saveInfo = 'Speichern hat nicht geklappt'; stand(); toast('Speichern hat nicht geklappt. Prüfe den freien Speicherplatz.'); });
  };
  const start = window.__start;
  if (start) {
    cfg = { ...kopie(STANDARD), ...start.cfg };
    plaene = start.plaene || {};
    eigene = start.eigene || {};
    vorschlag = {};
    male();
  }

  // Dateien gehen ins Teilen-Menü: drucken, senden oder in «Dateien» sichern
  const base64 = (blob) => new Promise((ok, fehler) => {
    const r = new FileReader();
    r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1));
    r.onerror = () => fehler(r.error);
    r.readAsDataURL(blob);
  });
  dl = {
    save: async ({ filename, data }) => {
      await rufe('datei', { name: filename, inhalt: await base64(data) });
      // iOS meldet nicht, ob gesichert oder abgebrochen wurde. «declined» unterdrückt die Meldung «gespeichert».
      if (/\.pdf$/.test(filename)) throw { code: 'declined' };
    },
  };
  $('sichD').onclick = () => dl.save({
    filename: 'Menueplan-Sicherung-' + new Date().toISOString().slice(0, 10) + '.json',
    data: new Blob([JSON.stringify({ app: 'menueplan', v: 1, cfg, plaene, eigene })], { type: 'application/json' }),
  }).catch(() => toast('Die Sicherung konnte nicht erstellt werden.'));
  $('pdf').textContent = $('pdf2').textContent = 'Aushang drucken oder teilen';

  teile = (d) => rufe('teilen', { titel: d.title, url: d.url }).catch(() => toast('Teilen hat nicht geklappt.'));
  kopiere = (t) => rufe('kopieren', t).then(() => toast('Kopiert.'), () => toast('Kopieren hat nicht geklappt.'));

  // Links auf Rezepte öffnen sich über der App
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[target=_blank]');
    if (!a) return;
    e.preventDefault();
    rufe('oeffnen', a.href).catch(() => toast('Die Seite lässt sich nicht öffnen.'));
  });

  // Ein geteilter Plan öffnet sich im Browser. Über die Zwischenablage kommt er in die App.
  const knopf = document.createElement('button');
  knopf.id = 'planE';
  knopf.textContent = 'Plan aus Link einfügen';
  $('planT').after(knopf);
  knopf.onclick = async () => {
    const m = String(await rufe('einfuegen').catch(() => '')).match(/#plan=[\w-]+/);
    if (m) location.hash = m[0];
    else toast('Kopiere zuerst den Link eines geteilten Plans.');
  };
  $('sneu').previousElementSibling.textContent = 'Hast du etwas gefunden? Kopiere die Adresse des Rezepts und trage das Gericht hier ein.';
  $('inst').hidden = true;

  // Farbe der Statusleiste folgt der Jahreszeit
  let band = '';
  const farbe = () => {
    const f = getComputedStyle(document.body).getPropertyValue('--band').trim();
    if (f != band) rufe('farbe', (band = f));
  };
  new MutationObserver(farbe).observe(document.body, { attributes: true, attributeFilter: ['data-zeit'] });
  farbe();

  const css = document.createElement('style');
  css.textContent = 'body{-webkit-touch-callout:none;-webkit-text-size-adjust:100%}button,nav a{-webkit-user-select:none;touch-action:manipulation}main{padding-bottom:100px}#toast{bottom:44px}';
  document.head.append(css);
  rufe('bereit');
}
