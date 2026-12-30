// Reine Logik ohne Oberfläche: Saison, Zutaten, Planung, Regeln, Einkauf
const TAGE=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag'],KURZ=['Mo','Di','Mi','Do','Fr'];
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const STUFEN=[['a','5 bis 6 Jahre',.8],['b','7 bis 9 Jahre',1],['c','10 bis 12 Jahre',1.25],['d','13 bis 14 Jahre',1.45]];
const STANDARD={days:[0,1,2,3,4],max:2,fisch:1,fischzaehlt:false,schwein:true,ohne:'',suess:true,kids:{a:6,b:10,c:6,d:2},vegi:3,tagkids:{},tagart:{},fav:{},weg:{}};

const inSaison=(s,m)=>{if(!s)return true;const [a,b]=s.split('-').map(Number);return a<=b?m>=a&&m<=b:m>=a||m<=b};
function zutaten(ing,m){ // "rueebli 60,SAISON 120" -> [[key,menge],…]
  const out=[];
  if(ing)for(const t of ing.split(',')){const [k,q]=t.trim().split(' ');
    if(k=='SAISON')for(const x of MIX[m].split(' '))out.push([x,q/3]);else if(ING[k])out.push([k,+q])}
  return out}
const passt=(g,m)=>g.eigen?inSaison(g.saison,m):zutaten(g.ing,m).every(([k])=>inSaison(ING[k].s,m));
const allergene=(g,m)=>[...new Set((g.eigen?g.alg||'':zutaten(g.ing,m).map(([k])=>ING[k].a).join('')).split(''))].filter(x=>ALLERGENE[x]);
const frisch=(g,m)=>[...new Set(zutaten(g.ing,m).filter(([k])=>ING[k].g=='g'&&k!='zwiebel'&&k!='kartoffel'&&inSaison(ING[k].s,m)).map(([k])=>k))];

function montag(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-(x.getDay()+6)%7);return x}
function plus(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
function wocheId(mo){const d=plus(mo,3),j=d.getFullYear(),erster=montag(new Date(j,0,4));return j+'-W'+String(1+Math.round((mo-erster)/6048e5)).padStart(2,'0')}
const monat=(mo,t)=>plus(mo,t).getMonth()+1;
function zufall(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function erlaubt(g,cfg,m){
  if(!passt(g,m)||cfg.weg[g.id])return false;
  if(!cfg.schwein&&g.art=='s')return false;
  return !allergene(g,m).some(a=>cfg.ohne.includes(a))}

// frueher: [{abstand:Wochen, ids:[…]}] – damit sich Gerichte nicht wiederholen
// arten: je Tag 'vegi', 'fleisch' oder 'fisch'. Fehlt der Eintrag, entscheidet der Zufall innerhalb der Höchstzahlen
function plane(mo,tage,cfg,alle,frueher,alt,seed,arten={}){
  const rnd=zufall(seed),alt2=alt||{},pools={},fest={},frei=[];
  for(const t of tage){if(alt2[t]?.l)fest[t]=alt2[t];else frei.push(t);pools[t]=alle.filter(g=>erlaubt(g,cfg,monat(mo,t)))}
  const dich=id=>alle.find(g=>g.id==id),fg=Object.values(fest).map(e=>dich(e.m)).filter(Boolean);
  const hatF=fg.filter(g=>g.k=='fleisch').length,hatX=fg.filter(g=>g.k=='fisch').length,n=tage.length;
  // zuerst die von Hand gewählten Arten, soweit sie unter die Höchstzahl passen
  const soll={};let nF=hatF,nX=hatX;const platz=()=>cfg.max-nF-(cfg.fischzaehlt?nX:0);
  for(const t of frei){const a=arten[t];if(a=='vegi')soll[t]=a;
    else if(a=='fleisch'){soll[t]=platz()>0?a:'vegi';if(soll[t]==a)nF++}
    else if(a=='fisch'){soll[t]=!cfg.fischzaehlt||platz()>0?a:'vegi';if(soll[t]==a)nX++}}
  const offen=frei.filter(t=>!soll[t]),bis=x=>rnd()*(Math.max(0,x)+1)|0,extra=[];
  if(offen.length&&(!cfg.fischzaehlt||platz()>0)&&bis(Math.min(1,cfg.fisch-nX))){extra.push('fisch');nX++}
  for(let i=bis(Math.min(platz(),n>=4?2:1,offen.length-extra.length));i>0;i--)extra.push('fleisch');
  while(extra.length<offen.length)extra.push('vegi');
  let best=null,bw=1e9;
  const nah={};for(const f of frueher)for(const id of f.ids)nah[id]=Math.max(nah[id]||0,60/f.abstand);
  const mix=a=>{for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  for(let v=0;v<500;v++){
    mix(extra);const art1={...soll};offen.forEach((t,i)=>art1[t]=extra[i]);
    const plan={},benutzt=new Set(fg.map(g=>g.id));let ok=true;
    for(const t of tage)if(fest[t])plan[t]=dich(fest[t].m);
    frei.forEach((t,i)=>{let p=pools[t].filter(g=>g.k==art1[t]&&!benutzt.has(g.id));
      if(!p.length)p=pools[t].filter(g=>g.k=='vegi'&&!benutzt.has(g.id));
      if(!p.length){ok=false;return}const g=p[rnd()*p.length|0];plan[t]=g;benutzt.add(g.id)});
    let w=ok?0:500;const st={},art={},x={h:0,b:0,z:0,u:0};let vor=null,vt=-9;
    for(const t of tage){const g=plan[t];if(!g)continue;
      w+=(nah[g.id]||0)-(cfg.fav[g.id]?7:0)-Math.min(6,zutaten(g.ing,monat(mo,t)).filter(([k])=>ING[k].g=='g'&&ING[k].s).length*3);
      st[g.st]=(st[g.st]||0)+1;if(g.k!='vegi')art[g.art]=(art[g.art]||0)+1;
      for(const c in x)if((g.x||'').includes(c))x[c]++;
      if(vor&&t-vt==1){if(vor.st==g.st)w+=30;if(vor.k==g.k&&g.k!='vegi')w+=15}vor=g;vt=t}
    for(const s in st)w+=Math.max(0,st[s]-1)*9+Math.max(0,st[s]-2)*40;
    for(const a in art)w+=(art[a]-1)*20;
    if(n>=3&&!x.h)w+=60;w+=Math.max(0,x.b-1)*100+Math.max(0,x.z-(cfg.suess?1:0))*200+Math.max(0,x.u-1)*40+(x.z?4:0);
    if(w<bw){bw=w;best=plan}}
  const e={},bs=new Set(),ds=new Set();let milch=0;
  for(const t of tage)if(fest[t]){e[t]={...fest[t]};bs.add(fest[t].s);ds.add(fest[t].d)}
  for(const t of frei){const g=best?.[t];if(!g)continue;const m=monat(mo,t);
    const b=beilage(g,m,cfg,bs,rnd),d=dessert(g,m,cfg,ds,rnd,milch);bs.add(b);ds.add(d);
    if(DESSERTS.find(y=>y.id==d)?.a=='m')milch++;e[t]={m:g.id,s:b,d,l:false}}
  return e}
const waehl=(liste,wert,rnd)=>{let b=null,bw=1e9;for(const x of liste){const w=wert(x)+rnd()*10;if(w<bw){bw=w;b=x}}return b?b.id:''};
function beilage(g,m,cfg,weg,rnd){
  const suppe=(g.x||'').includes('z')?'u':'s',eigen=new Set(zutaten(g.ing,m).map(z=>z[0]));
  return waehl(BEILAGEN.filter(b=>b.a==suppe&&erlaubt(b,{...cfg,weg:{},schwein:true},m)),b=>(weg.has(b.id)?60:0)+zutaten(b.ing,m).filter(([k])=>eigen.has(k)&&ING[k].g=='g').length*12-zutaten(b.ing,m).filter(([k])=>ING[k].g=='g'&&ING[k].s).length*2,rnd)}
function dessert(g,m,cfg,weg,rnd,milch){
  const eigen=new Set(zutaten(g.ing,m).map(z=>z[0])),suess=(g.x||'').includes('z');
  return waehl(DESSERTS.filter(d=>erlaubt(d,{...cfg,weg:{},schwein:true},m)),d=>(weg.has(d.id)?60:0)+(d.a=='m'?(milch>=2||suess?50:4):0)+zutaten(d.ing,m).filter(([k])=>eigen.has(k)).length*25-zutaten(d.ing,m).filter(([k])=>ING[k].s).length*4,rnd)}

function regeln(mo,tage,e,cfg,alle,arten={}){
  const gs=tage.map(t=>[t,alle.find(g=>g.id==e[t]?.m)]).filter(x=>x[1]),z=f=>gs.filter(([,g])=>f(g)).length;
  const fl=z(g=>g.k=='fleisch'),fi=z(g=>g.k=='fisch'),hu=z(g=>(g.x||'').includes('h')),pa=z(g=>(g.x||'').includes('b')),su=z(g=>(g.x||'').includes('z')),n=gs.length;
  const nichtS=gs.filter(([t,g])=>!passt(g,monat(mo,t))),st=new Set(gs.map(([,g])=>g.st)).size,zaehl=fl+(cfg.fischzaehlt?fi:0);
  const r=[[zaehl<=cfg.max,`${zaehl} von höchstens ${cfg.max} ${cfg.fischzaehlt?'Fleisch- und Fischgerichten':'Fleischgerichten'}`],
    [fi<=Math.max(1,tage.filter(t=>arten[t]=='fisch').length),`${fi}× Fisch`],[n-fl-fi>0||n<3,`${n-fl-fi}× vegetarisch`],
    [!nichtS.length,nichtS.length?`Nicht in Saison: ${nichtS.map(([,g])=>g.n).join(', ')}`:'Alles in Saison']];
  if(n>=3)r.push([hu>=1,hu?`${hu}× Hülsenfrüchte`:'Keine Hülsenfrüchte']);
  r.push([pa<=1,pa?`${pa}× paniert`:"nichts Paniertes"]);if(su)r.push([su<=1,`${su}× süsse Hauptspeise`]);
  if(n>=3)r.push([st>=Math.min(3,n-1),`${st} verschiedene Sättigungsbeilagen`]);
  return r}

// Kinderzahl eines Tages: Eintrag für genau diesen Tag, sonst für den Wochentag, sonst Grundwert
function kinderAm(cfg,t,p){const x=p?.kinder?.[t]||cfg.tagkids?.[t]||{...cfg.kids,vegi:cfg.vegi},r={};let n=0,f=0;
  for(const [k,,w] of STUFEN){r[k]=+x[k]||0;n+=r[k];f+=r[k]*w}return {...r,vegi:Math.min(n,+x.vegi||0),n,f}}
function einkauf(mo,tage,e,cfg,alle,p){
  const l={},eig=[],kinder={};
  const dazu=(k,q,t)=>{const x=l[k]??={q:0,t:new Set()};x.q+=q;x.t.add(t)};
  for(const t of tage){const m=monat(mo,t),x=e[t],K=kinder[t]=kinderAm(cfg,t,p),faktor=K.f,vq=K.n?K.vegi/K.n:0;if(!x||!K.n)continue;const g=alle.find(y=>y.id==x.m);
    if(g){if(g.eigen)for(const z of g.zeilen||[])eig.push({n:z.n,u:z.u||"g",q:z.q?z.q*faktor:0,t});
      else{for(const [k,q] of zutaten(g.ing,m))dazu(k,q*faktor*(ING[k].g=='f'?1-vq:1),t);
        if(vq&&g.vi)for(const [k,q] of zutaten(g.vi,m))dazu(k,q*faktor*vq,t)}}
    for(const y of [BEILAGEN.find(b=>b.id==x.s),DESSERTS.find(d=>d.id==x.d)])if(y)for(const [k,q] of zutaten(y.ing,m))dazu(k,q*faktor,t)}
  for(const k in l)if(l[k].q<.01)delete l[k];
  return {kinder,l,eig}}
function menge(k,q){const I=ING[k]||{n:'',u:''},ml=I.n.includes('(ml)');if(I.u)return Math.ceil(q)+' '+I.u;
  if(q>=1000)return (Math.ceil(q/100)/10).toLocaleString('de-CH',{minimumFractionDigits:1})+(ml?' l':' kg');return Math.ceil(q/10)*10+(ml?' ml':' g')}
const nameOhne=k=>ING[k].n.replace(' (ml)','');
if(typeof module!='undefined')module.exports={};
