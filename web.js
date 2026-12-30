// Zusätze für die eigenständige Web-App: PDF, Rezeptsuche, Teilen, Datensicherung, Installation
dl={save:async({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data);a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}};
$('pdf').hidden=$('pdf2').hidden=false;
// In der Android-App (APK) übernimmt die Hülle das Speichern, Teilen und Kopieren
const APK=self.Android;
if(APK){dl.save=async({filename,data})=>{const u=await new Promise((a,b)=>{const f=new FileReader;f.onload=()=>a(f.result);f.onerror=b;f.readAsDataURL(data)});
    const r=APK.speichere(filename,data.type||'application/octet-stream',u.slice(u.indexOf(',')+1));if(r=='wahl')throw {code:'declined'};if(r!='ok')throw Error(r)};
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>APK.kopiere(t)}})}

const PORTALE=[['Swissmilk','swissmilk.ch'],['Migusto','migusto.migros.ch'],['Betty Bossi','bettybossi.ch'],['FOOBY','fooby.ch'],['Love and Lemons (englisch)','loveandlemons.com'],['Ganzes Internet','']];
$('llauf').onclick=()=>$('sucheD').showModal();
$('sucheF').onsubmit=e=>{e.preventDefault();const q=$('sq').value.trim();if(!q)return;
  const w=[q,$('s-sai').checked?MON[M(2)-1]:'',$('s-m').checked?'ohne Milch':'',$('s-g').checked?'glutenfrei':''].filter(Boolean).join(' ');
  $('sliste').innerHTML=PORTALE.map(([n,d])=>`<li class="ger"><strong>${esc(n)}</strong><div class="reihe"><a href="https://www.google.com/search?q=${encodeURIComponent('Rezept '+w+(d?' site:'+d:''))}" target="_blank" rel="noopener">Rezepte ansehen</a></div></li>`).join('')};
$('sneu').onclick=()=>{$('sucheD').close();formular(null)};

// Rezept aus dem Browser an die App geteilt
{const p=new URLSearchParams(location.search);if(['title','text','url'].some(k=>p.get(k))){
  const t=[p.get('url'),p.get('text'),p.get('title')].filter(Boolean).join(' '),u=(t.match(/https?:\/\/\S+/)||[''])[0].slice(0,200);
  const n=(p.get('title')||(p.get('text')||'').replace(/https?:\/\/\S+/g,'')).split(/ [|–-] /)[0].trim().slice(0,90);
  history.replaceState(null,'',location.pathname+'#gerichte');male();
  formular({n,art:'v',st:'pasta',saison:'',x:'',alg:'',quelle:u,zeilen:[]},'Ergänze Art, Zutaten pro Kind und Allergene aus dem Rezept und speichere das Gericht.')}}

// Teilen: Der Plan steckt im Link hinter dem # und geht damit an keinen Server
async function teile(d){if(APK)return APK.teile(d.title,d.text+'\n'+d.url);if(navigator.share)try{return await navigator.share(d)}catch(e){if(e.name=='AbortError')return}
  try{await navigator.clipboard.writeText(d.url);toast('Der Link ist kopiert.')}catch{toast('Der Link konnte nicht kopiert werden.')}}
const hier=location.origin+location.pathname;
const zuText=x=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(x)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ausText=t=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
$('appT').onclick=()=>teile({title:'Wochen-Menüplan',text:'Menüplaner für den Mittagstisch',url:hier});
$('planT').onclick=()=>{const p=aktuell(),t=p.days.filter(t=>p.e[t]?.m).map(t=>{const e=p.e[t],g=dich(e.m);return [t,g?.eigen?{n:g.n,k:g.k}:e.m,e.s,e.d]});
  teile({title:titel(),text:titel(),url:hier+'#plan='+zuText({w:[mo.getFullYear(),mo.getMonth(),mo.getDate()],t})})};
let geteilt=null;
function zeigeGeteilt(){const m=location.hash.match(/^#plan=([\w-]+)$/);if(!m)return;
  history.replaceState(null,'',location.pathname+'#woche');
  try{const x=ausText(m[1]);if(!Array.isArray(x.w)||!x.w.every(Number.isInteger)||!Array.isArray(x.t))throw 0;
    const w=montag(new Date(...x.w.slice(0,3))),gesehen=new Set();if(isNaN(w))throw 0;
    const tage=x.t.filter(z=>Array.isArray(z)&&Number.isInteger(z[0])&&z[0]>=0&&z[0]<5&&!gesehen.has(z[0])&&gesehen.add(z[0])).map(([t,g,s,d])=>{
      const b=typeof g=='string'?GERICHTE.find(y=>y.id==g):null,k=b?b.k:ARTF[g?.k]?g.k:'vegi';
      return {t,g:b,k,n:b?b.n:String(g?.n||'Unbekanntes Gericht').slice(0,90),s:BEILAGEN.find(y=>y.id==s),d:DESSERTS.find(y=>y.id==d)}});
    if(!tage.length)throw 0;geteilt={w,tage};
    $('teilW').textContent=`${datum(w)} bis ${datum(plus(w,4),1)}`;
    $('teilL').innerHTML=tage.map(z=>`<li><span class="klein">${TAGE[z.t]}, ${esc(ARTF[z.k][0])}</span><br><strong>${esc(z.n)}</strong><br><span class="klein">${esc([z.s?.n,z.d?.n].filter(Boolean).join(', '))}</span></li>`).join('');
    $('teilH').textContent=[tage.some(z=>!z.g)?'Eigene Gerichte der anderen Person werden nicht übernommen.':'',plaene[wocheId(w)]?'Dein gespeicherter Plan für diese Woche wird dabei ersetzt.':''].filter(Boolean).join(' ');
    $('teilJa').hidden=!tage.some(z=>z.g);mo=w;male();$('teilD').showModal()}
  catch{toast('Dieser Link enthält keinen lesbaren Menüplan.')}}
$('teilJa').onclick=()=>{const {w,tage}=geteilt,k=wocheId(w),e={},ok=tage.filter(z=>z.g).sort((a,b)=>a.t-b.t);mo=w;
  for(const z of ok)e[z.t]={m:z.g.id,s:z.s?.id||'',d:z.d?.id||'',l:false};
  $('teilD').close();aendere(p=>{p.days=ok.map(z=>z.t);p.e=e;p.arten={}});toast('Der Plan ist übernommen.')};
addEventListener('hashchange',zeigeGeteilt);zeigeGeteilt();

// Datensicherung als Datei
const sichere=async f=>{try{await dl.save(f);if(APK)toast('Die Sicherung liegt in den Downloads.')}catch(e){if(e?.code!='declined')toast('Die Sicherung konnte nicht gespeichert werden.')}};
$('sichD').onclick=()=>sichere({filename:'Menueplan-Sicherung-'+new Date().toISOString().slice(0,10)+'.json',data:new Blob([JSON.stringify({app:'menueplan',v:1,cfg,plaene,eigene})],{type:'application/json'})});
$('ladeD').onclick=()=>$('datei').click();
const istObj=x=>!!x&&typeof x=='object'&&!Array.isArray(x);
let einlesen=null;
$('datei').onchange=async()=>{const f=$('datei').files[0];$('datei').value='';if(!f)return;
  try{const x=JSON.parse(await f.text());if(x.app!='menueplan'||![x.cfg,x.plaene,x.eigene].every(istObj))throw 0;einlesen=x;
    $('ladeT').textContent=`Die Datei enthält ${Object.keys(x.plaene).length} Wochenpläne und ${Object.keys(x.eigene).length} eigene Gerichte. Sie ersetzt alles, was jetzt auf diesem Gerät gespeichert ist.`;$('ladeDlg').showModal()}
  catch{toast('Diese Datei ist keine Sicherung des Menüplans.')}};
$('ladeJa').onclick=()=>{if(!einlesen)return;cfg={...kopie(STANDARD),...einlesen.cfg};plaene=einlesen.plaene;eigene=einlesen.eigene;einlesen=null;vorschlag={};lokal();$('ladeDlg').close();male();toast('Die Sicherung ist geladen.')};

// Installation und Betrieb ohne Internet
let frage=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();frage=e;$('inst').hidden=false});
addEventListener('appinstalled',()=>{$('inst').hidden=true;toast('Die App ist installiert.')});
$('inst').onclick=async()=>{if(!frage)return;frage.prompt();await frage.userChoice;frage=null;$('inst').hidden=true};
if(!APK&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
