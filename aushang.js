// Aushang als Zeichnung: graues Blatt, helle Flächen, Tage in Schreibschrift, Menüs in blauer Handschrift. Masse in mm.
const AUSHANG={
  farben:['#d58fbd','#3f97d3','#e3a03c','#8a72c4','#5fa87a'],tinte:'#2b3fa3',schatten:'#26436f',strich:'#2a2a2e',
  // je Anzahl Tage: Felder [x, y, Breite, Höhe] und Zeichnungen [Art, x, y, Grösse, Drehung]
  plan:{
    1:{f:[[42,76,126,112]],z:[['pasta',160,42,1.15,.2],['glas',18,196,1.2,-.12],['eier',122,214,1.25,.06]]},
    2:{f:[[24,50,112,88],[74,160,116,88]],z:[['pasta',154,58,1.15,.2],['glas',24,170,1.15,-.12],['eier',22,232,1.05,.05]]},
    3:{f:[[54,42,102,70],[10,118,102,70],[92,198,106,76]],z:[['pasta',164,52,1.05,.2],['glas',128,122,1.1,-.12],['eier',20,216,1.15,.06]]},
    4:{f:[[60,38,104,64],[6,106,98,66],[104,134,102,68],[28,208,106,70]],z:[['pasta',172,48,1,.2],['glas',110,102,.68,-.12],['eier',145,224,1.05,.08]]},
    5:{f:[[5,38,101,66],[106,62,101,66],[5,116,101,66],[106,138,101,66],[14,204,108,72]],z:[['glas',150,35,.5,-.12],['pasta',174,210,.66,.2],['eier',128,240,.92,.06]]}}};

function zeichneDing(c,art){const S=AUSHANG.strich;c.lineWidth=.7;c.lineJoin=c.lineCap='round';c.strokeStyle=S;
  const weg=(p,f)=>{const w=new Path2D(p);if(f){c.fillStyle=f;c.fill(w)}c.stroke(w)};
  const kringel=(x,y)=>weg(`M${x} ${y}q3-1 3-3t-1.5-1.4q-1.6.6-.6 3t3.6 1.200q2.600-1 2.600-3.200t-1.500-1.300q-1.600.6-.6 3t3.400 1.100q2.400-1 2.400-3t-1.500-1.300q-1.600.8-.4 3.100t3 .3`);
  if(art=='pasta'){weg('M0 0H18V50H0Z','#fff');weg('M0 5H18');weg('M3 9H15V34H3Z','#e2bd72');for(let x=5;x<15;x+=2)weg(`M${x} 9V34`);weg('M0 34H18V46H0Z','#fff');
    c.fillStyle=S;c.font='900 4.6px "Londrina Solid"';c.textAlign='center';c.fillText('PASTA',9,39.4);c.save();c.scale(.8,.8);kringel(5.500,55);c.restore()}
  if(art=='glas'){weg('M7 8Q1 12 1 19V38Q1 44 7 44H29Q35 44 35 38V19Q35 12 29 8Z','#fff');weg('M4.500 20V37Q4.500 40.500 8 40.500H28Q31.500 40.500 31.500 37V20Q31.500 14 27 11H9Q4.500 14 4.500 20Z');
    weg('M5 2.500Q5 0 7.500 0H28.500Q31 0 31 2.500V8H5Z','#fff');for(let x=9;x<30;x+=4)weg(`M${x} 2.500V8`);weg('M1 18.500H35V33H1Z','#e3a5cb');
    c.fillStyle=S;c.font='900 6px "Londrina Solid"';c.textAlign='center';c.fillText('MAYO',16,25);kringel(10,30.500);weg('M29 22l1 2.600 2.600-1.200-1.200 2.600 2.600 1-2.600 1 1.200 2.600-2.600-1.200-1 2.600-1-2.600-2.600 1.200 1.200-2.600-2.600-1 2.600-1-1.200-2.600 2.600 1.200Z','#fff')}
  if(art=='eier'){weg('M3 16 7 2Q7.500 0 10 0H36Q38.500 0 39 2L43 16Z','#4a4a50');weg('M6.500 14 9.500 4H36.500L39.500 14Z','#5d5d64');
    for(const [x,y]of[[10,16],[19,15],[28,15],[37,16]]){c.beginPath();c.ellipse(x,y,3.900,5,0,0,7);c.fillStyle='#fff';c.fill();c.stroke()}
    weg('M1 17Q23 21 46 17L42 29Q40 33 36.500 29.500 33 34 28.500 29.500 24 34 19 29.500 14 34 10 29.500 6 33 4.500 29Z','#4a4a50');
    for(const x of[8,17.500,27.500,37.500]){c.beginPath();c.ellipse(x,20.500,4.300,4.600,0,Math.PI,0);c.closePath();c.fillStyle='#fff';c.fill();c.stroke()}
    weg('M1 17 4 21.500Q23 24 43 21.500L46 17');}}

async function aushangBild({woche,tage,fuss}){
  const F={kopf:'"Londrina Solid"',tag:'Pacifico',hand:'"Patrick Hand"'};
  await Promise.all([['900 40px '+F.kopf,'MENÜPLAN'],['40px '+F.tag,'Donnerstag'],['40px '+F.hand,'Gemüse äöü']].map(([f,t])=>Promise.race([document.fonts.load(f,t),new Promise(r=>setTimeout(r,6000))]).catch(()=>{})));
  const px=11.81,cv=document.createElement('canvas');cv.width=Math.round(210*px);cv.height=Math.round(297*px);
  const c=cv.getContext('2d');c.scale(px,px);c.lineJoin=c.lineCap='round';c.textBaseline='alphabetic';
  c.fillStyle='#e6e8ec';c.fillRect(0,0,210,297);
  // Kopf
  c.fillStyle=AUSHANG.strich;c.textAlign='left';c.font=`900 20px ${F.kopf}`;c.fillText('MENÜPLAN',28,25);const kb=c.measureText('MENÜPLAN').width;
  c.font=`900 7px ${F.kopf}`;const wx=28+kb+6;c.fillText('Woche',wx,20);const ww=c.measureText('Woche ').width+1;
  c.fillStyle=AUSHANG.tinte;let gr=8;do{c.font=`${gr}px ${F.hand}`;gr-=.2}while(c.measureText(woche).width>184-wx-ww&&gr>4);
  c.fillText(woche,wx+ww,19.500);c.strokeStyle=AUSHANG.tinte;c.lineWidth=.45;c.beginPath();c.moveTo(wx+ww,21.500);c.lineTo(wx+ww+c.measureText(woche).width,21.200);c.stroke();
  c.strokeStyle=AUSHANG.strich;c.lineWidth=1.100;for(const s of[1,-1]){c.save();c.translate(s==1?0:210,0);c.scale(s,1);for(const[a,b,d,e]of[[17,8,22,13],[12,15,21,17.500],[13,23,21,22]]){c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()}c.restore()}
  const L=AUSHANG.plan[Math.max(1,Math.min(5,tage.length))];
  // Umbruch: eine Schriftgrösse für das ganze Blatt, so gross wie alle Felder es erlauben
  const brich=(t,b)=>{const o=[];let z='';for(const w of t.split(/(?<= )|(?<=[a-zäöü]-)(?=[A-ZÄÖÜ])/)){const n=z+w;if(c.measureText(n.trimEnd()).width>b&&z){o.push(z.trimEnd());z=w}else z=n}if(z)o.push(z.trimEnd());
    // «mit» und «und» nicht am Zeilenende stehen lassen
    for(let i=0;i<o.length-1;i++){const m=o[i].match(/^(.+) (mit|und|an|auf|vom|in)$/);if(m&&c.measureText(m[2]+' '+o[i+1]).width<=b){o[i]=m[1];o[i+1]=m[2]+' '+o[i+1]}}return o};
  const setze=g=>tage.map((d,i)=>{const [,,b,h]=L.f[i];let y=0;const o=[];for(const [t,art]of d.zeilen){const s=art=='klein'?Math.max(g*.62,3.300):g;c.font=`${s}px ${F.hand}`;if(art=='klein'&&o[o.length-1]?.[3]!='klein')y+=1;for(const z of brich(t,b-15)){y+=s*(art=='klein'?1.150:1.220);o.push([z,s,y,art])}}return {o,h:y,ok:y<=h-21*(tage.length<3?1.200:1)&&o.every(x=>{c.font=`${x[1]}px ${F.hand}`;return c.measureText(x[0]).width<=b-10})}});
  let g=tage.length<3?10.500:8.400,s;do{s=setze(g);g-=.15}while(!s.every(x=>x.ok)&&g>4.200);
  // helle Flächen
  tage.forEach((d,i)=>{const [x,y,b,h]=L.f[i],r=[.52,.46,.5,.48,.54][i%5];c.fillStyle='#f6f7f9';c.beginPath();
    c.moveTo(x+b*r,y+5);c.bezierCurveTo(x+b*1.020,y+3,x+b*1.040,y+h*.4,x+b*.98,y+h*.68);c.bezierCurveTo(x+b*.93,y+h*1.040,x+b*.5,y+h*1.060,x+b*.26,y+h);c.bezierCurveTo(x-b*.04,y+h*.95,x-b*.02,y+h*.5,x+b*.04,y+h*.3);c.bezierCurveTo(x+b*.1,y+4,x+b*.3,y+5,x+b*r,y+5);c.fill()});
  for(const [a,x,y,k,w]of L.z){c.save();c.translate(x,y);c.rotate(w);c.scale(k,k);zeichneDing(c,a);c.restore()}
  tage.forEach((d,i)=>{const [x,y]=L.f[i],k=tage.length<3?1.250:1;
    // Tagesname mit räumlichem Schatten
    c.save();c.translate(x+4,y+11);c.rotate([-.02,-.1,.03,.05,-.03][d.t]);c.font=`${12.500*k}px ${F.tag}`;c.textAlign='left';
    c.strokeStyle=c.fillStyle=AUSHANG.schatten;c.lineWidth=1.500;for(let j=1.800;j>=0;j-=.15){c.strokeText(d.name,-j*.45,j);}
    c.strokeStyle=AUSHANG.strich;c.lineWidth=1.100;c.strokeText(d.name,0,0);c.fillStyle=AUSHANG.farben[d.t];c.fillText(d.name,0,0);
    c.restore();
    for(const [z,gr,yy,art]of s[i].o){c.font=`${gr}px ${F.hand}`;c.fillStyle=art=='klein'?'#4d5570':AUSHANG.tinte;c.fillText(z,x+9,y+15*k+[0,-1,1.500,3,0][d.t]+yy)}});
  c.fillStyle='#4d5570';c.textAlign='center';c.font=`4.400px ${F.hand}`;c.fillText(fuss,105,289);
  return cv}
