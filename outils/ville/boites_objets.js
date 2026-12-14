// ===== LES BOÎTES — objets : boites a couvercles, sac en toile, etiquette, lampe, telephone a fil, calendrier, photos, horloge, bols =====
const CM={chrome:new THREE.MeshStandardMaterial({color:0xd8dce0,roughness:0.18,metalness:1}),or:new THREE.MeshStandardMaterial({color:0xc9a24a,roughness:0.22,metalness:1}),
 argent:new THREE.MeshStandardMaterial({color:0xbfc4c9,roughness:0.2,metalness:1}),noir:mc(0x161618,0.35)};
function barre(a,b,r,m,par){const A=V3(...a),B=V3(...b);const o=mesh(CYL(r,r,A.distanceTo(B),8),m,0,0,0,par,false);o.position.copy(A).add(B).multiplyScalar(0.5);o.quaternion.setFromUnitVectors(V3(0,1,0),B.clone().sub(A).normalize());return o}
function tube(pts,r,m,par,seg=40,rs=8){const cv=new THREE.CatmullRomCurve3(pts.map(p=>Array.isArray(p)?V3(...p):p));return mesh(new THREE.TubeGeometry(cv,seg,r,rs,false),m,0,0,0,par,false)}
// ---------------- les boites ----------------
const COUV={bleu:0x2f6fb5,vert:0x4fa36b,rouge:0xd94a3d,jaune:0xf2c14e,orange:0xe8873a};
const MAT_CORPS=new THREE.MeshPhysicalMaterial({color:0xeef0ec,roughness:0.35,transparent:true,opacity:0.72,clearcoat:0.6,clearcoatRoughness:0.3,depthWrite:false,side:THREE.DoubleSide});
const MAT_COUV={};for(const k in COUV)MAT_COUV[k]=new THREE.MeshPhysicalMaterial({color:COUV[k],roughness:0.4,clearcoat:0.35,clearcoatRoughness:0.35});
const BW=0.18,BH=0.07,BD=0.12;
const GEO_CORPS=rbox(BW,BH,BD,0.018,2),GEO_COUV=rbox(BW+0.008,0.012,BD+0.008,0.006,2),GEO_REBORD=rbox(BW-0.03,0.006,BD-0.03,0.004,1);
const NOUR={soupe:0xb4552a,lentilles:0x8a5a2a,couscous:0xe0b452,gratin:0xe8c070,vide:null};
const texNour={couscous:canv(128,128,g=>{g.fillStyle='#e2b553';g.fillRect(0,0,128,128);for(let i=0;i<1400;i++){g.fillStyle=['#f2cf72','#c9952f','#f7de95'][i%3];g.fillRect(Math.random()*128,Math.random()*128,2,2)}for(let i=0;i<10;i++){g.fillStyle=['#d0512a','#7aa040','#e88a2a'][i%3];g.beginPath();g.arc(Math.random()*128,Math.random()*128,6+Math.random()*5,0,7);g.fill()}}),
 gratin:canv(128,128,g=>{g.fillStyle='#ecc777';g.fillRect(0,0,128,128);for(let i=0;i<60;i++){g.fillStyle=`rgba(${150+Math.random()*40|0},${80+Math.random()*30|0},30,${0.3+Math.random()*0.4})`;g.beginPath();g.ellipse(Math.random()*128,Math.random()*128,3+Math.random()*9,2+Math.random()*6,Math.random()*3,0,7);g.fill()}}),
 soupe:canv(128,128,g=>{g.fillStyle='#a84d24';g.fillRect(0,0,128,128);for(let i=0;i<220;i++){g.fillStyle=['#7a3a1a','#c46a30','#6a7a30'][i%3];g.beginPath();g.ellipse(Math.random()*128,Math.random()*128,2.5,1.6,Math.random()*3,0,7);g.fill()}})};
const MAT_NOUR={};for(const k in texNour)MAT_NOUR[k]=new THREE.MeshStandardMaterial({map:texNour[k],roughness:0.5,emissive:0x221008,emissiveIntensity:0.3});
// boite : groupe avec corps translucide, contenu, couvercle (pivotable), etiquette optionnelle. Origine = centre du fond.
function boite(couleur,o={}){const b=new THREE.Group();b.userData.couleur=couleur;
 const c=mesh(GEO_CORPS,MAT_CORPS,0,BH/2,0,b,false);c.renderOrder=2;
 const nour=mesh(rbox(BW-0.012,1,BD-0.012,0.012,1),MAT_NOUR[o.nour||'soupe'],0,0,0,b,false);nour.visible=!!o.nour;b.userData.nour=nour;
 b.userData.niveau=(k)=>{nour.visible=k>0.01;nour.scale.y=Math.max(0.001,BH*0.78*k);nour.position.y=0.004+nour.scale.y/2};if(o.nour)b.userData.niveau(o.niv===undefined?0.8:o.niv);
 const piv=G(0,BH,-BD/2-0.004,b);b.userData.piv=piv;
 const cv=G(0,0.006,BD/2+0.004,piv);b.userData.cv=cv;
 const lid=mesh(GEO_COUV,MAT_COUV[couleur],0,0,0,cv);mesh(GEO_REBORD,MAT_COUV[couleur],0,0.008,0,cv,false);
 // languette
 mesh(rbox(0.04,0.006,0.016,0.003),MAT_COUV[couleur],0,-0.002,BD/2+0.012,cv,false);
 if(o.fendu){const f=mesh(new THREE.BoxGeometry(0.004,0.02,0.07),mc(0x7a3a10,0.6),0.03,0.002,0.02,cv,false);f.rotation.y=0.5;const f2=mesh(new THREE.BoxGeometry(0.003,0.02,0.04),mc(0x7a3a10,0.6),0.05,0.002,-0.025,cv,false);f2.rotation.y=-0.3}
 if(o.pot){piv.position.y=-0.013;const e=mesh(new THREE.PlaneGeometry(0.15,0.06),MAT_ETIQ_V,0,BH*0.5,BD/2+0.002,b,false);e.rotation.z=0.03;b.userData.etiq=e}
 if(o.etiquette){const e=mesh(new THREE.PlaneGeometry(0.15,0.085),MAT_ETIQ,0,0.0125,0.004,cv,false);e.rotation.x=-PI/2;e.rotation.z=0.03;b.userData.etiq=e}
 b.userData.ouvrir=(k)=>{piv.rotation.x=-k*1.9};
 return b}
// etiquette scotch manuscrite
const ETIQ_C=document.createElement('canvas');ETIQ_C.width=600;ETIQ_C.height=340;
function dessinerEtiquette(givre=0,efface=0,vieux=0){const g=ETIQ_C.getContext('2d'),W=600,H=340;g.clearRect(0,0,W,H);
 // scotch de masquage, bords dechires
 g.fillStyle=vieux?'#d9c493':'#eadbb4';g.beginPath();g.moveTo(10,18);for(let x=10;x<=590;x+=12)g.lineTo(x,14+Math.sin(x*1.7)*5);g.lineTo(588,330);for(let x=590;x>=10;x-=12)g.lineTo(x,326+Math.sin(x*2.3)*5);g.closePath();g.fill();
 g.globalAlpha=0.18;for(let i=0;i<300;i++){g.fillStyle=i%2?'#b8a070':'#fff4d8';g.fillRect(Math.random()*W,Math.random()*H,3,1)}g.globalAlpha=1;
 g.fillStyle='#1f3a8a';g.save();g.translate(40,0);g.transform(1,0,-0.12,1,0,0);g.font='600 82px "Ink Free","Segoe Print","Comic Sans MS",cursive';
 g.fillText('Soupe.',30,100);g.fillText('Pour mon fils.',30,190);g.fillText('Mange chaud.',30,280);g.restore();
 if(givre>0){// givre, efface par le pouce de gauche a droite
  for(let i=0;i<2600;i++){const x=Math.random()*W,y=Math.random()*H;const e=x/W<efface&&y>120&&y<220?0.15:1;g.fillStyle=`rgba(235,245,255,${(0.25+Math.random()*0.5)*givre*e})`;g.fillRect(x,y,2+Math.random()*4,2+Math.random()*3)}
  g.fillStyle=`rgba(225,238,250,${0.45*givre})`;g.fillRect(0,0,W,H);if(efface>0){g.globalCompositeOperation='destination-out';g.globalCompositeOperation='source-over'}}
 ETIQ_TEX.needsUpdate=true}
const ETIQ_TEX=new THREE.CanvasTexture(ETIQ_C);ETIQ_TEX.colorSpace=THREE.SRGBColorSpace;ETIQ_TEX.anisotropy=8;
const MAT_ETIQ=new THREE.MeshStandardMaterial({map:ETIQ_TEX,transparent:true,roughness:0.85,polygonOffset:true,polygonOffsetFactor:-2});
// givre avec zone essuyee (canvas separe, superpose)
const GIVRE_C=document.createElement('canvas');GIVRE_C.width=300;GIVRE_C.height=170;const GIVRE_TEX=new THREE.CanvasTexture(GIVRE_C);
let givreKey='';
function dessinerGivre(k,ef){const key=k.toFixed(2)+'_'+ef.toFixed(2);if(key===givreKey)return;givreKey=key;const g=GIVRE_C.getContext('2d');g.clearRect(0,0,300,170);let sd=7;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 for(let i=0;i<5000;i++){const x=r()*300,y=r()*170,a=(0.2+r()*0.6)*k;const wipe=(y>35&&y<150&&x<ef*320)?0.08:1;g.fillStyle=`rgba(240,248,255,${a*wipe})`;g.fillRect(x,y,1+r()*3,1+r()*2)}
 g.fillStyle=`rgba(230,242,252,${0.35*k})`;for(let y=0;y<170;y+=2)for(let x=0;x<300;x+=150){const wipe=(y>35&&y<150)?1:0;g.fillRect(x+(wipe?Math.min(150,Math.max(0,ef*320-x)):0),y,150-(wipe?Math.min(150,Math.max(0,ef*320-x)):0),2)}
 GIVRE_TEX.needsUpdate=true}
const MAT_GIVRE=new THREE.MeshStandardMaterial({map:GIVRE_TEX,transparent:true,roughness:0.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
dessinerEtiquette();dessinerGivre(0,0);
const ETIQ_V=canv(600,340,g=>{g.drawImage(ETIQ_C,0,0);g.fillStyle='rgba(150,110,50,0.25)';g.fillRect(0,0,600,340);g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,1)';g.fillRect(0,220,600,140)});const MAT_ETIQ_V=new THREE.MeshStandardMaterial({map:ETIQ_V,transparent:true,roughness:0.9,polygonOffset:true,polygonOffsetFactor:-2});
// ---------------- le sac en toile (olive) ----------------
const texSac=canv(256,256,g=>{g.fillStyle='#e6dcc8';g.fillRect(0,0,256,256);g.globalAlpha=0.12;for(let y=0;y<256;y+=2){g.fillStyle=y%4?'#c8bca4':'#fffaf0';g.fillRect(0,y,256,1)}for(let x=0;x<256;x+=2){g.fillStyle='#c8bca4';g.fillRect(x,0,1,256)}g.globalAlpha=1});
const texSacFace=canv(256,256,g=>{g.drawImage(texSac.image,0,0);g.save();g.translate(128,140);g.rotate(-0.35);g.fillStyle='#6e7f3a';g.beginPath();g.ellipse(0,0,26,36,0,0,7);g.fill();g.fillStyle='#8a9a50';g.beginPath();g.ellipse(-8,-10,8,12,0,0,7);g.fill();g.strokeStyle='#4a5a2a';g.lineWidth=5;g.beginPath();g.moveTo(0,-36);g.quadraticCurveTo(10,-60,30,-66);g.stroke();g.fillStyle='#5a7a30';g.beginPath();g.ellipse(36,-62,22,9,-0.3,0,7);g.fill();g.restore()});
const MAT_SAC=new THREE.MeshStandardMaterial({map:texSac,roughness:1,side:THREE.DoubleSide}),MAT_SACF=new THREE.MeshStandardMaterial({map:texSacFace,roughness:1,side:THREE.DoubleSide}),MAT_ANSE=mc(0xb8a27e,0.95);
const SW=0.42,SH_=0.34,SD=0.28;
function fabriquerSac(){const s=new THREE.Group();const e=0.008;
 mesh(rbox(SW,e,SD,0.003,1),MAT_SAC,0,e/2,0,s);
 for(const a of[-1,1]){const f=mesh(new THREE.PlaneGeometry(SW,SH_,8,6),a>0?MAT_SACF:MAT_SAC,0,SH_/2,a*SD/2,s);f.rotation.y=a>0?0:PI;const c=mesh(new THREE.PlaneGeometry(SD,SH_,6,6),MAT_SAC,a*SW/2,SH_/2,0,s);c.rotation.y=a*PI/2}
 // ourlet du haut
 for(const a of[-1,1]){mesh(new THREE.BoxGeometry(SW+0.006,0.025,0.006),MAT_SAC,0,SH_-0.012,a*SD/2,s);mesh(new THREE.BoxGeometry(0.006,0.025,SD),MAT_SAC,a*SW/2,SH_-0.012,0,s)}
 // anses
 s.userData.anses=[];for(const a of[-1,1]){const an=G(0,SH_,a*SD/2,s);const t=mesh(new THREE.TorusGeometry(0.1,0.011,8,24,PI),MAT_ANSE,0,0,0,an);t.scale.set(1,1.5,0.5);s.userData.anses.push(an)}
 s.userData.slots=[];return s}
const SAC=fabriquerSac();
// remplir le sac : liste de couleurs (disposition 2x2 vue de dessus) ; renvoie les boites
const SAC_BOITES=[];for(const c of['rouge','vert','jaune','bleu','orange']){const b=boite(c,{nour:'soupe'});SAC.add(b);SAC_BOITES.push(b)}
function remplirSac(liste,affaisse=0){const pl=[[-0.095,0.065],[0.098,0.07],[-0.1,-0.062],[0.094,-0.066]];SAC_BOITES.forEach(b=>b.visible=false);
 liste.forEach((c,i)=>{const b=SAC_BOITES.find(x=>x.userData.couleur===c);b.visible=true;const p=liste.length===1?[0.02,-0.01]:pl[i];b.position.set(p[0],0.009,p[1]);b.rotation.set(0,(i%2?0.04:-0.05)+(liste.length===1?0.15:0),0);b.userData.niveau(0.8)});
 SAC.scale.set(1,1-affaisse*0.12,1)}
// ---------------- lampe suspendue emaillee jaune ----------------
function lampe(par,x,y,z,col=0xe8b730){const g=G(x,y,z,par);const piv=G(0,0,0,g);// pivot au plafond
 const fil=mesh(CYL(0.006,0.006,1,6),mc(0x222222,0.6),0,-0.5,0,piv,false);g.userData.fil=fil;
 const corps=G(0,-1,0,piv);g.userData.corps=corps;
 const ab=mesh(new THREE.SphereGeometry(0.22,32,16,0,PI*2,0,PI*0.42),new THREE.MeshPhysicalMaterial({color:col,roughness:0.3,clearcoat:1,side:THREE.FrontSide}),0,0,0,corps);ab.scale.set(1,0.85,1);ab.position.y=-0.17;
 const inside=mesh(new THREE.SphereGeometry(0.218,32,16,0,PI*2,0,PI*0.42),new THREE.MeshStandardMaterial({color:0xfff6e0,roughness:0.6,side:THREE.BackSide,emissive:0xffe0a0,emissiveIntensity:0}),0,0,0,corps,false);inside.scale.set(1,0.85,1);inside.position.y=-0.17;
 mesh(CYL(0.03,0.04,0.06,12),mc(0x2a2a2a,0.4),0,0.02,0,corps);
 const ampoule=mesh(SPH(0.05,16,12),new THREE.MeshStandardMaterial({color:0xfff2d0,emissive:0xffd890,emissiveIntensity:0,toneMapped:true}),0,-0.07,0,corps,false);
 const spot=new THREE.SpotLight(0xffc878,0,7,0.95,0.55,1.4);spot.position.set(0,-0.08,0);corps.add(spot);const tg=G(0,-2,0,corps);spot.target=tg;spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.bias=-0.0006;spot.shadow.camera.near=0.1;
 const pt=new THREE.PointLight(0xffc070,0,4,1.5);pt.position.set(0,0.05,0);corps.add(pt);
 const h=halo(0,-0.1,0,0.6,0xffc070,0.0,corps);
 g.userData.allumer=(k,longueur=1)=>{fil.scale.y=longueur;fil.position.y=-longueur/2;corps.position.y=-longueur;spot.intensity=k*8;pt.intensity=k*1.6;ampoule.material.emissiveIntensity=k*6;inside.material.emissiveIntensity=k*0.5;h.material.opacity=k*0.5};
 g.userData.piv=piv;g.userData.allumer(1);return g}
// ---------------- telephone a fil (creme) ----------------
function telephone(par){const g=G(0,0,0,par);const m=mc(0xefe6d2,0.35);
 const base=G(0,0,0,g);mesh(rbox(0.2,0.07,0.22,0.03),m,0,0.035,0,base);const cad=G(0,0.08,0.03,base);mesh(rbox(0.16,0.06,0.13,0.02),m,0,0,0,cad).rotation.x=-0.25;
 for(let i=0;i<12;i++)mesh(CYL(0.008,0.008,0.004,10),mc(0x3a3a3a,0.5),-0.036+(i%3)*0.036,0.062,0.05-Math.floor(i/3)*0.026,base,false);
 const comb=G(0,0,0,g);mesh(CAPS(0.022,0.16,10),m,0,0,0,comb).rotation.z=PI/2;for(const a of[-1,1])mesh(rbox(0.05,0.035,0.06,0.015),m,a*0.095,-0.018,0,comb);
 g.userData.base=base;g.userData.comb=comb;
 // fil spirale (recalcule)
 const fm=mc(0xe8dcc4,0.4);g.userData.fil=null;
 g.userData.maj=(A,B,pliK=0)=>{if(g.userData.fil){g.remove(g.userData.fil);g.userData.fil.geometry.dispose()}const pts=[];const d=B.clone().sub(A),L_=d.length();const n1=V3(0,1,0).cross(d).normalize(),n2=d.clone().cross(n1).normalize();
  for(let i=0;i<=300;i++){const k=i/300;const sag=Math.sin(k*PI)*Math.min(0.25,L_*0.5);const a=k*L_*180;const p=A.clone().lerp(B,k).add(V3(0,-sag,0)).add(n1.clone().multiplyScalar(Math.cos(a)*0.008)).add(n2.clone().multiplyScalar(Math.sin(a)*0.008));pts.push(p)}
  const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),600,0.0022,5,false),fm);t.castShadow=true;g.add(t);g.userData.fil=t};
 return g}
// ---------------- horloge murale ----------------
function horlogeMur(par,x,y,z,ry){const g=G(x,y,z,par);g.rotation.y=ry;mesh(CYL(0.17,0.17,0.04,40),mc(0xf6f0e4,0.4),0,0,0,g).rotation.x=PI/2;const anneau=mesh(new THREE.TorusGeometry(0.17,0.016,10,40),mc(0xb83a2e,0.4),0,0,0.02,g);
 const cad=canv(256,256,g2=>{g2.fillStyle='#fbf6ea';g2.fillRect(0,0,256,256);g2.fillStyle='#2a2a2a';g2.font='700 30px Georgia';g2.textAlign='center';g2.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*PI*2;g2.fillText(String(i),128+Math.sin(a)*96,128-Math.cos(a)*96)}});
 mesh(new THREE.CircleGeometry(0.16,40),new THREE.MeshStandardMaterial({map:cad,roughness:0.5}),0,0,0.0205,g,false);
 const hh=G(0,0,0.025,g),mm=G(0,0,0.028,g);mesh(rbox(0.012,0.08,0.004,0.002),mc(0x1a1a1a,0.5),0,0.035,0,hh,false);mesh(rbox(0.008,0.12,0.004,0.002),mc(0x1a1a1a,0.5),0,0.055,0,mm,false);
 g.userData.heure=(h)=>{hh.rotation.z=-(h%12)/12*PI*2;mm.rotation.z=-(h%1)*PI*2};return g}
// ---------------- bol + assiette retournee ----------------
const MAT_FAI=new THREE.MeshPhysicalMaterial({color:0xf5f2ea,roughness:0.25,clearcoat:0.8});
const texLiseré=canv(256,32,g=>{g.fillStyle='#f5f2ea';g.fillRect(0,0,256,32);g.fillStyle='#3d6fa8';g.fillRect(0,4,256,5)});
function bolAssiette(par,x,y,z){const g=G(x,y,z,par);const b=mesh(new THREE.SphereGeometry(0.075,28,14,0,PI*2,PI*0.5,PI*0.42),MAT_FAI,0,0.075,0,g);mesh(new THREE.TorusGeometry(0.073,0.0035,8,32),mc(0x3d6fa8,0.3),0,0.074,0,g,false).rotation.x=PI/2;
 const a=G(0,0.08,0,g);const as=mesh(CYL(0.11,0.07,0.018,36),MAT_FAI,0,0.009,0,a);mesh(new THREE.TorusGeometry(0.104,0.003,6,40),mc(0x3d6fa8,0.3),0,0.012,0,a,false).rotation.x=PI/2;return g}
// ---------------- calendrier mural ----------------
const CAL_C=document.createElement('canvas');CAL_C.width=512;CAL_C.height=720;const CAL_TEX=new THREE.CanvasTexture(CAL_C);CAL_TEX.colorSpace=THREE.SRGBColorSpace;CAL_TEX.anisotropy=8;
function dessinerCalendrier(mois,cercles,yanis,k=1){const g=CAL_C.getContext('2d');g.fillStyle='#faf7f0';g.fillRect(0,0,512,720);
 // image du haut (paysage kabyle : montagnes, oliviers)
 const gr=g.createLinearGradient(0,0,0,260);gr.addColorStop(0,'#9cc6e4');gr.addColorStop(1,'#f3e3c4');g.fillStyle=gr;g.fillRect(20,20,472,240);g.fillStyle='#8a9a7a';g.beginPath();g.moveTo(20,200);g.lineTo(140,90);g.lineTo(240,170);g.lineTo(350,70);g.lineTo(492,190);g.lineTo(492,260);g.lineTo(20,260);g.fill();
 g.fillStyle='#6e7f3a';for(let i=0;i<7;i++){g.beginPath();g.ellipse(50+i*68,232,26,16,0,0,7);g.fill()}g.fillStyle='#e8e2d6';for(let i=0;i<4;i++)g.fillRect(170+i*40,150-i*6,22,18);
 g.fillStyle='#c4372f';g.font='900 46px Georgia';g.textAlign='center';g.fillText(mois,256,315);
 g.fillStyle='#555';g.font='700 22px Arial';const J=['L','M','M','J','V','S','D'];for(let i=0;i<7;i++)g.fillText(J[i],50+i*69,355);
 g.font='600 30px Arial';let d=1;const dep=2;for(let w=0;w<5;w++)for(let i=0;i<7;i++){const n=w*7+i-dep+1;if(n<1||n>30)continue;const x=50+i*69,y=400+w*64;g.fillStyle=i===6?'#b03a2e':'#333';g.fillText(String(n),x,y)}
 g.strokeStyle='#c4372f';g.lineWidth=7;g.lineCap='round';cercles.forEach((w,j)=>{const kk=cl01(k*cercles.length-j);if(kk<=0)return;const x=50+6*69,y=400+w*64-10;g.beginPath();g.ellipse(x,y,30,25,0.2,-0.5,-0.5+kk*PI*2.1);g.stroke()});
 if(yanis){g.fillStyle='#6b6b6b';g.font='500 34px "Ink Free","Segoe Print",cursive';g.save();g.translate(330,690);g.rotate(-0.06);g.fillText('Yanis ?',0,0);g.restore();g.strokeStyle='rgba(107,107,107,0.8)';g.lineWidth=3;g.beginPath();g.moveTo(452,640);g.lineTo(380,672);g.stroke()}
 CAL_TEX.needsUpdate=true}
// ---------------- photos (portraits dessines au style rond) ----------------
function tete2d(g,x,y,r,peauC,chevC,style,o={}){g.fillStyle=peauC;g.beginPath();g.arc(x,y,r,0,7);g.fill();
 g.fillStyle=chevC;if(style==='boucle'){for(let i=0;i<14;i++){const a=PI+i/13*PI;g.beginPath();g.arc(x+Math.cos(a)*r*0.92,y+Math.sin(a)*r*0.85-r*0.05,r*0.28,0,7);g.fill()}}
 else if(style==='tresses'){g.beginPath();g.arc(x,y-r*0.1,r*1.05,PI,0);g.fill();for(const a of[-1,1]){g.fillRect(x+a*r*0.95-r*0.15,y-r*0.2,r*0.3,r*1.5)}}
 else if(style==='bebe'){for(let i=0;i<6;i++){g.beginPath();g.arc(x-r*0.4+i*r*0.16,y-r*0.85,r*0.16,0,7);g.fill()}}
 else{g.beginPath();g.arc(x,y-r*0.15,r*1.0,PI*1.05,PI*1.95);g.fill();g.fillRect(x-r*0.95,y-r*0.45,r*1.9,r*0.3)}
 g.fillStyle='#fff';for(const a of[-1,1]){g.beginPath();g.ellipse(x+a*r*0.36,y+r*0.05,r*0.17,r*0.2,0,0,7);g.fill()}g.fillStyle=o.oeil||'#3a2418';for(const a of[-1,1]){g.beginPath();g.arc(x+a*r*0.36,y+r*0.08,r*0.11,0,7);g.fill()}
 g.strokeStyle='#7a3a2c';g.lineWidth=r*0.08;g.beginPath();g.arc(x,y+r*0.35,r*0.28,0.2,PI-0.2);g.stroke()}
function photo(dessin,w=240,h=300,jauni=0){return canv(w,h,g=>{g.fillStyle=jauni?'#efe2c0':'#fbfbf8';g.fillRect(0,0,w,h);g.save();g.beginPath();g.rect(14,14,w-28,h-60);g.clip();dessin(g,w,h);g.restore();
 if(jauni){g.fillStyle='rgba(190,150,70,0.28)';g.fillRect(0,0,w,h)}g.strokeStyle='rgba(0,0,0,0.08)';g.strokeRect(1,1,w-2,h-2)})}
const PHOTOS={
 papi:photo((g,w,h)=>{g.fillStyle='#8fb0c8';g.fillRect(0,0,w,h);g.fillStyle='#3d5a7a';g.fillRect(0,h*0.62,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#f4f1ea':'#2c4a78';g.fillRect(40,h*0.6+i*12,w-80,12)}tete2d(g,w/2,h*0.42,62,'#e2b999','#7a4a2a','pere',{oeil:'#6e8496'})},240,300,1),
 badge:photo((g,w,h)=>{g.fillStyle='#e8eef4';g.fillRect(0,0,w,h);g.fillStyle='#2f6fb5';g.fillRect(0,0,w,46);g.fillStyle='#fff';g.font='900 22px Arial';g.fillText('ARCADE • Badge',22,31);g.fillStyle='#a9c4e2';g.fillRect(50,h*0.62,w-100,h);tete2d(g,w/2,h*0.45,56,'#d8a47a','#3b2a20','boucle');g.fillStyle='#333';g.font='700 18px Arial';g.fillText('Y. — Comptabilité',30,h-70)},240,300),
 mariage:photo((g,w,h)=>{g.fillStyle='#f3e6d8';g.fillRect(0,0,w,h);for(let i=0;i<30;i++){g.fillStyle='rgba(255,200,210,0.6)';g.beginPath();g.arc(Math.random()*w,Math.random()*h*0.5,4,0,7);g.fill()}
  g.fillStyle='#f4efe6';g.beginPath();g.moveTo(w*0.62,h*0.5);g.lineTo(w*0.9,h);g.lineTo(w*0.4,h);g.fill();g.fillStyle='#2a2a30';g.fillRect(w*0.12,h*0.55,w*0.36,h);g.fillStyle='#fff';g.fillRect(w*0.27,h*0.55,w*0.06,h*0.2);
  tete2d(g,w*0.32,h*0.42,42,'#d8a47a','#3b2a20','boucle');tete2d(g,w*0.66,h*0.4,40,'#7a4a2e','#14100e','tresses')},300,240),
 bebe:photo((g,w,h)=>{g.fillStyle='#cfe3f0';g.fillRect(0,0,w,h);g.fillStyle='#f6f2e8';g.beginPath();g.ellipse(w/2,h*0.75,w*0.4,h*0.3,0,0,7);g.fill();tete2d(g,w/2,h*0.45,64,'#a8714b','#1e1712','bebe')},240,240)};
const MAT_PHOTO={};for(const k in PHOTOS)MAT_PHOTO[k]=new THREE.MeshStandardMaterial({map:PHOTOS[k],roughness:0.55});
const AIM_COL=[0xd94a3d,0xf2c14e,0x6ab86a,0xe8873a,0x8a5ab0];
function photoAimant(par,cle,x,y,rz,col,ech=1){const g=G(x,y,0,par);g.rotation.z=rz;const im=PHOTOS[cle].image;const w=0.13*ech*(im.width/240),h=0.13*ech*(im.height/240);
 mesh(new THREE.PlaneGeometry(w,h),MAT_PHOTO[cle],0,0,0.002,g,false);const a=mesh(SPH(0.018,14,10),mc(col,0.35),0,h/2-0.012,0.012,g);a.scale.set(1,1,0.55);return g}
// ---------------- vapeur ----------------
const texVap=canv(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,0.55)');r.addColorStop(0.5,'rgba(255,255,255,0.18)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
function vapeur(par,x,y,z,n=10,larg=0.1,haut=0.5,col=0xfff4e6,op=0.35){const L_=[];for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texVap,color:col,transparent:true,opacity:op,depthWrite:false}));par.add(s);nodep(s);L_.push({s,ph:i/n,dx:(Math.random()-0.5)*larg,dz:(Math.random()-0.5)*larg})}
 const o={L:L_,x,y,z,haut,op,maj:(t)=>{for(const p of L_){const k=((t*0.35+p.ph)%1);p.s.position.set(o.x+p.dx+Math.sin(t*1.3+p.ph*9)*0.03*k,o.y+k*o.haut,o.z+p.dz);const sc=0.06+k*0.22;p.s.scale.set(sc,sc,1);p.s.material.opacity=o.op*Math.sin(k*PI)}}};return o}
