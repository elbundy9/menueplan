# Menüplan für iPhone und iPad

Expo-App (SDK 58), die den Wochen-Menüplan aus dem Hauptordner als iOS-App ausliefert. Verteilt wird sie über TestFlight, ohne Mac. Mindestversion: iOS 17.5, weil das Design die CSS-Funktion `light-dark()` braucht.

## Aufbau

- `scripts/webdaten.mjs` packt `index.html`, alle Skripte und Schriften in eine einzige Seite (`src/webdaten.ts`, wird erzeugt und nicht eingecheckt). Die Webdateien bleiben unverändert.
- `web/bruecke.js` läuft in der Seite und leitet Speichern, PDF, Teilen, Kopieren und Links ans iPhone weiter.
- `App.tsx` ist die Gegenseite in der App.
- `src/speicher.ts` sichert Pläne, Regeln und eigene Gerichte als Datei im Dokumente-Ordner der App.

Gewählt wurde das Einbetten statt einer nativ neu gebauten Oberfläche: Web und App behalten einen gemeinsamen Code. Für den öffentlichen App Store wäre das ein Risiko, für TestFlight im Team genügt es.

## Einrichten (einmalig)

Nötig sind ein Konto bei [Expo](https://expo.dev/signup), eine Mitgliedschaft im [Apple Developer Program](https://developer.apple.com/programs/) und ein Computer mit Node.js (Windows, Mac oder Linux).

```sh
git clone https://github.com/elbundy9/menueplan
cd menueplan/mobile
npm install
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --platform ios --profile production --auto-submit
```

Der letzte Befehl fragt nach der Apple-ID und legt Zertifikate, App-Eintrag und den App-Store-Connect-Schlüssel an. `init` trägt die Projektnummer in `app.json` ein, diese Änderung einchecken.

Danach in [App Store Connect](https://appstoreconnect.apple.com) die Personen unter «Benutzer und Zugriff» einladen und bei der App unter «TestFlight» in eine interne Gruppe aufnehmen (bis 100 Personen, ohne Prüfung durch Apple). Alle installieren die App «TestFlight» und nehmen die Einladung an.

## Neue Version

```sh
npx eas-cli@latest build --platform ios --profile production --auto-submit
```

TestFlight-Versionen laufen nach 90 Tagen ab. `.eas/workflows/testflight.yml` baut deshalb alle zwei Monate automatisch eine neue. Dafür muss das GitHub-Repository im Expo-Projekt verbunden sein (Basisordner `mobile`).

## Prüfen

- `npm run pruefen`: Webdateien einpacken und Typen prüfen
- `npx eas-cli@latest build --platform ios --profile simulator`: Testbuild für den Simulator, ohne Apple-Konto

## Grenzen

- Geteilte Pläne öffnen sich im Browser. In die App kommen sie über «Plan aus Link einfügen».
- Jedes Gerät hat eigene Pläne, es gibt keinen gemeinsamen Speicher.
