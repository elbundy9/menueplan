import * as Clipboard from 'expo-clipboard';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Share, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import { ADRESSE, seiteMit } from './src/seite';
import { ladeStand, sichereStand } from './src/speicher';

SplashScreen.preventAutoHideAsync();

const oeffne = async (url: string) => {
  if (!/^https?:\/\//.test(url)) throw new Error('Unbekannte Adresse');
  await WebBrowser.openBrowserAsync(url);
};

export default function App() {
  const web = useRef<WebView<object>>(null);
  const [farbe, setFarbe] = useState('#66224f');
  const [lauf, setLauf] = useState(0);
  // Bei jedem Neustart der Seite den zuletzt gesicherten Stand einsetzen
  const source = useMemo(() => ({ html: seiteMit(ladeStand()), baseUrl: ADRESSE }), [lauf]);
  const { width, height } = useWindowDimensions();

  const erledige = useCallback(
    async (art: string, daten: any): Promise<unknown> => {
      // Auf dem iPad braucht das Teilen-Menü einen Platz, an dem es aufgeht
      const anchor = { x: width / 2, y: height / 2, width: 1, height: 1 };
      switch (art) {
        case 'bereit':
          return SplashScreen.hideAsync();
        case 'speichern':
          return sichereStand(daten);
        case 'farbe':
          return setFarbe(daten);
        case 'kopieren':
          return Clipboard.setStringAsync(daten);
        case 'einfuegen':
          return (await Clipboard.getUrlAsync()) || (await Clipboard.getStringAsync());
        case 'oeffnen':
          return oeffne(daten);
        case 'teilen':
          await Share.share({ title: daten.titel, url: daten.url });
          return;
        case 'datei': {
          const f = new File(Paths.cache, daten.name);
          f.writeSync(daten.inhalt, { encoding: 'base64' });
          return Sharing.shareAsync(f.uri, { anchor });
        }
        default:
          throw new Error(`Unbekannter Aufruf: ${art}`);
      }
    },
    [width, height],
  );

  const onMessage = async (e: WebViewMessageEvent) => {
    const { nr, art, daten } = JSON.parse(e.nativeEvent.data);
    let gut = true;
    let wert: unknown;
    try {
      wert = await erledige(art, daten);
    } catch (fehler) {
      gut = false;
      wert = String(fehler);
    }
    web.current?.injectJavaScript(`__antwort(${nr},${gut},${JSON.stringify(wert ?? null)});true`);
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={[styles.rahmen, { backgroundColor: farbe }]} edges={['top', 'left', 'right']}>
        <WebView<object>
          key={lauf}
          ref={web}
          source={source}
          originWhitelist={['*']}
          onMessage={onMessage}
          // Nur die eingepackte Seite läuft in der App, alles andere im Browserfenster
          onShouldStartLoadWithRequest={({ url }) => {
            if (url === 'about:blank' || url.split('#')[0] === ADRESSE) return true;
            oeffne(url).catch(() => {});
            return false;
          }}
          // iOS beendet die Seite bei Speichermangel, dann neu aufbauen
          onContentProcessDidTerminate={() => setLauf((n) => n + 1)}
          onError={() => SplashScreen.hideAsync()}
          contentInsetAdjustmentBehavior="never"
          allowsLinkPreview={false}
          bounces={false}
          webviewDebuggingEnabled={__DEV__}
          style={{ backgroundColor: farbe }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({ rahmen: { flex: 1 } });
