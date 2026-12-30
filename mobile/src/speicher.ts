import { File, Paths } from 'expo-file-system';

// Liegt im Dokumente-Ordner der App und ist damit Teil der iCloud-Sicherung des iPhones
const datei = () => new File(Paths.document, 'menueplan.json');
const neueDatei = () => new File(Paths.document, 'menueplan.neu.json');

function lies(f: File): string | null {
  try {
    if (!f.exists) return null;
    const text = f.textSync();
    const x = JSON.parse(text);
    return x && typeof x === 'object' && !Array.isArray(x) ? text : null;
  } catch (e) {
    console.warn('Stand nicht lesbar', e);
    return null;
  }
}

/** Gespeicherter Stand als JSON-Text, oder null, wenn es keinen lesbaren gibt. */
export function ladeStand(): string | null {
  const text = lies(datei());
  if (text) return text;
  // iOS löscht beim Ersetzen zuerst die alte Datei. Nach einem Absturz dazwischen liegt der Stand noch in der neuen.
  const rest = lies(neueDatei());
  if (rest) {
    try {
      neueDatei().moveSync(datei(), { overwrite: true });
    } catch (e) {
      console.warn('Stand nicht wiederhergestellt', e);
    }
  }
  return rest;
}

/** Zuerst daneben schreiben, dann ersetzen: Ein Absturz mittendrin zerstört den Stand nicht. */
export function sichereStand(text: string) {
  const neu = neueDatei();
  neu.writeSync(text);
  neu.moveSync(datei(), { overwrite: true });
}
