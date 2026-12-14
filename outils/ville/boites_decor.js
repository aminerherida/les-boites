// ===== LES BOÎTES — decors : cuisine de Malika (chaude / deuil / finale), couloir + pas de la porte (plan verrouille), studio de Yanis, bureau, maison de Yanis a 60 ans =====
const tex=(w,h,f,rx=1,ry=1)=>{const t=canv(w,h,f);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t};
const bruitTex=(g,w,h,base,n,a,s=2)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.fillStyle=Math.random()<0.5?`rgba(0,0,0,${a*Math.random()})`:`rgba(255,255,255,${a*Math.random()})`;g.fillRect(Math.random()*w,Math.random()*h,s,s)}};
const plan=(w,h,m,x,y,z,ry,par,rx=0)=>{const o=mesh(new THREE.PlaneGeometry(w,h),m,x,y,z,par,false);o.rotation.set(rx,ry,0);return o};
const matT=(t,r=0.9,extra={})=>new THREE.MeshStandardMaterial(Object.assign({map:t,roughness:r},extra));
// textures communes
const T_SOLCUIS=tex(256,256,g=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#c9825a':'#efe4cf';g.fillRect(x*64,y*64,64,64)}g.strokeStyle='rgba(90,60,40,0.35)';g.lineWidth=2;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,256);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(256,i*64);g.stroke()}},10,10);
const T_CARREAU=tex(256,256,g=>{g.fillStyle='#d8cdb8';g.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const k=0.97+Math.random()*0.04;g.fillStyle=`rgb(${241*k|0},${231*k|0},${211*k|0})`;g.fillRect(x*64+2,y*64+2,60,60)}},8,2);
const T_FRISE=tex(256,32,g=>{g.fillStyle='#f1e7d3';g.fillRect(0,0,256,32);g.fillStyle='#3d6fa8';g.fillRect(0,2,256,6);g.fillRect(0,24,256,6);for(let x=0;x<256;x+=32){g.beginPath();g.moveTo(x+16,10);g.lineTo(x+24,16);g.lineTo(x+16,22);g.lineTo(x+8,16);g.fill()}},12,1);
const T_PEINT=tex(128,128,(g,w,h)=>bruitTex(g,w,h,'#efe0c0',2500,0.05),6,3);
const T_CITRON=tex(256,256,g=>{g.fillStyle='#fbfaf4';g.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*64+32+(j%2)*16,y=j*64+32;g.fillStyle='#f4d35e';g.beginPath();g.ellipse(x,y,17,12,0.4,0,7);g.fill();g.fillStyle='#e8b830';g.beginPath();g.ellipse(x+14,y-8,4,3,0.4,0,7);g.fill();g.fillStyle='#5a8a3a';g.beginPath();g.ellipse(x-10,y-14,10,4,-0.5,0,7);g.fill()}
 g.strokeStyle='rgba(120,160,200,0.25)';g.lineWidth=3;for(let i=0;i<=256;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(256,i);g.stroke()}},3,2);
const T_BOIS=tex(256,256,g=>{g.fillStyle='#a8784c';g.fillRect(0,0,256,256);for(let i=0;i<60;i++){g.strokeStyle=`rgba(${80+Math.random()*40|0},${50+Math.random()*20|0},30,${0.15+Math.random()*0.2})`;g.lineWidth=1+Math.random()*3;g.beginPath();const y=Math.random()*256;g.moveTo(0,y);g.bezierCurveTo(80,y+Math.random()*10-5,170,y+Math.random()*10-5,256,y);g.stroke()}},1,1);
const T_PAPIER=tex(256,256,g=>{g.fillStyle='#e9d8b8';g.fillRect(0,0,256,256);for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=i*52+(j%2)*26+10,y=j*52+14;g.fillStyle='#c9876a';for(let k=0;k<4;k++){const a=k/4*PI*2;g.beginPath();g.arc(x+Math.cos(a)*4,y+Math.sin(a)*4,3.5,0,7);g.fill()}g.fillStyle='#8a9a6a';g.beginPath();g.ellipse(x+8,y+9,5,2,0.7,0,7);g.fill()}g.fillStyle='rgba(200,170,120,0.15)';for(let x=0;x<256;x+=26)g.fillRect(x,0,2,256)},4,3);
const T_PAPIER60=tex(128,128,g=>{g.fillStyle='#ead9bd';g.fillRect(0,0,128,128);g.fillStyle='rgba(190,150,100,0.18)';for(let x=0;x<128;x+=16)g.fillRect(x,0,6,128)},6,3);
const T_PARQUET=tex(256,256,g=>{for(let i=0;i<8;i++){const k=0.85+Math.random()*0.25;g.fillStyle=`rgb(${150*k|0},${100*k|0},${62*k|0})`;g.fillRect(i*32,0,32,256);g.fillStyle='rgba(40,20,10,0.4)';g.fillRect(i*32,0,1,256);g.fillRect(i*32,(i*97)%256,32,1)}},3,8);
const T_ASPH=tex(256,256,(g,w,h)=>bruitTex(g,w,h,'#3a3d44',9000,0.18),8,8);
const T_TROT=tex(256,256,g=>{g.fillStyle='#8a8a88';g.fillRect(0,0,256,256);g.strokeStyle='rgba(0,0,0,0.25)';for(let i=0;i<=256;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(256,i);g.stroke()}},8,4);
const T_HERBE=tex(128,128,(g,w,h)=>bruitTex(g,w,h,'#3f5a34',4000,0.2),6,6);
const T_ENDUIT=tex(128,128,(g,w,h)=>bruitTex(g,w,h,'#e3d6c0',3000,0.08),4,4);
const T_METRO=tex(256,128,g=>{g.fillStyle='#cfd2d4';g.fillRect(0,0,256,128);for(let y=0;y<128;y+=32)for(let x=-32;x<256;x+=64){const o=(y/32)%2?32:0;g.fillStyle='#f6f6f3';g.beginPath();g.roundRect(x+o+2,y+2,60,28,5);g.fill()}},4,2);
const T_MOQUETTE=tex(128,128,(g,w,h)=>bruitTex(g,w,h,'#5a5f68',5000,0.15),10,10);
const T_CARTON=canv(256,256,g=>{bruitTex(g,256,256,'#b58b5a',2000,0.08);g.fillStyle='rgba(60,40,20,0.5)';g.fillRect(0,120,256,16);g.fillStyle='#3a2a1a';g.font='700 34px "Ink Free",Arial';g.fillText('CUISINE',60,90)});
const T_NUIT=canv(256,512,g=>{const r=g.createLinearGradient(0,0,0,512);r.addColorStop(0,'#0e1630');r.addColorStop(0.7,'#1e2a4a');r.addColorStop(1,'#2a3658');g.fillStyle=r;g.fillRect(0,0,256,512);
 g.fillStyle='#141a2e';g.fillRect(0,300,90,212);g.fillRect(150,260,106,252);for(let i=0;i<14;i++){g.fillStyle=Math.random()<0.5?'#ffcf7a':'#2a3048';g.fillRect(10+(i%3)*26+(i>8?150:0),320+Math.floor(i/3)*40-(i>8?40:0),14,18)}for(let i=0;i<30;i++){g.fillStyle='rgba(255,255,255,0.6)';g.fillRect(Math.random()*256,Math.random()*240,1.5,1.5)}});
const T_JOURGRIS=canv(256,512,g=>{const r=g.createLinearGradient(0,0,0,512);r.addColorStop(0,'#c9ced4');r.addColorStop(1,'#aab0b8');g.fillStyle=r;g.fillRect(0,0,256,512);g.fillStyle='#9aa0a8';g.fillRect(0,330,100,182);g.fillRect(160,290,96,222);for(let i=0;i<10;i++){g.fillStyle='#8a9098';g.fillRect(14+(i%3)*24+(i>5?160:0),350+Math.floor(i/3)*40-(i>5?60:0),12,18)}});
// ======================================================================
// 1) CUISINE DE MALIKA  (origine du groupe = coin table ; x -2.4..2.4, z -2..3, h 2.7)
// ======================================================================
const CUIS=G(0,0,0);
const KC={};
{const P=CUIS;const W=2.4,ZB=-2,ZF=3,HT=2.7;
 plan(W*2,ZF-ZB,matT(T_SOLCUIS,0.55),0,0,(ZF+ZB)/2,0,P,-PI/2);
 const mur=matT(T_PEINT,0.95);KC.mur=mur;
 plan(W*2,HT,mur,0,HT/2,ZB,0,P);plan(ZF-ZB,HT,mur,-W,HT/2,(ZF+ZB)/2,PI/2,P);plan(W*2,HT,mur,0,HT/2,ZF,PI,P);
 // mur droit avec porte (z 0.75..1.65)
 plan(2.75,HT,mur,W,HT/2,-2+2.75/2,-PI/2,P);plan(1.35,HT,mur,W,HT/2,1.65+1.35/2,-PI/2,P);plan(0.9,0.6,mur,W,2.4,1.2,-PI/2,P);
 for(const z of[0.75,1.65])mesh(rbox(0.08,2.12,0.07,0.02),mc(0xf4efe4,0.6),W-0.02,1.06,z,P);mesh(rbox(0.08,0.07,0.98,0.02),mc(0xf4efe4,0.6),W-0.02,2.12,1.2,P);
 // couloir derriere la porte (sombre chaud)
 const coul=mc(0x8a6a4a,0.95);plan(2,2.7,coul,W+1.2,1.35,1.2,-PI/2,P);plan(2,2.2,coul,W+0.6,1.1,0.7,0,P);plan(2,2.2,coul,W+0.6,1.1,1.7,PI,P);
 plan(W*2,ZF-ZB,mc(0xf6eee0,0.95),0,HT,(ZF+ZB)/2,0,P,PI/2);
 // credence + frise (mur du fond)
 plan(W*2,0.6,matT(T_CARREAU,0.3),0,1.2,ZB+0.005,0,P);plan(W*2,0.07,matT(T_FRISE,0.3),0,1.53,ZB+0.006,0,P);
 // plinthes
 for(const [x,z,ry,w] of[[0,ZB+0.01,0,W*2],[-W+0.01,0.5,PI/2,5]])plan(w,0.1,mc(0xd8c8a8,0.7),x,0.05,z,ry,P);
 // fenetre (fond, x=1.45)
 const FX=1.45,FY=1.55;KC.vitre=plan(0.86,0.96,new THREE.MeshBasicMaterial({map:T_NUIT,toneMapped:false}),FX,FY,ZB+0.01,0,P);
 for(const [x,y,w,h] of[[0,0.5,1.0,0.07],[0,-0.5,1.06,0.08],[-0.47,0,0.07,1.06],[0.47,0,0.07,1.06],[0,0,0.04,0.96]])mesh(rbox(w,h,0.07,0.015),mc(0xf6f2ea,0.5),FX+x,FY+y,ZB+0.03,P);
 mesh(rbox(1.08,0.04,0.16,0.01),mc(0xf6f2ea,0.5),FX,FY-0.54,ZB+0.08,P);
 KC.rideau=[];for(const a of[-1,1]){const r=mesh(new THREE.PlaneGeometry(0.3,0.5,4,4),new THREE.MeshStandardMaterial({color:0xf2e6c8,roughness:0.9,side:THREE.DoubleSide,transparent:true,opacity:0.92}),FX+a*0.36,FY+0.28,ZB+0.07,P,false);KC.rideau.push(r)}
 mesh(CYL(0.008,0.008,1.1,6),mc(0xb88a3a,0.3,0.8),FX,FY+0.55,ZB+0.08,P).rotation.z=PI/2;
 // plan de travail + meubles bas
 for(let x=-2.35;x<2.3;x+=0.6){mesh(rbox(0.58,0.84,0.56,0.02),mc(0xe9dcc0,0.7),x+0.3,0.42,ZB+0.3,P);mesh(rbox(0.5,0.66,0.02,0.015),mc(0xdccdb0,0.6),x+0.3,0.44,ZB+0.585,P);mesh(rbox(0.1,0.02,0.02,0.008),CM.chrome,x+0.3,0.72,ZB+0.6,P)}
 mesh(rbox(4.8,0.05,0.64,0.02),mc(0xb89a72,0.5),0,0.885,ZB+0.32,P);
 // evier sous la fenetre
 mesh(rbox(0.6,0.03,0.42,0.02),mc(0xc8ccd0,0.25,0.8),FX,0.905,ZB+0.3,P);barre([FX,0.9,ZB+0.08],[FX,1.15,ZB+0.08],0.012,CM.chrome,P);barre([FX,1.15,ZB+0.08],[FX,1.15,ZB+0.24],0.012,CM.chrome,P);
 // cuisiniere + casseroles
 mesh(rbox(0.6,0.02,0.5,0.01),mc(0x2a2a2a,0.3),-0.55,0.92,ZB+0.3,P);for(const [x,z] of[[-0.7,ZB+0.2],[-0.4,ZB+0.42]])mesh(CYL(0.09,0.09,0.01,24),mc(0x444444,0.5),x,0.93,z,P);
 KC.marmite=G(-0.7,0.935,ZB+0.2,P);mesh(CYL(0.13,0.12,0.2,28),mc(0xc84a3a,0.3),0,0.1,0,KC.marmite);for(const a of[-1,1])mesh(rbox(0.05,0.03,0.03,0.01),mc(0x2a2a2a,0.4),a*0.15,0.17,0,KC.marmite);
 KC.casserole=G(-0.4,0.935,ZB+0.42,P);mesh(CYL(0.1,0.1,0.11,24),mc(0xb0b4b8,0.25,0.8),0,0.055,0,KC.casserole);barre([0.1,0.09,0],[0.3,0.11,0.05],0.012,mc(0x2a2a2a,0.4),KC.casserole);
 // bocaux, pain, torchon, plante
 for(let i=0;i<4;i++){mesh(CYL(0.05,0.05,0.18,16),new THREE.MeshStandardMaterial({color:0xe8f0ec,roughness:0.08,transparent:true,opacity:0.45}),-2.05+i*0.13,1.0,ZB+0.15,P);mesh(CYL(0.035,0.035,0.12,10),mc([0xe0b452,0x8a5a2a,0xd8d0b8,0x5a8a3a][i],0.8),-2.05+i*0.13,0.97,ZB+0.15,P);mesh(CYL(0.052,0.052,0.03,16),mc(0xd94a3d,0.5),-2.05+i*0.13,1.1,ZB+0.15,P)}
 mesh(CYL(0.06,0.05,0.1,12),mc(0xc8643a,0.8),0.6,0.96,ZB+0.12,P);for(let i=0;i<10;i++)mesh(SPH(0.04,8,6),mc(0x4a7a3a,0.9),0.6+(rnd()-0.5)*0.1,1.04+rnd()*0.1,ZB+0.12+(rnd()-0.5)*0.08,P);
 const torchon=mesh(new THREE.PlaneGeometry(0.2,0.32),matT(canv(64,96,g=>{g.fillStyle='#f6f2ea';g.fillRect(0,0,64,96);g.fillStyle='#c9564b';for(let y=0;y<96;y+=16)g.fillRect(0,y,64,4);for(let x=0;x<64;x+=16)g.fillRect(x,0,4,96)})),0.95,0.66,ZB+0.605,P,false);
 // placards hauts (fond, x -2.3..0.5) : caisson creux + 4 portes
 const PB=mc(0xd8cbb0,0.8);const y0=1.6,y1=2.35,zb=ZB,zf=ZB+0.36;
 mesh(new THREE.BoxGeometry(2.8,0.02,0.36),PB,-0.9,y0,(zb+zf)/2,P);mesh(new THREE.BoxGeometry(2.8,0.02,0.36),PB,-0.9,y1,(zb+zf)/2,P);mesh(new THREE.BoxGeometry(2.8,0.02,0.34),PB,-0.9,1.97,(zb+zf)/2,P);
 for(const x of[-2.3,-1.6,-0.9,-0.2,0.5])mesh(new THREE.BoxGeometry(0.02,0.75,0.36),PB,x,(y0+y1)/2,(zb+zf)/2,P);
 plan(2.8,0.75,mc(0xc8bca4,0.95),-0.9,(y0+y1)/2,zb+0.012,0,P);
 KC.portes=[];for(let i=0;i<4;i++){const xL=-2.3+i*0.7;const pv=G(xL,(y0+y1)/2,zf+0.012,P);mesh(rbox(0.69,0.74,0.022,0.01),mc(0xeee2c8,0.6),0.345,0,0,pv);mesh(rbox(0.55,0.6,0.01,0.008),mc(0xe4d6b8,0.6),0.345,0,0.012,pv,false);mesh(rbox(0.02,0.1,0.02,0.008),CM.chrome,0.62,-0.25,0.025,pv);KC.portes.push(pv)}
 // contenu des placards (version chaude) + rond de poussiere (deuil)
 KC.placardPlein=G(0,0,0,P);for(let i=0;i<6;i++)mesh(CYL(0.1,0.1,0.015,24),MAT_FAI,-0.75+i*0.02,1.62+i*0.016,ZB+0.18,KC.placardPlein);for(let i=0;i<5;i++)mesh(CYL(0.04,0.035,0.09,14),MAT_FAI,-1.05+i*0.1,2.03,ZB+0.18,KC.placardPlein);
 KC.poussiere=plan(0.26,0.26,new THREE.MeshStandardMaterial({map:canv(128,128,g=>{g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,128,128);g.fillStyle='rgba(95,85,70,0.55)';for(let i=0;i<2600;i++){const a=Math.random()*7,r=Math.random()*60;if(r>40&&r<52)continue;g.fillRect(64+Math.cos(a)*r,64+Math.sin(a)*r,1.5,1.5)}}),transparent:true,depthWrite:false,roughness:1}),-0.55,1.983,ZB+0.18,0,P,-PI/2);
 // frigo creme arrondi (mur gauche)
 KC.frigo=G(-W+0.33,0,-0.95,P);KC.frigo.rotation.y=PI/2;{const F=KC.frigo;const cr=mc(0xede6d6,0.3);mesh(rbox(0.68,0.46,0.6,0.05),cr,0,1.49,-0.02,F);mesh(rbox(0.68,0.17,0.6,0.03),cr,0,0.085,-0.02,F);for(const x of[-0.32,0.32])mesh(new THREE.BoxGeometry(0.04,1.12,0.6),cr,x,0.72,-0.02,F);mesh(new THREE.BoxGeometry(0.68,1.12,0.04),cr,0,0.72,-0.3,F);
  // interieur (visible porte ouverte)
  const inte=new THREE.MeshStandardMaterial({color:0xf4f8fa,roughness:0.4,emissive:0xd8ecff,emissiveIntensity:0.15});mesh(new THREE.BoxGeometry(0.58,1.0,0.04),inte,0,0.75,0.29,F,false).visible=false;
  KC.frigoIn=G(0,0,0,F);const cav=mesh(new THREE.BoxGeometry(0.56,1.1,0.5),new THREE.MeshStandardMaterial({color:0xf2f6f8,roughness:0.4,side:THREE.BackSide,emissive:0xcfe6ff,emissiveIntensity:0.04}),0,0.72,0.06,KC.frigoIn,false);
  for(const y of[0.45,0.8])mesh(new THREE.BoxGeometry(0.54,0.01,0.46),new THREE.MeshStandardMaterial({color:0xe8f4ff,roughness:0.05,transparent:true,opacity:0.5}),0,y,0.07,KC.frigoIn,false);for(const y of[0.45,0.8])mesh(new THREE.BoxGeometry(0.54,0.018,0.012),mc(0x9fb4c4,0.3),0,y,0.3,KC.frigoIn,false);
  KC.bols=[bolAssiette(KC.frigoIn,-0.13,0.455,0.06),bolAssiette(KC.frigoIn,0.13,0.455,0.08),bolAssiette(KC.frigoIn,0.02,0.805,0.06)];
  KC.frigoPlein=G(0,0,0,KC.frigoIn);for(let i=0;i<4;i++)mesh(CYL(0.05,0.05,0.14,14),mc([0xf2f2f2,0xd8a040,0x6a9a4a,0xc84a3a][i],0.5),-0.18+i*0.12,0.88,0.05,KC.frigoPlein);
  KC.frigoLum=new THREE.PointLight(0xdcefff,0,1.6,1.4);KC.frigoLum.position.set(0,1.1,0.15);F.add(KC.frigoLum);
  const pv=G(0.3,0,0.285,F);KC.frigoPorte=pv;mesh(rbox(0.66,1.1,0.06,0.05),cr,-0.3,0.72,0.02,pv);mesh(rbox(0.66,0.52,0.06,0.05),cr,-0.3,1.45,0.02,pv);
  mesh(rbox(0.03,0.28,0.04,0.012),CM.chrome,-0.58,0.95,0.07,pv);mesh(rbox(0.03,0.16,0.04,0.012),CM.chrome,-0.58,1.36,0.07,pv);
  // interieur de porte (bacs)
  for(const y of[0.4,0.75])mesh(rbox(0.55,0.08,0.08,0.02),mc(0xe8eef2,0.4),-0.3,y,-0.05,pv,false);
  KC.portePhotos=G(-0.3,0,0.055,pv);// photos + aimants
  KC.photo={papi:photoAimant(KC.portePhotos,'papi',0.12,1.42,0.06,AIM_COL[0]),badge:photoAimant(KC.portePhotos,'badge',-0.12,1.4,-0.08,AIM_COL[1]),mariage:photoAimant(KC.portePhotos,'mariage',0.0,1.03,0.04,AIM_COL[2]),bebe:photoAimant(KC.portePhotos,'bebe',0.12,0.68,-0.05,AIM_COL[3])};
  KC.aimantsDeco=G(0,0,0,KC.portePhotos);for(let i=0;i<6;i++){const f=mesh(SPH(0.022,12,8),mc(AIM_COL[i%5],0.4),-0.22+((i*37)%5)*0.1,0.5+((i*53)%7)*0.15,0.012,KC.aimantsDeco);f.scale.set(1,1.2,0.5)}
  const liste=mesh(new THREE.PlaneGeometry(0.12,0.17),matT(canv(96,128,g=>{g.fillStyle='#fffdf2';g.fillRect(0,0,96,128);g.fillStyle='#1f3a8a';g.font='16px "Ink Free",cursive';['lentilles','semoule','oignons','Yanis'].forEach((s,i)=>g.fillText(s,8,26+i*26))})),-0.2,0.85,0.003,KC.aimantsDeco,false);liste.rotation.z=0.1}
 // calendrier (mur gauche)
 KC.cal=G(-W+0.01,1.52,0.3,P);KC.cal.rotation.y=PI/2;mesh(new THREE.PlaneGeometry(0.36,0.5),new THREE.MeshStandardMaterial({map:CAL_TEX,roughness:0.85}),0,0,0.004,KC.cal,false);mesh(CYL(0.006,0.006,0.02,6),CM.chrome,0,0.27,0.01,KC.cal).rotation.x=PI/2;
 dessinerCalendrier('MARS',[0,2,4],false);
 // horloge (mur droit)
 KC.horloge=horlogeMur(P,W-0.02,2.02,-0.7,-PI/2);KC.horloge.userData.heure(7.6);
 // etagere a epices (mur gauche, au-dessus du telephone)
 mesh(rbox(0.12,0.03,0.6,0.01),mc(0xb89a72,0.6),-W+0.06,1.18,1.25,P);for(let i=0;i<5;i++)mesh(CYL(0.025,0.025,0.08,10),mc([0xd84a3a,0xe0b452,0x8a5a2a,0x5a8a3a,0xe8873a][i],0.6),-W+0.06,1.235,1.02+i*0.11,P);
 // table + toile ciree citrons
 KC.table=G(0.1,0,0.45,P);{const T=KC.table;mesh(rbox(1.3,0.04,0.85,0.012),matT(T_BOIS,0.6),0,0.74,0,T);for(const a of[-1,1])for(const b of[-1,1])mesh(rbox(0.05,0.72,0.05,0.01),mc(0x7a5434,0.6),a*0.58,0.36,b*0.36,T);
  KC.nappe=G(0,0,0,T);const mn=matT(T_CITRON,0.35);mesh(new THREE.BoxGeometry(1.42,0.004,0.97),mn,0,0.762,0,KC.nappe);for(const a of[-1,1]){mesh(new THREE.BoxGeometry(1.42,0.12,0.004),mn,0,0.704,a*0.485,KC.nappe);mesh(new THREE.BoxGeometry(0.004,0.12,0.97),mn,a*0.71,0.704,0,KC.nappe)}}
 // chaises
 KC.chaises=[];const chaise=(x,z,ry)=>{const c=G(x,0,z,P);c.rotation.y=ry;const b=mc(0x9a6a44,0.6);mesh(rbox(0.42,0.04,0.42,0.02),b,0,0.46,0,c);mesh(rbox(0.42,0.36,0.03,0.015),b,0,0.75,-0.2,c);for(let k=0;k<3;k++)mesh(CYL(0.012,0.012,0.34,6),b,-0.14+k*0.14,0.64,-0.2,c);for(const a of[-0.18,0.18])for(const d of[-0.18,0.18])mesh(CYL(0.018,0.016,0.46,8),b,a,0.23,d,c);mesh(rbox(0.38,0.03,0.38,0.015),mc(0xc9564b,0.9),0,0.49,0.01,c);KC.chaises.push(c);return c};
 chaise(0.1,-0.27,0);chaise(0.1,1.17,PI);chaise(-0.78,0.45,PI/2);chaise(0.98,0.45,-PI/2);
 // lampe suspendue jaune
 KC.lampe=lampe(P,0.1,HT,0.45);KC.lampe.userData.allumer(1,0.88);
 // telephone a fil (sur la table, coin gauche)
 KC.tel=telephone(P);KC.tel.position.set(-0.38,0.765,0.2);KC.tel.rotation.y=0.5;
 // version chaude : boites ouvertes sur la table + vapeur
 KC.chaud=G(0,0,0,P);KC.boitesTable=[];const cols=['rouge','vert','jaune','bleu','orange','vert','rouge','jaune'],nours=['couscous','gratin','soupe','soupe','lentilles','couscous','gratin','soupe'];
 [[-0.35,0.62],[-0.12,0.7],[0.12,0.62],[0.38,0.7],[-0.28,0.85],[0.02,0.88],[0.3,0.86],[0.52,0.55]].forEach(([x,z],i)=>{const b=boite(cols[i],{nour:nours[i],niv:0.75});b.position.set(0.1+x,0.765,z);b.rotation.y=(i%3-1)*0.15;b.userData.ouvrir(1);KC.chaud.add(b);KC.boitesTable.push(b)});
 KC.vap=[vapeur(P,-0.7,1.15,ZB+0.2,10,0.12,0.7),vapeur(P,-0.4,1.05,ZB+0.42,8,0.1,0.5)];
 // assiette seule (soir) + verre
 KC.assietteSeule=G(0.1,0.765,0.1,P);mesh(CYL(0.13,0.1,0.02,32),MAT_FAI,0,0.01,0,KC.assietteSeule);mesh(new THREE.TorusGeometry(0.122,0.003,6,40),mc(0x3d6fa8,0.3),0,0.02,0,KC.assietteSeule,false).rotation.x=PI/2;mesh(CYL(0.035,0.03,0.1,16),new THREE.MeshStandardMaterial({color:0xe8f0ec,roughness:0.05,transparent:true,opacity:0.4}),0.2,0.05,-0.05,KC.assietteSeule);
 // version deuil : chaises retournees sur la table, cartons, nappe pliee
 KC.deuil=G(0,0,0,P);{for(const [x,z,r] of[[-0.15,0.4,0.1],[0.38,0.5,-0.2]]){const c=G(0.1+x,0.76+0.95,z,KC.deuil);c.rotation.set(PI,r,0);const b=mc(0x9a6a44,0.6);mesh(rbox(0.42,0.04,0.42,0.02),b,0,0.46,0,c);mesh(rbox(0.42,0.36,0.03,0.015),b,0,0.75,-0.2,c);for(const a of[-0.18,0.18])for(const d of[-0.18,0.18])mesh(CYL(0.018,0.016,0.46,8),b,a,0.23,d,c)}
  const mcart=new THREE.MeshStandardMaterial({map:T_CARTON,roughness:0.95});for(const [x,z,s,r] of[[1.5,1.6,0.5,0.2],[1.55,1.0,0.42,-0.1],[-1.6,1.9,0.46,0.4]]){const c=mesh(new THREE.BoxGeometry(s,s*0.75,s*0.8),mcart,x,s*0.375,z,KC.deuil);c.rotation.y=r;for(const a of[-1,1]){const f=mesh(new THREE.BoxGeometry(s,0.005,s*0.4),mcart,0,s*0.375,a*s*0.2,c);f.rotation.x=a*0.5;f.position.z=a*s*0.4}}
  const pl=mesh(rbox(0.32,0.05,0.25,0.01),matT(T_CITRON,0.4),-0.32,0.785,0.85,KC.deuil);pl.rotation.y=0.2}
 // version finale : grande pile de boites (toutes les couleurs) sur la table
 KC.pile=G(0.1,0.765,0.45,P);{const cc=['rouge','vert','jaune','orange','vert','rouge','jaune','vert','orange','rouge'];let n=0;
  for(const [x,z,hmax] of[[-0.3,-0.12,7],[-0.07,-0.15,9],[0.17,-0.1,8],[0.4,-0.16,6],[-0.2,0.1,6],[0.05,0.1,8],[0.3,0.12,7]])for(let k=0;k<hmax;k++){const b=boite(cc[(n++)%cc.length],{});b.position.set(x+Math.sin(n*1.7)*0.006,k*(BH+0.014),z+Math.cos(n*2.3)*0.006);b.rotation.y=Math.sin(n*3.1)*0.05;KC.pile.add(b)}}
 // lumiere jour gris par la fenetre (deuil)
 KC.jour=new THREE.DirectionalLight(0xd6dde6,0);KC.jour.position.set(1.6,2.8,-4.5);KC.jour.target.position.set(0,0.5,1);P.add(KC.jour);P.add(KC.jour.target);KC.jour.castShadow=true;KC.jour.shadow.mapSize.set(1024,1024);const sc=KC.jour.shadow.camera;sc.left=-3;sc.right=3;sc.top=3;sc.bottom=-3;sc.near=0.5;sc.far=12;KC.jour.shadow.bias=-0.0006;
 KC.rempl=new THREE.PointLight(0xffd8a8,0,6,1.5);KC.rempl.position.set(0.4,2.2,2.4);P.add(KC.rempl);
}
// ======================================================================
// 2) COULOIR + PAS DE LA PORTE (nuit) — porte en z=-1.4, couloir vers +z, exterieur vers -z
// ======================================================================
const PORTE=G(100,0,0);const KP={};
{const P=PORTE;const ZD=-1.4;
 KP.pap=matT(T_PAPIER,0.95);KP.parq=matT(T_PARQUET,0.5);
 plan(1.4,5,KP.parq,0,0,ZD+2.5,0,P,-PI/2);plan(5,2.5,KP.pap,-0.7,1.25,ZD+2.5,PI/2,P);plan(5,2.5,KP.pap,0.7,1.25,ZD+2.5,-PI/2,P);plan(1.4,2.5,KP.pap,0,1.25,ZD+5,PI,P);plan(1.4,5,mc(0xf4ecdc,0.95),0,2.5,ZD+2.5,0,P,PI/2);
 for(const a of[-1,1])plan(5,0.1,mc(0xe8dcc4,0.7),a*0.695,0.05,ZD+2.5,-a*PI/2,P);
 // facade : boite percee (exterieur enduit), cote couloir papier peint
 KP.fac=new THREE.MeshStandardMaterial({map:T_ENDUIT,color:0xf0e2cc,roughness:0.95});
 for(const [x,w] of[[-2.225,3.55],[2.225,3.55]])mesh(new THREE.BoxGeometry(w,3.4,0.22),KP.fac,x,1.7,ZD-0.11,P,false);mesh(new THREE.BoxGeometry(0.9,1.3,0.22),KP.fac,0,2.75,ZD-0.11,P,false);
 for(const x of[-0.575,0.575])plan(0.25,2.5,KP.pap,x,1.25,ZD+0.003,0,P);plan(0.9,0.4,KP.pap,0,2.3,ZD+0.003,0,P);
 // chambranle
 const chb=mc(0xf2ead8,0.6);for(const x of[-0.47,0.47])mesh(rbox(0.06,2.12,0.26,0.01),chb,x,1.06,ZD-0.1,P);mesh(rbox(1.0,0.06,0.26,0.01),chb,0,2.12,ZD-0.1,P);
 // seuil + marche exterieure
 mesh(rbox(1.0,0.03,0.24,0.01),mc(0x9a8a78,0.7),0,0.015,ZD-0.11,P);mesh(rbox(1.6,0.16,0.6,0.02),mc(0xa8a29a,0.85),0,-0.08,ZD-0.52,P);
 // la porte (pivot charniere x=+0.45)
 KP.porteMat=new THREE.MeshStandardMaterial({map:T_BOIS,color:0xb07650,roughness:0.55});
 KP.porte=G(0.44,0,ZD-0.02,P);{const D=KP.porte;mesh(rbox(0.88,1.22,0.05,0.01),KP.porteMat,-0.44,0.61,0,D);mesh(rbox(0.88,0.24,0.05,0.01),KP.porteMat,-0.44,1.96,0,D);for(const x of[-0.82,-0.06])mesh(rbox(0.12,0.64,0.05,0.01),KP.porteMat,x,1.54,0,D);for(const y of[0.36,0.86])for(const s of[-1,1]){mesh(rbox(0.3,0.38,0.012,0.01),KP.porteMat,-0.44+s*0.18,y,0.03,D);mesh(rbox(0.3,0.38,0.012,0.01),KP.porteMat,-0.44+s*0.18,y,-0.03,D)}
  // vitre cathedrale
  const cat=canv(128,160,g=>{g.fillStyle='#e8b070';g.fillRect(0,0,128,160);for(let i=0;i<400;i++){const x=Math.random()*128,y=Math.random()*160;const r=g.createRadialGradient(x,y,0,x,y,6+Math.random()*6);r.addColorStop(0,'rgba(255,240,200,0.5)');r.addColorStop(1,'rgba(160,90,40,0)');g.fillStyle=r;g.fillRect(x-12,y-12,24,24)}});
  KP.vitreMat=new THREE.MeshStandardMaterial({map:cat,color:0xffffff,roughness:0.2,transparent:true,opacity:0.6,emissive:0xffa050,emissiveMap:cat,emissiveIntensity:0.5,side:THREE.DoubleSide,depthWrite:false});
  KP.vitre=mesh(new THREE.PlaneGeometry(0.52,0.62),KP.vitreMat,-0.44,1.55,0,D,false);nodep(KP.vitre);
  for(const [x,y,w,h] of[[0,0.33,0.62,0.04],[0,-0.33,0.62,0.04],[-0.3,0,0.04,0.7],[0.3,0,0.04,0.7]])mesh(rbox(w,h,0.07,0.01),mc(0x6a4028,0.5),-0.44+x,1.55+y,0,D);
  for(const s of[-1,1]){mesh(SPH(0.03,12,10),CM.or,-0.8,1.02,s*0.05,D);mesh(rbox(0.04,0.12,0.01,0.005),CM.or,-0.8,0.95,s*0.03,D,false)}
  // silhouette derriere la vitre (cote couloir)
  const sil=(main)=>canv(128,160,g=>{g.clearRect(0,0,128,160);g.filter='blur(7px)';g.fillStyle='rgba(30,14,8,0.85)';g.beginPath();g.ellipse(70,58,26,30,0,0,7);g.fill();g.beginPath();g.ellipse(66,150,58,46,0,0,7);g.fill();if(main){g.beginPath();g.ellipse(26,118,13,24,-0.2,0,7);g.fill()}});
  KP.silMat=new THREE.MeshBasicMaterial({map:sil(false),transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide});KP.silMain=sil(true);KP.silSans=KP.silMat.map;
  KP.sil=mesh(new THREE.PlaneGeometry(0.5,0.6),KP.silMat,-0.44,1.55,0.012,D,false);nodep(KP.sil);KP.sil.renderOrder=4;KP.vitre.renderOrder=5}
 // porte-manteau + manteaux, console, miroir
 const pm=G(-0.69,0,0.6,P);mesh(rbox(0.03,0.08,0.7,0.01),mc(0x7a5434,0.6),0.02,1.75,0,pm);for(let i=0;i<3;i++)mesh(CYL(0.01,0.01,0.08,8),CM.or,0.06,1.72,-0.25+i*0.25,pm).rotation.z=PI/2;
 const man=mesh(CAPS(0.13,0.55,10),tissu(0x5a3a4a),0.13,1.32,-0.25,pm);man.scale.z=0.6;const man2=mesh(CAPS(0.12,0.5,10),tissu(0x3a4a5a),0.12,1.36,0.25,pm);man2.scale.z=0.55;mesh(new THREE.TorusGeometry(0.08,0.03,8,20),tissu(0xc9564b),0.1,1.62,0.0,pm).rotation.y=PI/2;
 const cons=G(-0.58,0,-0.55,P);mesh(rbox(0.22,0.03,0.5,0.01),mc(0x7a5434,0.6),0,0.85,0,cons);for(const z of[-0.2,0.2])mesh(CYL(0.015,0.015,0.85,8),mc(0x7a5434,0.6),0.06,0.425,z,cons);mesh(new THREE.SphereGeometry(0.08,20,10,0,PI*2,PI/2,PI/2),mc(0x3d6fa8,0.3),0,0.93,0.1,cons);
 mesh(CYL(0.05,0.04,0.1,12),mc(0xc8643a,0.8),0,0.91,-0.15,cons);for(let i=0;i<8;i++)mesh(SPH(0.035,8,6),mc(0x4a7a3a,0.9),(rnd()-0.5)*0.06,0.98+rnd()*0.1,-0.15+(rnd()-0.5)*0.08,cons);
 const mir=G(-0.69,1.45,-0.55,P);mir.rotation.y=PI/2;mesh(new THREE.TorusGeometry(0.2,0.025,10,30),CM.or,0,0,0.01,mir);mesh(new THREE.CircleGeometry(0.19,30),new THREE.MeshStandardMaterial({color:0x9aa8b8,roughness:0.05,metalness:0.9}),0,0,0.005,mir,false);
 // applique orangee (mur droit)
 const ap=G(0.69,1.95,-0.35,P);mesh(new THREE.CylinderGeometry(0.09,0.06,0.14,20,1,true,0,PI),new THREE.MeshStandardMaterial({color:0xf0a04b,emissive:0xf0a04b,emissiveIntensity:1.5,side:THREE.DoubleSide,roughness:0.6}),0,0,0,ap,false).rotation.y=PI/2;halo(0.62,1.95,-0.35,0.5,0xf0a04b,0.55,P);
 KP.appl=new THREE.PointLight(0xf5a050,5,6,1.4);KP.appl.position.set(0.55,1.95,-0.35);KP.appl.castShadow=true;KP.appl.shadow.mapSize.set(512,512);KP.appl.shadow.bias=-0.002;P.add(KP.appl);
 KP.plaf=new THREE.PointLight(0xffc880,1.5,6,1.4);KP.plaf.position.set(0,2.3,1.2);P.add(KP.plaf);
 // ---- exterieur ----
 plan(14,3.6,matT(T_HERBE,1),0,-0.15,ZD-2.0,0,P,-PI/2);
 mesh(new THREE.BoxGeometry(1.0,0.04,3.2),matT(T_TROT,0.9),0,-0.14,ZD-2.2,P);
 plan(30,2.0,matT(T_TROT,0.9),0,-0.12,ZD-4.8,0,P,-PI/2);mesh(new THREE.BoxGeometry(30,0.14,0.15),mc(0x9a9a98,0.8),0,-0.16,ZD-5.85,P);
 plan(30,7,matT(T_ASPH,0.85),0,-0.2,ZD-9.4,0,P,-PI/2);for(let x=-14;x<14;x+=3)plan(1.4,0.12,mc(0xd8d8d0,0.7),x,-0.195,ZD-9.4,0,P,-PI/2);
 // muret + portillon
 for(const a of[-1,1])mesh(rbox(3.2,0.55,0.25,0.03),mc(0xd8ccb8,0.9),a*2.15,0.12,ZD-3.75,P);for(const a of[-1,1])mesh(rbox(0.14,0.8,0.14,0.02),mc(0xd8ccb8,0.9),a*0.6,0.25,ZD-3.75,P);
 for(const a of[-1,1])for(let i=0;i<6;i++){const h=mesh(SPH(0.32,12,10),mc(0x3a5a34,0.95),a*(1.1+i*0.45),0.55,ZD-3.6,P);h.scale.set(1,0.8,0.7)}
 // lampadaire
 const lpx=1.6,lpz=ZD-5.5;mesh(CYL(0.05,0.07,3.6,12),mc(0x2a2e34,0.5,0.4),lpx,1.7,lpz,P);mesh(rbox(0.3,0.3,0.3,0.06),mc(0x2a2e34,0.5,0.4),lpx,3.6,lpz,P);mesh(SPH(0.12,14,10),new THREE.MeshBasicMaterial({color:new THREE.Color(0xffd38a).multiplyScalar(3),toneMapped:false}),lpx,3.48,lpz,P,false);halo(lpx,3.45,lpz,2.2,0xffd38a,0.55,P);
 KP.lamp=new THREE.SpotLight(0xffd38a,30,14,0.9,0.6,1.3);KP.lamp.position.set(lpx,3.4,lpz);KP.lamp.target.position.set(lpx-0.5,0,lpz+1.5);KP.lamp.castShadow=true;KP.lamp.shadow.mapSize.set(1024,1024);KP.lamp.shadow.bias=-0.0008;P.add(KP.lamp);P.add(KP.lamp.target);
 // lanterne au-dessus de la porte
 mesh(rbox(0.14,0.22,0.12,0.03),mc(0x2a2a2a,0.4),0.7,2.35,ZD-0.3,P);mesh(SPH(0.05,10,8),new THREE.MeshBasicMaterial({color:new THREE.Color(0xffc070).multiplyScalar(2.5),toneMapped:false}),0.7,2.33,ZD-0.34,P,false);halo(0.7,2.33,ZD-0.4,0.6,0xffb060,0.5,P);
 KP.lant=new THREE.PointLight(0xffb060,1.6,4,1.5);KP.lant.position.set(0.7,2.3,ZD-0.5);P.add(KP.lant);
 KP.num=mesh(new THREE.PlaneGeometry(0.16,0.16),matT(canv(64,64,g=>{g.fillStyle='#2f6fb5';g.fillRect(0,0,64,64);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(4,4,56,56);g.fillStyle='#fff';g.font='700 34px Georgia';g.textAlign='center';g.fillText('12',32,44)}),0.5),-0.75,1.75,ZD-0.225,P,false);KP.num.rotation.y=PI;
 // maisons d'en face + ciel
 for(let i=-3;i<=3;i++){const w=3.2,h=4+((i*7+9)%3);const x=i*3.6;mesh(new THREE.BoxGeometry(w,h,2),mc([0xc8b8a0,0xb8a890,0xd0c0a8][(i+9)%3],0.95),x,h/2-0.2,ZD-14,P,false);
  for(let k=0;k<4;k++){const on=(i*3+k*5)%4!==0;mesh(new THREE.PlaneGeometry(0.6,0.8),on?new THREE.MeshBasicMaterial({color:new THREE.Color(0xffc878).multiplyScalar(1.4),toneMapped:false}):mc(0x2a3048,0.4),x-0.9+(k%2)*1.8,1.4+Math.floor(k/2)*1.6,ZD-12.99,P,false)}
  mesh(new THREE.ConeGeometry(2.4,1.4,4),mc(0x6a4a42,0.9),x,h-0.2+0.7,ZD-14,P,false).rotation.y=PI/4}
 KP.ciel=plan(80,30,new THREE.MeshBasicMaterial({map:canv(64,256,g=>{const r=g.createLinearGradient(0,0,0,256);r.addColorStop(0,'#0a1028');r.addColorStop(0.6,'#22325a');r.addColorStop(1,'#3a4a70');g.fillStyle=r;g.fillRect(0,0,64,256)}),toneMapped:false,fog:false}),0,8,ZD-30,0,P);
 KP.lune=new THREE.DirectionalLight(0x8aa0d8,0.5);KP.lune.position.set(-4,8,-12);KP.lune.target.position.set(0,0,ZD);P.add(KP.lune);P.add(KP.lune.target);
 // voiture garee (L17/L37 : il part en voiture)
 KP.voit=G(-1.8,-0.2,ZD-7.2,P);{const V=KP.voit;mesh(rbox(3.9,0.7,1.7,0.25),mc(0x50607a,0.35,0.3),0,0.55,0,V);mesh(rbox(2.1,0.55,1.55,0.22),mc(0x50607a,0.35,0.3),-0.2,1.1,0,V);mesh(rbox(2.0,0.45,1.58,0.18),new THREE.MeshStandardMaterial({color:0x1a2230,roughness:0.1,metalness:0.4}),-0.2,1.1,0,V);for(const a of[-1.25,1.25])for(const b of[-0.8,0.8]){const w=mesh(CYL(0.32,0.32,0.22,20),mc(0x1a1a1a,0.8),a,0.32,b,V);w.rotation.x=PI/2}
  KP.phares=[];for(const b of[-0.6,0.6]){const ph=mesh(SPH(0.09,10,8),new THREE.MeshBasicMaterial({color:0x332211}),1.93,0.65,b,V,false);KP.phares.push(ph)}}
}
// ======================================================================
// 3) STUDIO / APPARTEMENT DE YANIS (petite cuisine moderne + congelateur)
// ======================================================================
const STUDIO=G(200,0,0);const KS_={};
{const P=STUDIO;const ZB=-1.5;
 plan(4,4.5,matT(tex(128,128,(g,w,h)=>bruitTex(g,w,h,'#b8b2a8',3000,0.08),6,6),0.6),0,0,0.6,0,P,-PI/2);
 KS_.mur=mc(0xf0f0ec,0.95);plan(4,2.5,KS_.mur,0,1.25,ZB,0,P);plan(4.5,2.5,KS_.mur,-1.6,1.25,0.75,PI/2,P);plan(4.5,2.5,KS_.mur,1.6,1.25,0.75,-PI/2,P);plan(4,2.5,KS_.mur,0,1.25,3.0,PI,P);plan(4,4.5,mc(0xf6f6f4,0.95),0,2.5,0.75,0,P,PI/2);
 plan(2.2,0.6,matT(T_METRO,0.3),-0.5,1.2,ZB+0.005,0,P);
 for(let x=-1.6;x<0.45;x+=0.6){mesh(rbox(0.58,0.84,0.56,0.02),mc(0xf4f4f2,0.5),x+0.3,0.42,ZB+0.3,P);mesh(rbox(0.3,0.02,0.02,0.008),mc(0x6a6e74,0.3,0.6),x+0.3,0.76,ZB+0.59,P)}
 mesh(rbox(2.1,0.04,0.62,0.01),mc(0x9aa0a6,0.4),-0.55,0.86,ZB+0.31,P);
 // bouilloire, mugs, pile de vaisselle, plante
 mesh(CYL(0.08,0.09,0.2,20),mc(0x2a2e34,0.3,0.6),-1.2,0.98,ZB+0.2,P);for(let i=0;i<3;i++){mesh(CYL(0.04,0.035,0.09,14),mc([0xd94a3d,0xf2f2f2,0x2f6fb5][i],0.4),-0.8+i*0.1,0.925,ZB+0.25,P)}
 mesh(CYL(0.05,0.04,0.1,12),mc(0xf2f2f2,0.6),0.25,0.93,ZB+0.15,P);for(let i=0;i<7;i++)mesh(SPH(0.04,8,6),mc(0x4a7a3a,0.9),0.25+(rnd()-0.5)*0.08,1.0+rnd()*0.1,ZB+0.15+(rnd()-0.5)*0.06,P);
 // fenetre (mur gauche)
 KS_.vitre=plan(0.9,1.0,new THREE.MeshBasicMaterial({color:0xffffff,map:T_NUIT,toneMapped:false}),-1.595,1.5,0.2,PI/2,P);for(const [y,z,w,h] of[[0.52,0,1.0,0.05],[-0.52,0,1.0,0.05]])mesh(rbox(0.06,h,w,0.01),mc(0xffffff,0.5),-1.58,1.5+y,0.2,P);
 // congelateur armoire (x 0.6..1.24)
 KS_.cong=G(0.92,0,ZB+0.31,P);{const C_=KS_.cong;const bl=mc(0xf4f6f6,0.35);
  for(const a of[-1,1])mesh(new THREE.BoxGeometry(0.03,1.6,0.6),bl,a*0.31,0.8,0,C_);mesh(new THREE.BoxGeometry(0.64,0.03,0.6),bl,0,1.585,0,C_);mesh(new THREE.BoxGeometry(0.64,0.08,0.6),bl,0,0.04,0,C_);mesh(new THREE.BoxGeometry(0.64,1.6,0.03),bl,0,0.8,-0.285,C_);
  const giv=new THREE.MeshStandardMaterial({color:0xeaf4fb,roughness:0.9,emissive:0xbfe3ff,emissiveIntensity:0.25,map:tex(64,64,(g,w,h)=>bruitTex(g,w,h,'#eef6fc',900,0.15))});
  plan(0.58,1.5,giv,0,0.82,-0.268,0,C_);for(const a of[-1,1])plan(0.58,1.5,giv,a*0.293,0.82,0,-a*PI/2,C_);
  KS_.etag=[0.12,0.48,0.86,1.22];for(const y of KS_.etag)mesh(new THREE.BoxGeometry(0.58,0.012,0.54),mc(0xdce8f0,0.3),0,y,0,C_,false);
  // boites rangees (fixes) : pleines de couvercles colores
  KS_.rang=[];const cc=['bleu','vert','rouge','jaune','orange','vert','rouge','jaune','bleu','vert'];let n=0;
  for(const y of KS_.etag)for(let c=0;c<2;c++)for(let st=0;st<3;st++){if(y>1.1&&st>1)continue;const b=boite(cc[(n++)%cc.length],{});b.position.set(-0.13+c*0.26,y+0.006+st*(BH+0.014),0.02+(st%2)*0.02);b.rotation.y=PI/2+(n%3-1)*0.06;b.scale.setScalar(0.92);C_.add(b);KS_.rang.push(b)}
  KS_.lum=new THREE.PointLight(0xbfe3ff,0,2.4,1.3);KS_.lum.position.set(0,1.45,0.1);C_.add(KS_.lum);
  KS_.porte=G(0.32,0,0.3,C_);mesh(rbox(0.64,1.58,0.05,0.02),bl,-0.32,0.8,0.02,KS_.porte);mesh(rbox(0.025,0.4,0.035,0.01),mc(0x8a9096,0.3,0.6),-0.6,1.0,0.06,KS_.porte);mesh(rbox(0.56,1.48,0.02,0.02),mc(0xe0e8ee,0.5),-0.32,0.8,-0.012,KS_.porte,false);
  KS_.aimant=mesh(new THREE.PlaneGeometry(0.1,0.07),matT(canv(64,48,g=>{g.fillStyle='#f2c14e';g.fillRect(0,0,64,48);g.fillStyle='#222';g.font='700 13px Arial';g.fillText('PIZZA 24/7',3,28)})),-0.2,1.3,0.048,KS_.porte,false);
  KS_.brume=vapeur(C_,0,0.7,0.35,14,0.4,-0.6,0xcfe8ff,0.0)}
 // boites de l'avalanche : depart dans le congelateur (repere monde du studio), arrivee au sol
 KS_.aval=[];const ac=['bleu','vert','rouge','jaune','vert','rouge','bleu','jaune','vert','orange'];
 const arr=[[0.72,-0.55,0.3],[0.85,-0.45,1.2],[1.15,-0.55,-0.4],[0.62,-0.15,2.1],[0.98,-0.1,0.7],[1.3,-0.2,1.6],[0.75,0.15,-0.9],[1.12,0.2,2.6],[0.5,0.32,1.0],[0.9,0.1,0.3]];
 for(let i=0;i<10;i++){const b=boite(ac[i],{fendu:ac[i]==='orange'});P.add(b);const sx=0.79+(i%2)*0.26,sy=0.86+0.006+Math.floor(i/2)%3*(BH+0.014)+(i>=6?0.36:0),sz=ZB+0.31+0.02;KS_.aval.push({b,dep:V3(sx,sy,sz),arr:V3(arr[i][0],0,arr[i][1]+0.1),ry:arr[i][2],dl:i*0.07})}
 // couvercle orange fendu qui roule
 KS_.couvOr=G(0,0,0,P);{const cv=mesh(GEO_COUV,MAT_COUV.orange,0,0,0,KS_.couvOr);mesh(GEO_REBORD,MAT_COUV.orange,0,0.008,0,KS_.couvOr,false);const f=mesh(new THREE.BoxGeometry(0.004,0.02,0.08),mc(0x6a2a08,0.6),0.03,0.002,0.015,KS_.couvOr,false);f.rotation.y=0.5;const f2=mesh(new THREE.BoxGeometry(0.003,0.02,0.05),mc(0x6a2a08,0.6),0.055,0.002,-0.03,KS_.couvOr,false);f2.rotation.y=-0.4}
 KS_.plaf=new THREE.PointLight(0xfff4e8,0,7,1.3);KS_.plaf.position.set(0,2.35,0.5);KS_.plaf.castShadow=true;KS_.plaf.shadow.mapSize.set(512,512);KS_.plaf.shadow.bias=-0.002;P.add(KS_.plaf);
 mesh(CYL(0.2,0.2,0.04,24),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff4e8,emissiveIntensity:1}),0,2.48,0.5,P,false);
 KS_.jour=new THREE.DirectionalLight(0xf4f8ff,0);KS_.jour.position.set(-5,3.5,0.5);KS_.jour.target.position.set(0.5,0.4,-0.5);P.add(KS_.jour);P.add(KS_.jour.target);
}
// ======================================================================
// 4) BUREAU (open space flou)
// ======================================================================
const BUREAU=G(300,0,0);const KB={};
{const P=BUREAU;plan(16,16,matT(T_MOQUETTE,1),0,0,0,0,P,-PI/2);plan(16,16,mc(0xe8ecf0,0.9),0,3,0,0,P,PI/2);
 plan(16,3,mc(0xd8dde2,0.9),0,1.5,-6,0,P);plan(16,3,mc(0xd8dde2,0.9),0,1.5,6,PI,P);plan(16,3,mc(0xd8dde2,0.9),-6,1.5,0,PI/2,P);
 // grandes baies (fond derriere Yanis : z+)
 for(let i=-3;i<=3;i++)plan(1.8,2.2,new THREE.MeshBasicMaterial({color:new THREE.Color(0xdbe8f6).multiplyScalar(1.6),toneMapped:false}),i*2,1.5,5.98,PI,P);
 for(let i=-6;i<=6;i++)for(let j=-2;j<=2;j++){const pl=plan(1.2,0.3,new THREE.MeshBasicMaterial({color:new THREE.Color(0xe6f0ff).multiplyScalar(2.2),toneMapped:false}),i*1.4,2.99,j*2.4,0,P,PI/2)}
 // bureaux du fond + collegues (silhouettes simples)
 const bur=(x,z,ry,perso_)=>{const b=G(x,0,z,P);b.rotation.y=ry;mesh(rbox(1.4,0.04,0.75,0.01),mc(0xf2f2f0,0.5),0,0.74,0,b);for(const a of[-1,1])mesh(rbox(0.04,0.72,0.7,0.01),mc(0x8a9096,0.4,0.5),a*0.66,0.36,0,b);mesh(rbox(0.55,0.34,0.03,0.01),mc(0x1a1c20,0.3),0,1.05,-0.2,b);mesh(new THREE.PlaneGeometry(0.5,0.29),new THREE.MeshBasicMaterial({color:new THREE.Color(0x8ab4e8).multiplyScalar(1.3),toneMapped:false}),0,1.05,-0.183,b,false);
  if(perso_){const c=mesh(CAPS(0.17,0.35,10),mc([0x6a7a8a,0xa05a4a,0x4a6a5a][Math.abs(Math.round(x))%3],0.9),0,0.95,0.45,b);mesh(SPH(0.13,16,12),mc([0xc98e63,0x8a5a3a,0xe8c0a0][Math.abs(Math.round(z))%3],0.6),0,1.42,0.45,b)}return b};
 for(const [x,z,p] of[[-1.6,2.2,1],[0.2,2.6,0],[1.8,2.0,1],[-0.8,4.2,1],[1.2,4.4,1],[-2.6,3.8,0],[2.8,3.4,1]])bur(x,z,PI,p);
 // le bureau de Yanis (face a -z, ecran vers +z)
 KB.b=G(0,0,0,P);mesh(rbox(1.4,0.04,0.75,0.01),mc(0xf2f2f0,0.5),0,0.74,0,KB.b);for(const a of[-1,1])mesh(rbox(0.04,0.72,0.7,0.01),mc(0x8a9096,0.4,0.5),a*0.66,0.36,0,KB.b);
 mesh(rbox(0.62,0.38,0.03,0.01),mc(0x1a1c20,0.3),0,1.07,-0.22,KB.b);KB.ecran=mesh(new THREE.PlaneGeometry(0.58,0.34),new THREE.MeshBasicMaterial({map:canv(256,150,g=>{g.fillStyle='#f4f8fc';g.fillRect(0,0,256,150);g.fillStyle='#2f6fb5';g.fillRect(0,0,256,18);for(let i=0;i<9;i++){g.fillStyle=i%2?'#e2eaf2':'#ffffff';g.fillRect(8,26+i*13,240,12);g.fillStyle='#4a5a6a';g.fillRect(12,29+i*13,40+(i*37)%90,5);g.fillRect(170,29+i*13,50,5)}}),toneMapped:false}),0,1.07,-0.204,KB.b,false);
 mesh(rbox(0.06,0.2,0.06,0.01),mc(0x2a2c30,0.4),0,0.85,-0.24,KB.b);KB.clavier=mesh(rbox(0.44,0.02,0.15,0.005),mc(0x2a2c30,0.5),0,0.77,0.08,KB.b);
 mesh(CYL(0.04,0.035,0.1,14),mc(0xd94a3d,0.4),0.45,0.81,0.05,KB.b);for(let i=0;i<5;i++)mesh(rbox(0.21,0.004,0.3,0.002),mc(0xf8f8f4,0.9),-0.45,0.765+i*0.005,0.0,KB.b,false);
 KB.chaise=G(0,0,0.55,P);mesh(rbox(0.48,0.08,0.46,0.03),mc(0x2a2c30,0.6),0,0.48,0,KB.chaise);mesh(rbox(0.46,0.55,0.07,0.03),mc(0x2a2c30,0.6),0,0.8,0.22,KB.chaise);mesh(CYL(0.03,0.03,0.4,10),CM.chrome,0,0.25,0,KB.chaise);
 KB.lum=new THREE.DirectionalLight(0xe6f0ff,1.8);KB.lum.position.set(1,4,4);KB.lum.target.position.set(0,0.8,0);P.add(KB.lum);P.add(KB.lum.target);KB.lum.castShadow=true;const sc=KB.lum.shadow.camera;sc.left=-2;sc.right=2;sc.top=2;sc.bottom=-2;KB.lum.shadow.mapSize.set(1024,1024);
}
// ======================================================================
// 5) MAISON DE YANIS A 60 ANS (cuisine chaude bois clair)
// ======================================================================
const MAISON=G(400,0,0);const KM={};
{const P=MAISON;const ZB=-2,HT=2.6;
 plan(5,5,matT(tex(256,256,g=>{for(let i=0;i<8;i++){const k=0.9+Math.random()*0.15;g.fillStyle=`rgb(${200*k|0},${168*k|0},${122*k|0})`;g.fillRect(0,i*32,256,32);g.fillStyle='rgba(80,50,20,0.3)';g.fillRect(0,i*32,256,1)}},4,4),0.55),0,0,0.5,0,P,-PI/2);
 const mur=matT(tex(128,128,(g,w,h)=>bruitTex(g,w,h,'#f1e2c6',2500,0.05),6,3),0.95);plan(5,HT,mur,0,HT/2,ZB,0,P);plan(5,HT,mur,-2.2,HT/2,0.5,PI/2,P);plan(5,HT,mur,2.2,HT/2,0.5,-PI/2,P);plan(5,HT,mur,0,HT/2,3,PI,P);plan(5,5,mc(0xf6eee0,0.95),0,HT,0.5,0,P,PI/2);
 const bois=mc(0xd9b98c,0.6);for(let x=-2.15;x<2.1;x+=0.6){mesh(rbox(0.58,0.84,0.56,0.02),bois,x+0.3,0.42,ZB+0.3,P);mesh(rbox(0.1,0.02,0.02,0.008),mc(0x3a3a3a,0.4),x+0.3,0.72,ZB+0.6,P)}mesh(rbox(4.4,0.05,0.64,0.02),mc(0xf2ece2,0.35),0,0.885,ZB+0.32,P);
 plan(4.4,0.55,matT(tex(128,64,g=>{g.fillStyle='#d8d0c4';g.fillRect(0,0,128,64);for(let y=0;y<64;y+=16)for(let x=0;x<128;x+=16){g.fillStyle=(x+y)%32?'#f4efe6':'#e8e0d0';g.fillRect(x+1,y+1,14,14)}},10,2),0.3),0,1.18,ZB+0.005,0,P);
 KM.vitre=plan(0.9,0.9,new THREE.MeshBasicMaterial({map:T_NUIT,toneMapped:false}),1.2,1.6,ZB+0.01,0,P);for(const [x,y,w,h] of[[0,0.47,1.0,0.06],[0,-0.47,1.0,0.06],[-0.47,0,0.06,1.0],[0.47,0,0.06,1.0]])mesh(rbox(w,h,0.07,0.015),bois,1.2+x,1.6+y,ZB+0.03,P);
 // cocotte + louche, planche, fruits
 KM.cocotte=G(-0.6,0.91,ZB+0.3,P);mesh(CYL(0.15,0.14,0.16,28),mc(0xe8873a,0.3),0,0.08,0,KM.cocotte);mesh(CYL(0.12,0.12,0.005,24),MAT_NOUR.soupe,0,0.15,0,KM.cocotte,false);
 mesh(new THREE.SphereGeometry(0.14,20,10,0,PI*2,PI/2,PI/2),mc(0xf2ece2,0.4),0.5,1.0,ZB+0.22,P);for(let i=0;i<5;i++)mesh(SPH(0.05,12,10),mc([0xf2c14e,0xd94a3d,0x6ab86a][i%3],0.5),0.5+(rnd()-0.5)*0.12,1.0+rnd()*0.05,ZB+0.22+(rnd()-0.5)*0.1,P);
 // frigo blanc + dessins d'enfants (mur droit)
 const fr=G(1.85,0,-0.9,P);fr.rotation.y=-PI/2;mesh(rbox(0.7,1.8,0.62,0.05),mc(0xf6f6f4,0.3),0,0.9,0,fr);mesh(rbox(0.03,0.4,0.04,0.01),CM.chrome,0.28,1.1,0.33,fr);
 for(let i=0;i<3;i++){const d=mesh(new THREE.PlaneGeometry(0.2,0.16),matT(canv(96,76,g=>{g.fillStyle='#fffef6';g.fillRect(0,0,96,76);g.lineWidth=4;g.strokeStyle=['#2f6fb5','#d94a3d','#4fa36b'][i];g.beginPath();g.arc(30,30,16,0,7);g.stroke();g.beginPath();g.moveTo(50,60);g.lineTo(80,20);g.stroke();g.fillStyle='#f2c14e';g.beginPath();g.arc(75,15,9,0,7);g.fill()})),-0.15+i*0.12,1.0+((i*7)%3)*0.2,0.315,fr,false);d.rotation.z=(i-1)*0.08}
 // table bois + chaises
 KM.table=G(0,0,0.4,P);mesh(rbox(1.3,0.05,0.85,0.02),matT(T_BOIS,0.5,{color:0xffe6c0}),0,0.74,0,KM.table);for(const a of[-1,1])for(const b of[-1,1])mesh(rbox(0.06,0.72,0.06,0.01),mc(0xb08a5b,0.6),a*0.58,0.36,b*0.36,KM.table);
 for(const [x,z,r] of[[0,1.12,PI],[-0.78,0.4,PI/2],[0.78,0.4,-PI/2]]){const c=G(x,0,z,P);c.rotation.y=r;mesh(rbox(0.42,0.04,0.42,0.02),bois,0,0.46,0,c);mesh(rbox(0.42,0.36,0.03,0.015),bois,0,0.75,-0.2,c);for(const a of[-0.18,0.18])for(const d of[-0.18,0.18])mesh(CYL(0.018,0.016,0.46,8),bois,a,0.23,d,c)}
 KM.lampe=lampe(P,0,HT,0.4);KM.lampe.userData.allumer(1,0.82);
 // etagere (mur gauche, pres de la table, sous la lumiere de la lampe) + boite bleue = pot a crayons
 const et=G(-0.75,1.5,-2.0,P);et.rotation.y=-PI/2;mesh(rbox(0.22,0.03,0.9,0.01),bois,0.11,0,0,et);for(const z of[-0.35,0.35])mesh(rbox(0.03,0.14,0.03,0.01),mc(0x3a3a3a,0.4),0.02,-0.08,z,et);
 for(let i=0;i<4;i++)mesh(rbox(0.13,0.2+(i%2)*0.04,0.035,0.004),mc([0x7b2a35,0x2c3550,0x6e7f3a,0xc9a24a][i],0.7),0.09,0.12+(i%2)*0.02,-0.38+i*0.04,et);
 KM.potCrayons=boite('bleu',{pot:true});KM.potCrayons.position.set(0.11,0.03,0.18);KM.potCrayons.rotation.y=PI/2+0.25;et.add(KM.potCrayons);
 for(let i=0;i<7;i++){const c=mesh(CYL(0.005,0.005,0.17,6),mc([0xd94a3d,0x2f6fb5,0xf2c14e,0x4fa36b,0x222222,0xe8873a,0x8a5ab0][i],0.5),-0.05+(i%4)*0.03,0.09,-0.03+Math.floor(i/4)*0.04,KM.potCrayons);c.rotation.set((i%3-1)*0.15,0,(i%4-1.5)*0.12)}
 KM.photo=photoAimant(et,'papi',0.02,0.26,0,AIM_COL[2],0.9);KM.photo.position.set(0.01,0.2,0.32);KM.photo.rotation.set(0,PI/2,0.05);
 // boites ouvertes sur la table (L35) : rouge, vert, jaune, orange
 KM.boites=[];[['rouge',-0.3,0.25],['vert',-0.08,0.3],['jaune',0.14,0.25],['orange',0.36,0.3]].forEach(([c,x,z],i)=>{const b=boite(c,{nour:['couscous','gratin','soupe','lentilles'][i],niv:0.7});b.position.set(x,0.765,z);b.rotation.y=(i-1.5)*0.08;b.userData.ouvrir(1);P.add(b);KM.boites.push(b)});
 KM.vap=vapeur(P,-0.6,1.1,ZB+0.3,10,0.14,0.6);
 KM.rempl=new THREE.PointLight(0xffd0a0,0,6,1.5);KM.rempl.position.set(0.6,2.0,2.2);P.add(KM.rempl);
}
const SETS={cuis:CUIS,porte:PORTE,studio:STUDIO,bureau:BUREAU,maison:MAISON};
