(()=>{
'use strict';
const palettes=[
['#082c31','#16534e','#ffc96b','#defff9','#164445','#174f4e'],
['#1b102d','#562754','#ffab40','#f3e5ff','#342043','#482854'],
['#10152c','#273e6a','#ffd677','#eef3ff','#1a2747','#283856'],
['#3b1029','#7e294b','#ffafc0','#fff0e8','#55203a','#692541'],
['#103c38','#2e6960','#ffda86','#dfffe9','#1a514b','#235e53'],
['#0b2148','#1f4881','#ff8889','#f4f8ff','#173660','#284a76']];
const dirs=['Noel','Halloween','NouvelAn','SaintValentin','Paques','14Juillet'];
const root='ImageSite/Themes/';
const $=id=>document.getElementById(id);
const scene=document.createElement('div');
scene.id='scenic';scene.setAttribute('aria-hidden','true');document.body.append(scene);
const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
canvas.id='ciel';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);
let w,h,raf;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function resize(){w=canvas.width=innerWidth;h=canvas.height=innerHeight}
resize();addEventListener('resize',resize);

const footer=document.querySelector('body > footer,.conteneur > footer'),horizon=document.createElement('div');
horizon.id='horizon';horizon.setAttribute('aria-hidden','true');
if(footer)footer.before(horizon);else document.body.append(horizon);
const header=document.querySelector('header.entete');
const portail=$('portail');
const home=!!document.querySelector('.hero');
function ancrer(){
 if(scene.hidden)return;
 const annonce=$('vsf-annonces');
 const entree=portail?.offsetHeight;
 const haut=entree?Math.max(90,$('vsf-annonces-copie')?.getBoundingClientRect().bottom||0):Math.max(header?.getBoundingClientRect().bottom||85,annonce?.getBoundingClientRect().bottom||0);
 scene.style.setProperty('--altitude',Math.min(innerHeight*.58,haut+8)+'px');
 const base=entree?innerHeight:(footer||horizon).getBoundingClientRect()[footer?'top':'bottom'];
 scene.style.setProperty('--lift',Math.max(0,innerHeight-base)+'px');
}
addEventListener('scroll',ancrer,{passive:true});
const observer=new ResizeObserver(ancrer);
observer.observe(document.body);
if(portail){
 observer.observe(portail);
 observer.observe(portail.querySelector('.boite'));
 portail.addEventListener('scroll',ancrer,{passive:true});
}
if(header)observer.observe(header);
document.addEventListener('DOMContentLoaded',()=>{if($('vsf-annonces'))observer.observe($('vsf-annonces'))});
function friseSaison(ctx,w,h,mode){
 const themes=[
 null,
 ['#99738e','#ff963c','#ffd58a'],
 ['#cb9342','#ffc856','#fff0ad'],
 ['#ad4b65','#e73b66','#ffabba'],
 ['#81a884','#ffbfcf','#fff7db'],
 ['#c5c6e1','#2876fc','#ffffff','#ff384c']
 ];
 const palette=themes[mode],arcs=Math.max(2,Math.round(w/236));
 const y=t=>1+h*.32*Math.sin(Math.PI*t*arcs)**2;
 ctx.lineWidth=1;ctx.strokeStyle=palette[0];ctx.beginPath();
 for(let k=0;k<=w;k++)ctx.lineTo(k,y(k/w));
 ctx.stroke();
 const n=arcs*(mode===5?9:7);
 for(let k=0;k<n;k++){
  const t=(k+.5)/n,u=t*w,v=y(t);
  ctx.save();ctx.translate(u,v);ctx.rotate(Math.atan((y(t+.002)-y(t-.002))/(w*.004)));
  const c=palette[1+k%(palette.length-1)];
  ctx.scale(h/26,h/26);
  ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=7;
  if(mode===5){
   const g=ctx.createLinearGradient(-7,0,7,0);g.addColorStop(0,c);g.addColorStop(.52,c);g.addColorStop(1,'#192140');
   ctx.fillStyle=g;ctx.shadowBlur=2;ctx.beginPath();ctx.moveTo(-7,0);ctx.lineTo(7,0);ctx.lineTo(0,12);ctx.fill();
  }else if(k%2===0){
   ctx.beginPath();ctx.arc(0,2,1.9,0,Math.PI*2);ctx.fill();
  }else{
   ctx.translate(0,6);ctx.beginPath();
   if(mode===1){
    ctx.fillStyle='#160f20';ctx.shadowColor='#ff882a';ctx.shadowBlur=8;
    ctx.moveTo(-11,-4);ctx.quadraticCurveTo(-5,-5,-2,-1);ctx.lineTo(-2,-4);ctx.lineTo(0,-2);ctx.lineTo(2,-4);ctx.lineTo(2,-1);ctx.quadraticCurveTo(5,-5,11,-4);ctx.quadraticCurveTo(7,-2,7,2);ctx.quadraticCurveTo(3,0,0,6);ctx.quadraticCurveTo(-3,0,-7,2);ctx.quadraticCurveTo(-7,-2,-11,-4);
   }else if(mode===2){
    for(let j=0;j<10;j++){let a=j*Math.PI/5-Math.PI/2,r=j%2?2.8:6.5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
   }else if(mode===3){
    ctx.fillStyle='#ec4c73';ctx.moveTo(0,5);ctx.bezierCurveTo(-12,-2,-3,-9,0,-3);ctx.bezierCurveTo(3,-9,12,-2,0,5);
   }else{
    for(let j=0;j<5;j++){ctx.rotate(Math.PI*2/5);ctx.moveTo(2,0);ctx.ellipse(0,-3,2,3,0,0,Math.PI*2)}
   }
   ctx.fill();
  }
  ctx.restore();
 }
}

function feston(){
 const c=$('feston');if(!c)return;
 const x=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight;
 c.width=w*2;c.height=h*2;x.scale(2,2);
 const mode=Number(document.body.dataset.mode);
 if(mode!==0)return friseSaison(x,w,h,mode);
 const count=Math.ceil(w/215),amp=h*.41;
 const y=u=>1+amp*Math.sin(u*Math.PI*count/w)**2;
 x.beginPath();for(let j=0;j<=w;j++)x.lineTo(j,y(j));
 x.lineWidth=1.1;x.strokeStyle='#806749';x.stroke();
 for(let j=0;j<count*8;j++){
 const u=(j+.5)*w/(count*8),v=y(u)+h*.19;
 x.save();x.translate(u,v);x.rotate(Math.sin(j*12)*.28);
 x.fillStyle='#b38c5c';x.fillRect(-1,-6,2,5);
 const g=x.createRadialGradient(0,1,1,0,1,h*.43);
 g.addColorStop(0,'#fffada');g.addColorStop(.24,'#ffc779ac');g.addColorStop(.55,'#ffb13e38');g.addColorStop(1,'#ff8b2700');
 x.fillStyle=g;x.fillRect(-h/2,-h/2,h,h);
 x.beginPath();x.ellipse(0,1,h*.085,h*.135,0,0,7);x.fillStyle='#ffefbf';x.fill();x.restore();
 }
}
addEventListener('resize',()=>{ancrer();feston()});
function render(i){
 document.body.dataset.mode=i;
 document.body.classList.toggle('fete',i<6);
 ['fond','halo','or','menthe','fond-carte','fond-carte-alt'].forEach((v,j)=>document.body.style.setProperty('--'+v,palettes[i]?.[j]||''));
 scene.replaceChildren();scene.hidden=horizon.hidden=i===6;
 cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);

 canvas.hidden=i===6;
 document.body.classList.toggle('vsf-interieur',!home&&i<6);
 if(i===6)return;
 const photo=document.createElement('div');photo.className='panorama';
photo.style.setProperty('--scene','url("'+root+dirs[i]+(i===5?'/drapeau.webp':'/cadre.webp')+'")');
for(const cls of ['bord','bord droit']){const el=document.createElement('span');el.className=cls;photo.append(el)}
if(i===2)photo.style.setProperty('--verres','url("'+root+'NouvelAn/panorama.webp")');
{
 const dossier=root+dirs[i]+'/';
 if(portail)portail.style.setProperty('--portail-paysage','url("'+dossier+(i===0?'village':'bas')+'.webp")');
 photo.style.setProperty('--branche','url("'+dossier+(i===0?'branche':'haut')+'.webp")');
 horizon.style.setProperty('--paysage',i===0?'none':'url("'+dossier+'bas.webp")');
 const lights=document.createElement('canvas');lights.id='feston';photo.append(lights);
 for(const cls of ['coin','coin droit']){const el=document.createElement('span');el.className=cls;photo.append(el)}
}
scene.append(photo);feston();ancrer();
if(reduced.matches)return;
 const start=performance.now();
 const passage=[['traineau-vol','noel'],['fantome','fantome'],null,['coeurs','coeurs'],['papillon','papillon'],null][i];
 if(passage){
  const img=new Image();img.alt='';img.src=root+dirs[i]+'/'+passage[0]+'.webp';
  if(i===0)img.id='attelage';else img.className='volant '+passage[1];
  scene.append(img);
 }
 function spectacle(t){
  const or=i===2;
  const temps=(t+.42)%13;
  if(temps>7.5)return;
  const Y=Math.min(h*.7,(parseFloat(scene.style.getPropertyValue('--altitude'))||175)+h*.10);
  const couleurs=or?['#ffb642','#ffe395','#fff8dc']:['#4387ff','#ffffff','#ff404a'];
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(let n=0;n<3;n++){
   const v=temps-n*.13;
   if(v<0||v>4.5)continue;
   const point=u=>[w*(u/4.5*1.16-.07),Y+h*(.07*Math.cos(1.7*u)+.03)+(n-1)*(or?3:8)];
   const [px,py]=point(v);
   const [tx,ty]=point(v-.68);
   const g=ctx.createLinearGradient(tx,ty,px,py);g.addColorStop(0,'transparent');g.addColorStop(1,couleurs[n]);
   ctx.strokeStyle=g;ctx.lineWidth=or?1.5:3;ctx.globalAlpha=.78;ctx.beginPath();
   for(let q=34;q>=0;q--)ctx.lineTo(...point(v-q*.02));
   ctx.stroke();ctx.fillStyle=couleurs[n];
   for(let j=0;j<52;j++){
    const a=j/52,[x,y]=point(v-.62*a);
    ctx.globalAlpha=(1-a)*.85;ctx.fillRect(x,y+Math.sin(j*55+t*13)*a*18,2,2);
   }
   ctx.globalAlpha=1;ctx.shadowBlur=14;ctx.shadowColor=couleurs[n];ctx.beginPath();
   for(let j=0;j<8;j++){const a=j*Math.PI/4,r=j%2?2:or?11:6;ctx.lineTo(px+Math.cos(a)*r,py+Math.sin(a)*r)}
   ctx.fill();ctx.shadowBlur=0;
  }
  for(let j=0;j<3;j++){
   const age=temps-[1.05,3.8,4.7][j];
   if(age<0||age>2.45)continue;
   const X=w*[.18,.81,.72][j],yy=Y+(j===2?.11*h:0),radius=Math.min(w*.16,h*.123);
   for(let k=0;k<85;k++){
    const a=k*2.39996,scale=radius*(.37+(k*37%83)/116);
    const pos=u=>{const r=scale*(1-Math.exp(-2.2*u));return [X+r*Math.cos(a),yy+r*Math.sin(a)+radius*u*u*.18]};
    ctx.strokeStyle=couleurs[k%3];ctx.lineWidth=1.55;ctx.globalAlpha=Math.max(0,1-age/2.45)*(.6+.4*Math.sin(k*9+t*8));
    ctx.beginPath();ctx.moveTo(...pos(Math.max(0,age-.095)));ctx.lineTo(...pos(age));ctx.stroke();
   }
  }
  ctx.restore()
 }
 const colors=[['#fff','#e1f3ff'],['#ffac49','#ff7d32'],['#ffe69d','#fff6db'],['#ed6477','#f7a2ac'],['#ffeadc','#ffccda'],['#5d97fd','#fff','#f54d55']][i];
 function frame(ms){
 const t=ms/1000;ctx.clearRect(0,0,w,h);if(i===2||i===5)spectacle((ms-start)/1000);
 for(let j=0;j<Math.min(175,Math.max(16,w*h/(i===0?15500:22500)));j++){
 const depth=(j*.754878)%1,r=.6+depth**3*(i===0?3.5:2.6);
 const x=((j*.61803399)%1)*w+Math.sin(j+t*.6)*19,y=((j*.41421356%1)*(h+36)+t*(12+depth*35))%(h+36)-18;
 ctx.save();ctx.translate(x,i===1?h-y:y);ctx.rotate(j+t*.7);
 ctx.globalAlpha=(x>w*.23&&x<w*.77?.22:.50)*(.75+.23*Math.sin(t*1.6+j));
 ctx.fillStyle=colors[j%colors.length];
 if(i===2||i===5)ctx.fillRect(-r,-2*r,2*r*Math.cos(t*2+j),4*r);
 else if(i===3||i===4){ctx.beginPath();ctx.ellipse(0,0,r*1.7,r*.8,0,0,7);ctx.fill()}
 else if(r>2.2){let g=ctx.createRadialGradient(0,0,0,0,0,r*1.6);g.addColorStop(0,ctx.fillStyle);g.addColorStop(.4,ctx.fillStyle);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(-2*r,-2*r,4*r,4*r)}
 else{ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill()}
 ctx.restore()
 }
 raf=requestAnimationFrame(frame)
 }
 raf=requestAnimationFrame(frame)
}
reduced.addEventListener('change',()=>render(actif));
function paques(y){
 const div=(n,d)=>Math.floor(n/d),a=y%19,b=div(y,100),c=y%100,
 d=div(b,4),e=b%4,f=div(b+8,25),g=div(b-f+1,3),
 h=(19*a+b-d-g+15)%30,l=(32+2*e+2*div(c,4)-h-c%4)%7,
 n=h+l-7*div(a+11*h+22*l,451)+114;
 return Date.UTC(y,div(n,31)-1,n%31+1);
}
function theme(y,m,d){
 if(m===12)return 0;
 if(m===10)return 1;
 if(m===1 && d<=7)return 2;
 if(m===2 && d===14)return 3;
 const delta=(Date.UTC(y,m-1,d)-paques(y))/86400000;
 if(delta>=-1 && delta<=1)return 4;
 if(m===7 && d===14)return 5;
 return 6;
}
const paris=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',day:'2-digit',month:'2-digit',year:'numeric'});
let actif;
function actualiser(){
 const [d,m,y]=paris.format(new Date()).split('/').map(Number);
 const prochain=theme(y,m,d);
 if(prochain!==actif){render(prochain);actif=prochain}
}
actualiser();
setInterval(actualiser,30000);
window.addEventListener('pageshow',actualiser);
document.addEventListener('visibilitychange',actualiser);
})();

(()=>{
'use strict';
const base='https://xndpmjuzdqwexnligrwh.supabase.co',key='sb_publishable_Pe-GumqkZJFYJj8trS4rWg_KVO_ANhW';
async function appel(nom,params){
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),12000);
 try{
 const r=await fetch(base+'/rest/v1/rpc/'+nom,{method:'POST',cache:'no-store',signal:control.signal,
 headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(params)});
 const data=await r.json();
 if(!r.ok)throw Error(data.code==='40001'?'Cette annonce a changé. Actualise la liste avant de continuer.':
 r.status===401||r.status===403?'Session expirée. Reconnecte-toi.':r.status===404?'Module absent de Supabase. Vérifie l’installation SQL.':'Opération refusée. Vérifie les champs et la session.');
 return data;
 }finally{clearTimeout(timer)}
}
function panneau(a){
 const div=document.createElement('div');
 div.className='vsf-annonce';div.dataset.couleur=a.couleur;
 const parts=a.message.split(/(\b\d{1,2}(?:er)?\s+(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\s+\d{4}(?: inclus)?|\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/gi);
 parts.forEach((s,i)=>{if(i%2){const strong=document.createElement('strong');strong.textContent=s;div.append(strong)}else div.append(s)});
 return div;
}
const zone=document.createElement('aside');
zone.id='vsf-annonces';zone.setAttribute('aria-label','Annonces du club');zone.hidden=true;
const header=document.querySelector('header.entete'),portail=document.querySelector('#portail');
if(header)header.after(zone);else document.body.prepend(zone);
const format=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',day:'2-digit',month:'2-digit',year:'numeric'});
function jour(){return format.format(new Date()).split('/').reverse().join('-')}
let derniere=[],enCours=false;
function afficher(){
 const date=jour(),items=derniere.filter(a=>!a.fin||a.fin>=date);
 zone.replaceChildren(...items.map(panneau));zone.hidden=!items.length;
 if(portail){
 const boite=portail.querySelector('.boite');
 if(boite){boite.querySelector('#vsf-annonces-copie')?.remove();const copie=zone.cloneNode(true);copie.id='vsf-annonces-copie';boite.prepend(copie)}
 }
}
async function charger(){
 if(enCours||document.hidden)return;
 enCours=true;
 try{
 const items=await appel('vsf_bannieres_visibles',{});
 if(Array.isArray(items))derniere=items;
 }catch{}finally{enCours=false;afficher()}
}
window.VSFBannieres={appel,panneau,charger,jour};
charger();setInterval(charger,30000);
document.addEventListener('visibilitychange',charger);
window.addEventListener('pageshow',e=>{if(e.persisted)charger()});
})();
