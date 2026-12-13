
(()=>{
const decor=document.createElement('div');
decor.id='decor';decor.setAttribute('aria-hidden','true');const hero=document.querySelector('.hero'),header=document.querySelector('header.entete');
if(hero)hero.prepend(decor);
else if(header){
 decor.className='vsf-interieur';
 header.after(decor);
}else if(!document.getElementById('portail')){
 decor.className='vsf-interieur';
 document.body.prepend(decor);
}
const palettes=[
['#082c31','#16534e','#ffc96b','#defff9','#164445','#174f4e'],
['#1b102d','#562754','#ffab40','#f3e5ff','#342043','#482854'],
['#10152c','#273e6a','#ffd677','#eef3ff','#1a2747','#283856'],
['#3b1029','#7e294b','#ffafc0','#fff0e8','#55203a','#692541'],
['#103c38','#2e6960','#ffda86','#dfffe9','#1a514b','#235e53'],
['#0b2148','#1f4881','#ff8889','#f4f8ff','#173660','#284a76']];
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(x,y,k,s,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+s+'</g>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const path=(d,c,stroke='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const star=(x,y,k,c)=>group(x,y,k,path('M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12',c));
const snow=path('M0 316 Q72 287 168 324 T360 327 V370 H0Z','#96cbda')+path('M0 326 Q68 311 165 335 T360 335 V370 H0Z','#e7f8ff');
const pine=path('M-8 0V-49H8V0','#593627')+many(3,i=>group(0,-25-i*44,1-i*.17,path('M0 -113 Q-30 -54 -78 -7 Q-44 4 0 -1 Q46 4 78 -7 Q34 -45 0 -113','#117361')+path('M0 -113 Q-20 -68 -53 -36 L-23 -47 L-32 -31 L0 -49 L26 -28 L22 -47 L51 -37 Q21 -71 0 -113','#d9f6ec')))+many(10,i=>circle(Math.sin(i*4)*(55-i*4),-48-14*i,5,i%2?'#ffcd52':'#f14c44'))+star(0,-195,1.8,'#ffe071');
const santa=path('M-74 0 Q-80 -125 0 -138 Q80 -125 74 0Z','#d63636')+path('M-71 -37H71V-16H-71Z','#342937')+path('M-15 -39H15V-14H-15Z','none','#ffcb59',6)+circle(0,-148,65,'#fff8ed')+circle(0,-160,53,'#ffb989')+circle(-33,-148,10,'#f48878')+circle(33,-148,10,'#f48878')+path('M-30 -163 Q-23 -172 -16 -163 M16 -163 Q23 -172 30 -163','none','#412735',4)+path('M-63 -149 Q-41 -122 0 -124 Q44 -122 63 -149 Q74 -86 0 -55 Q-74 -86 -63 -149','#fff7ed')+circle(0,-124,12,'#733142')+path('M0 -144 Q-16 -155 -44 -129 Q-17 -120 0 -137 Q17 -120 44 -129 Q16 -155 0 -144','#fff')+circle(0,-144,10,'#f77869')+path('M-62 -191 Q-38 -285 53 -257 Q86 -245 91 -207 Q62 -231 56 -193Z','#e93e38')+circle(91,-207,17,'white')+path('M-59 -191 Q0 -211 59 -191','none','white',22)+path('M-55 -101 Q-91 -92 -108 -144','none','#d63636',30)+circle(-110,-150,18,'#2ba784')+path('M-117 -130 L-95 -138','none','white',13);
const gift=(c)=>path('M-38 0V-59H38V0Z',c)+path('M-42 -62H42V-48H-42Z',c)+path('M0 0V-62 C-53 -95 -40 -47 0 -62 C49 -96 39 -45 0 -62','none','#ffd274',9);
const pumpkin=path('M-7 -74 Q-4 -99 14 -108','none','#8d9d4c',10)+many(5,i=>'<ellipse cx="'+((i-2)*18)+'" cy="-41" rx="32" ry="'+(43-Math.abs(i-2)*3)+'" fill="'+['#d34a0a','#f16b0d','#ff8b16','#f16b0d','#d34a0a'][i]+'"/>')+path('M-44 -48L-27 -68L-14 -42Z M44 -48L27 -68L14 -42Z M-45 -36L-24 -25L-20 -32L0 -23L19 -32L24 -25L45 -36Q4 14 -45 -36','#42132d')+path('M-36 -49L-27 -60L-20 -46Z M36 -49L27 -60L20 -46Z','#ffd463');
const bat=path('M0 -3L-6 -11L-6 -4Q-23 -18 -39 -12Q-24 -7 -28 6Q-17 1 -15 12Q-7 6 0 17Q7 6 15 12Q17 1 28 6Q24 -7 39 -12Q23 -18 6 -4L6 -11Z','#100d20');
const heart=path('M0 44C-101 -19 -30 -79 0 -35C30 -79 101 -19 0 44','#f54c73')+path('M-36 -21Q-31 -37 -18 -33','none','#ffb3c4',6);
const egg=c=>path('M0 0C-72 0 -37 -115 0 -115C37 -115 72 0 0 0',c)+path('M-38 -54L-20 -43L0 -54L20 -43L38 -54M-34 -73H34','none','#fff7dd',7)+many(5,i=>circle(-26+i*13,-27,4,'#fff7dd'));
const rabbit=path('M-35 -112C-111 -237 -35 -254 -12 -132M35 -112C111 -237 35 -254 12 -132','#fff4da')+path('M-32 -137L-52 -195M32 -137L52 -195','none','#ffaeb2',14)+circle(0,-49,55,'#eedfc6')+circle(0,-100,59,'#fff4da')+circle(-21,-104,5,'#402639')+circle(21,-104,5,'#402639')+circle(0,-91,6,'#fa8587')+path('M-12 -82Q-6 -74 0 -85Q6 -74 12 -82','none','#543846',3);
const burst=(x,y,k,c)=>group(x,y,k,many(28,i=>group(0,0,i%2?.74:1,path('M0 -29L0 -78','none',c,2.4)+circle(0,-91,3,c),i*360/28))+star(0,0,1.5,c));
const flag=path('M-60 0V-214','none','#d4e5f9',6)+circle(-60,-215,7,'#ffd57d')+path('M-57 -210Q-34 -221 -4 -210V-115Q-31 -126 -57 -115Z','#3174ed')+path('M-4 -210L49 -191V-96L-4 -115Z','white')+path('M49 -191Q79 -182 102 -201V-106Q79 -87 49 -96Z','#ef414c');
const bottle=path('M-11 -180H11V-118C12 -93 32 -98 32 -66V0H-32V-66C-32 -98 -12 -93 -11 -118Z','#258674')+path('M-14 -182H14L12 -124H-12Z M-32 -67H32V-23H-32Z','#efbf62')+star(0,-45,1.4,'#fff9c9');
function art(i,r){
 const night=many(19,j=>star((j*79+14)%350,(j*37+30)%262,.25+j%4*.16,'#fff1c2'));
 switch(i){
 case 0:return night+group(r?292:57,335,1.32,pine)+group(r?66:280,339,.65,pine)+snow+(r?group(192,336,.96,santa):group(145,337,1.18,pine))+group(r?271:204,351,.92,gift('#c53441'))+group(r?109:265,357,.65,gift('#179d87'));
 case 1:return night+(r?circle(228,118,71,'#ffca73')+circle(206,98,63,'#492044'):'')+many(4,j=>group(55+j*76,74+(j*47)%110,.6+j*.11,bat,j%2?-15:15))+path('M0 302Q109 266 360 341V360H0Z','#120d22')+group(r?213:112,328,1.55,pumpkin)+group(r?91:229,353,.96,pumpkin);
 case 2:return night+burst(140,113,.98,'#ffcf68')+burst(260,175,.72,'#90dbff')+(r?group(180,349,.96,bottle,22):group(147,349,1.04,bottle,-22))+burst(78,245,.47,'#ffa39c');
 case 3:return night+many(5,j=>{let x=55+j*53,y=95+(j*71)%132;return path('M'+x+' '+y+'Q'+(x+32)+' 264 155 360','none','#f8bfad',1.6)})+many(5,j=>group(55+j*53,95+(j*71)%132,.55+j%3*.38,heart,j%2?15:-15))+group(159,283,.65,heart);
 case 4:return path('M0 265Q115 241 360 330V360H0Z','#66a869')+group(r?210:128,330,1.15,rabbit)+group(r?111:221,350,.92,egg('#f08aad'),-12)+group(r?286:49,360,.74,egg('#68ccea'),14)+many(9,j=>group(16+j*40,331+(j*43)%31,.68,many(6,n=>circle(10*Math.cos(n*1.047),10*Math.sin(n*1.047),6,'#fff9dd'))+circle(0,0,6,'#ffc038')));
 case 5:return night+burst(115,100,.9,'#86baff')+burst(260,136,.76,'#ff767b')+burst(167,196,.56,'#fff')+group(r?178:115,360,.98,flag,r?10:-12);
 }}
let raf,observer;
function render(i){
 cancelAnimationFrame(raf);observer?.disconnect();document.getElementById("effets-vsf")?.remove();decor.replaceChildren();
 document.body.classList.toggle('fete',i<6);
 ['fond','halo','or','menthe','fond-carte','fond-carte-alt'].forEach((v,j)=>document.body.style.setProperty('--'+v,palettes[i]?.[j]||''));
 if(i===6)return;
 let colors=[['#ffca55','#ee5656','#61e8b3'],['#ff963f','#b496ed'],['#ffd176','#fff'],['#ff728e','#ffd0db'],['#ffde85','#f8acc9','#a3e6ee'],['#4889fd','#fff','#fb4a51']][i];
 let frise=many(6,j=>group(200*j,0,1,path('M0 0Q100 43 200 0','none',i===0?'#23745a':'#ffffff65',i===0?7:2)+many(6,n=>{
 let t=(n+.5)/6,x=t*200,y=86*t*(1-t),c=colors[n%colors.length];return group(x,y,1,i===0?path('M0 0v7','none','#19483f',4)+circle(0,13,10,c+'30')+circle(0,13,5,c):i===1?group(0,10,.35,bat):i===3?group(0,9,.21,heart):i===4?group(0,23,.19,egg(c)):i===5?path('M-12 0H12L0 21Z',c):star(0,10,.77,c))})));
 decor.innerHTML=[0,1].map(r=>'<svg class="side '+(r?'right':'left')+'" viewBox="0 0 360 360">'+art(i,r)+'</svg>').join('')+'<svg class="frise" viewBox="0 0 1200 60" preserveAspectRatio="xMidYMin slice">'+frise+'</svg>';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');canvas.id='effets-vsf';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);let w,h;
 function resize(){w=canvas.width=canvas.clientWidth;h=canvas.height=canvas.clientHeight}
 resize();observer=new ResizeObserver(resize);observer.observe(canvas);
 function frame(time){
 let t=time/1000;ctx.clearRect(0,0,w,h);
 for(let j=0;j<Math.min(180,Math.max(46,w*h/9200));j++){
 let x=((j*.61803399)%1)*w+Math.sin(j+t*.7)*13,y=((j*.41421356%1)*(h+36)+t*(16+j%6*5))%(h+36)-18;
 ctx.globalAlpha=(x>w*.23&&x<w*.77?.38:.77);ctx.fillStyle=i===0?'white':colors[j%colors.length];
 ctx.save();ctx.translate(x,(i===1||i===3)?h-y:y);ctx.rotate(j+t*.82);
 if(i===2||i===5)ctx.fillRect(-2,-4,4,8);
 else if(i===3){ctx.font='16px sans-serif';ctx.fillText('♥',0,0)}
 else{ctx.beginPath();ctx.ellipse(0,0,i===4?5:1+j%3,1+j%3,0,0,Math.PI*2);ctx.fill()}ctx.restore();
 }
 if(i===2||i===5){for(let j=0;j<2;j++){let phase=(t*.44+j*.52)%1;ctx.globalAlpha=(1-phase)*.95;ctx.fillStyle=colors[(Math.floor(t*.44+j*.52)+j)%colors.length];for(let n=0;n<36;n++){let a=n*2.4,r=Math.sqrt(phase)*(34+n%7*11);ctx.fillRect(w*(j?.87:.13)+Math.sin(a)*r,h*.31+Math.cos(a)*r+phase*phase*58,3,3)}}}
 raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame);
}

// Dimanche de Pâques dans le calendrier grégorien.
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
