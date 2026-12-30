import { HTML } from './webdaten';

// Gleiche Adresse wie die Webseite: Geteilte Links zeigen dadurch auf die Webseite und gehen auf jedem Gerät
export const ADRESSE = 'https://elbundy9.github.io/menueplan/';

/** Setzt den gespeicherten Stand in die Seite ein. */
export function seiteMit(stand: string | null) {
  // «<» maskieren, damit ein Gerichtename die Seite nicht beenden kann
  const json = (stand ?? 'null').replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return HTML.replace('<!--START-->', () => `<script>window.__start=${json}</script>`);
}
