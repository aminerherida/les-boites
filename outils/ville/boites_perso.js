// ===== LES BOÎTES — personnages ronds expressifs (base : detour_perso.js, copie enrichie) =====
// Ajouts : chignon (meches grises), cheveux boucles, lunettes rondes dorees, rides/cernes, gilet, tablier a fleurs, manteau, sac a dos,
// jambes debout articulees (marche) et assise au sol.
const peau=(c)=>new THREE.MeshPhysicalMaterial({color:c,roughness:0.55,sheen:0.6,sheenColor:new THREE.Color(0xff9a7a),sheenRoughness:0.5,clearcoat:0.05});
const MAT_OEIL=new THREE.MeshPhysicalMaterial({color:0xf4f1ec,roughness:0.15,clearcoat:1,clearcoatRoughness:0.05});
const MAT_PUP=new THREE.MeshStandardMaterial({color:0x07050a,roughness:0.2});
const MAT_BRILL=new THREE.MeshBasicMaterial({color:0xffffff});
const MAT_LARME=new THREE.MeshPhysicalMaterial({color:0xdff2ff,roughness:0.02,clearcoat:1,transparent:true,opacity:0.8,emissive:0x203040,depthWrite:false});
const MAT_HUMIDE=new THREE.MeshPhysicalMaterial({color:0xe8f6ff,roughness:0.0,clearcoat:1,transparent:true,opacity:0.55,depthWrite:false,emissive:0x101820});
const MAT_CIL=mc(0x1a0f0a,0.6);
const tissu=(c,r=0.95)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const texTablier=canv(256,256,g=>{g.fillStyle='#f3e6cf';g.fillRect(0,0,256,256);let s=5;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(let i=0;i<34;i++){const x=r()*256,y=r()*256;g.fillStyle='#c9564b';for(let k=0;k<5;k++){const a=k/5*PI*2;g.beginPath();g.arc(x+Math.cos(a)*6,y+Math.sin(a)*6,5,0,7);g.fill()}g.fillStyle='#f2c14e';g.beginPath();g.arc(x,y,3.5,0,7);g.fill();g.fillStyle='#6e8a4a';g.beginPath();g.ellipse(x+11,y+8,6,3,0.6,0,7);g.fill()}});
texTablier.wrapS=texTablier.wrapT=THREE.RepeatWrapping;
const texTricot=(c)=>canv(64,64,g=>{g.fillStyle=c;g.fillRect(0,0,64,64);g.globalAlpha=0.16;for(let y=0;y<64;y+=4)for(let x=0;x<64;x+=4){g.fillStyle=(x+y)%8?'#000':'#fff';g.beginPath();g.ellipse(x+2,y+2,1.4,2,0,0,7);g.fill()}});
const tricot=(c)=>{const t=texTricot(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,4);return new THREE.MeshStandardMaterial({map:t,roughness:1})};
const Y_=V3(0,1,0);
function orienter(m,A,B){const d=B.clone().sub(A);m.position.copy(A).add(B).multiplyScalar(0.5);m.quaternion.setFromUnitVectors(Y_,d.normalize())}
// ---------- main ----------
function main(par,mat,cote,taille=1){const h=G(0,0,0,par);h.scale.setScalar(taille);const D=[];
 mesh(rbox(0.074,0.082,0.03,0.014),mat,0,0.046,0,h);
 const X=[-0.027,-0.009,0.009,0.027].map(x=>x*cote*-1);const LG=[0.032,0.036,0.034,0.027];
 for(let i=0;i<4;i++){const k=G(X[i],0.086,0,h);mesh(CAPS(0.0092,LG[i],8),mat,0,LG[i]/2,0,k);const k2=G(0,LG[i],0,k);mesh(CAPS(0.0087,LG[i]*0.8,8),mat,0,LG[i]*0.4,0,k2);D.push([k,k2])}
 const p=G(cote*0.034,0.022,-0.006,h);p.rotation.z=-cote*0.75;p.rotation.y=cote*0.5;mesh(CAPS(0.011,0.03,8),mat,0,0.017,0,p);const p2=G(0,0.034,0,p);mesh(CAPS(0.0102,0.024,8),mat,0,0.013,0,p2);
 h.userData={D,p,p2,cote};return h}
function plier(h,c=0,cp=0.2,ecart=0){const u=h.userData;u.D.forEach(([k,k2],i)=>{k.rotation.x=-c*(1+i*0.06);k2.rotation.x=-c*1.1;k.rotation.z=(i-1.5)*ecart*0.12*u.cote});u.p.rotation.x=-cp*0.6;u.p2.rotation.x=-cp}
function index(h,c=1.5){const u=h.userData;u.D.forEach(([k,k2],i)=>{const cc=i===0?0.05:c;k.rotation.x=-cc;k2.rotation.x=-cc*1.1;k.rotation.z=0});u.p.rotation.x=-0.6;u.p2.rotation.x=-0.8}
// ---------- bouche ----------
function dessinerBouche(c){const f=c.f,g=c.bg,W=512;const key=[f.smile,f.open,f.wide,f.tight,f.blush,f.trem,f.talkv].map(v=>Math.round((v||0)*40)).join(',');if(key===c.bkey)return;c.bkey=key;
 g.clearRect(0,0,W,W);if(c.barbe)g.drawImage(c.barbe,0,0);
 const U=(x,y)=>[256+x*305,256+y*512];
 if(f.blush>0.01){g.fillStyle=`rgba(225,90,90,${0.3*f.blush})`;for(const s of[-1,1]){const [x,y]=U(s*0.52,-0.16);g.beginPath();g.ellipse(x,y,60,26,0,0,7);g.fill()}}
 if(c.fossettes&&(f.smile||0)>0.3){g.fillStyle='rgba(120,60,40,0.3)';for(const s of[-1,1]){const [x,y]=U(s*0.33,0.02);g.beginPath();g.arc(x,y,7,0,7);g.fill()}}
 const s=f.smile||0,o=Math.max(f.open||0,f.talkv||0),w=f.wide||0,tg=f.tight||0,tr=(f.trem||0)*Math.sin(c.t*38)*0.008;
 const cx=0.17+0.05*w-0.04*tg+0.03*Math.max(0,s),cy=-0.035*s+tr;
 const [lx,ly]=U(-cx,cy),[rx,ry]=U(cx,cy-tr*2);
 g.lineCap='round';g.lineJoin='round';
 if(o<0.06){const [mx,my]=U(0,0.045*s+0.005);g.strokeStyle=c.levre;g.lineWidth=13-5*tg;g.beginPath();g.moveTo(lx,ly);g.quadraticCurveTo(mx,my+(s>0?14:0),rx,ry);g.stroke();
  const [ax,ay]=U(0,0.06+0.03*Math.max(0,s));g.strokeStyle='rgba(255,190,170,0.35)';g.lineWidth=7;g.beginPath();g.moveTo(ax-38,ay);g.quadraticCurveTo(ax,ay+10,ax+38,ay);g.stroke()}
 else{const [tx,ty]=U(0,-0.035-0.01*s),[bx,by]=U(0,0.035+o*0.17+0.02*Math.max(0,s));
  g.fillStyle='#3a0e12';g.beginPath();g.moveTo(lx,ly);g.quadraticCurveTo(tx,ty-6,rx,ry);g.quadraticCurveTo(bx,by+12,lx,ly);g.fill();
  g.save();g.clip();g.fillStyle='#f6f0ea';g.fillRect(lx,ty-30,rx-lx,30+o*30);g.fillStyle='#c8505a';g.beginPath();g.ellipse((lx+rx)/2,by,(rx-lx)*0.32,30,0,0,7);g.fill();g.restore();
  g.strokeStyle=c.levre;g.lineWidth=10;g.beginPath();g.moveTo(lx,ly);g.quadraticCurveTo(tx,ty-6,rx,ry);g.quadraticCurveTo(bx,by+12,lx,ly);g.stroke()}
 if(s>0.35||c.rides){g.strokeStyle=`rgba(120,60,40,${c.rides?0.3:0.35})`;g.lineWidth=6;const ss=Math.max(s,c.rides?0.4:0);for(const k of[-1,1]){const [x,y]=U(k*(cx+0.06),cy-0.06);g.beginPath();g.arc(x,y,24,k>0?-0.6:PI-0.6+0.0,k>0?0.9:PI+0.9,false);g.stroke()}}
 c.btex.needsUpdate=true}
function barbe(densite,col){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let sd=3;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 for(let i=0;i<9000*densite;i++){const x=r()*512,y=150+r()*362;const dx=(x-256)/305,dy=(y-256)/512;if(Math.abs(dx)<0.24&&Math.abs(dy)<0.08)continue;if(dy<-0.12&&Math.abs(dx)<0.45)continue;const e=Math.hypot(dx/0.95,(dy-0.25)/0.55);if(e>1)continue;g.fillStyle=col;g.globalAlpha=0.2+r()*0.25;g.fillRect(x,y,2.4,2.4)}return c}
// ---------- le personnage ----------
function perso(o){const C={o,f:{lid:0.12,lidL:0,brow:0,browIn:0,smile:0,open:0,wide:0,tight:0,blush:0,trem:0,talk:0,talkv:0,gx:0,gy:0,tear:0,well:0,wet:0},t:0,bkey:'',side:1};
 const HR=o.hr||0.125,mp=peau(o.peau),mh=tissu(o.chev,0.7);C.mp=mp;
 C.g=G();const g=C.g;S.remove(g);
 C.buste=G(0,0,0,g);
 const mt=o.haut;const tr=mesh(CAPS(o.larg||0.155,o.torse||0.17,16),mt,0,0.2,0,C.buste);tr.scale.set(1,1,0.78);
 if(o.ventre)mesh(SPH(0.15,20,14),mt,0,0.1,0.045,C.buste).scale.set(1.05,0.9,0.9);
 for(const a of[-1,1])mesh(SPH(0.085,16,12),mt,a*0.17,0.31,0,C.buste);
 mesh(CYL(0.045,0.05,0.08,14),mp,0,0.38,0,C.buste);
 if(o.col)mesh(new THREE.TorusGeometry(0.068,0.026,10,24),o.col,0,0.355,0,C.buste).rotation.x=PI/2;
 if(o.devant){const d=mesh(rbox(0.07,0.3,0.02,0.01),o.devant,0,0.2,(o.larg||0.155)*0.78-0.002,C.buste,false);for(let i=0;i<4;i++)mesh(SPH(0.008,8,6),mc(0xe8dcc0,0.4),0.045,0.3-i*0.065,(o.larg||0.155)*0.78+0.004,C.buste,false)}
 if(o.revers){for(const a of[-1,1]){const r=mesh(rbox(0.05,0.2,0.012,0.006),o.haut,a*0.05,0.25,(o.larg||0.155)*0.78+0.004,C.buste,false);r.rotation.z=a*0.28}}
 if(o.chemise)mesh(rbox(0.06,0.09,0.015,0.006),o.chemise,0,0.32,(o.larg||0.155)*0.78-0.01,C.buste,false);
 if(o.tablier){const ta=mesh(rbox(0.25,0.36,0.016,0.008),o.tablier,0,0.12,(o.larg||0.155)*0.78+0.006,C.buste);ta.rotation.x=-0.06;const jupe=mesh(rbox(0.3,0.36,0.016,0.008),o.tablier,0,-0.2,(o.larg||0.155)*0.78+0.03,C.buste);jupe.rotation.x=-0.05;C.jupeTab=jupe;
  for(const a of[-1,1])mesh(CYL(0.005,0.005,0.2,6),o.tablier,a*0.075,0.35,0.05,C.buste,false).rotation.z=a*0.45}
 if(o.manteau){C.pans=mesh(CYL(0.165,0.2,0.42,20,1,true),o.haut,0,-0.18,0,C.buste);C.pans.material=o.haut.clone();C.pans.material.side=THREE.DoubleSide;C.pans.scale.z=0.8}
 if(o.capuche){C.capDos=mesh(new THREE.TorusGeometry(0.1,0.045,10,24),mt,0,0.36,-0.07,C.buste);C.capDos.rotation.x=PI/2+0.4;
  for(const a of[-1,1])mesh(CYL(0.004,0.004,0.12,6),mc(0xeeeeee,0.6),a*0.03,0.28,(o.larg||0.155)*0.78+0.01,C.buste,false)}
 if(o.sacados){C.sacados=G(0,0.22,-0.15,C.buste);mesh(rbox(0.26,0.32,0.13,0.05),mc(0x222222,0.7),0,0,-0.03,C.sacados);mesh(rbox(0.2,0.12,0.04,0.02),mc(0x2c2c2c,0.7),0,-0.07,0.045-0.11,C.sacados);
  for(const a of[-1,1]){const st=mesh(rbox(0.035,0.3,0.012,0.006),mc(0x1a1a1a,0.7),a*0.09,0.0,(o.larg||0.155)*0.78+0.02+0.15,C.sacados,false);st.rotation.x=0.12}}
 // jambes assises (chaise)
 C.jambes=G(0,0,0,g);const mj=o.bas||tissu(0x2c3a5a);const MCH=o.chaus||mc(0x2a2a2a,0.6);
 for(const a of[-1,1]){const cu=mesh(CAPS(0.07,0.3,10),mj,a*0.09,0,0.16,C.jambes);cu.rotation.x=PI/2;const ti=mesh(CAPS(0.06,0.3,10),mj,a*0.09,-0.2,0.33,C.jambes);ti.rotation.x=0.1;mesh(rbox(0.09,0.06,0.2,0.03),MCH,a*0.09,-0.4,0.4,C.jambes)}
 // jambes debout articulees
 C.jambesDebout=G(0,0,0,g);C.jambesDebout.visible=false;C.jd={};
 for(const a of[-1,1]){const hip=G(a*0.085,-0.02,0,C.jambesDebout);mesh(CAPS(0.074,0.34,10),mj,0,-0.19,0,hip);const genou=G(0,-0.37,0,hip);mesh(CAPS(0.066,0.32,10),mj,0,-0.17,0,genou);mesh(rbox(0.1,0.07,0.21,0.03),MCH,0,-0.36,0.05,genou);C.jd[a]={hip,genou}}
 // assis au sol, genoux releves
 C.jambesSol=G(0,0,0,g);C.jambesSol.visible=false;
 for(const a of[-1,1]){const H0=V3(a*0.09,0,0.05),K=V3(a*0.11,0.26,0.36),A_=V3(a*0.1,-0.05,0.62);const cu=mesh(CAPS(0.072,H0.distanceTo(K)-0.07,10),mj,0,0,0,C.jambesSol);orienter(cu,H0,K);const ti=mesh(CAPS(0.064,K.distanceTo(A_)-0.06,10),mj,0,0,0,C.jambesSol);orienter(ti,K,A_);mesh(rbox(0.1,0.07,0.21,0.03),MCH,a*0.1,-0.06,0.68,C.jambesSol)}
 // ---- tete ----
 C.tete=G(0,0.4,0,C.buste);
 C.HC=G(0,HR*0.92,HR*0.05,C.tete);C.HC.scale.setScalar(HR);const hc=C.HC;
 const crane=mesh(SPH(1,40,30),mp,0,0,0,hc);crane.scale.set(o.tl||1,1.0,0.95);C.crane=crane;
 if(o.machoire)mesh(SPH(0.7,28,20),mp,0,-0.42,0.18,hc).scale.set(1.25,0.75,1.05);
 const nez=mesh(SPH(o.nez||0.13,20,16),peau(new THREE.Color(o.peau).multiplyScalar(0.96).getHex()),0,-0.16,0.97,hc);nez.scale.set(1.05,0.85,0.85);
 for(const a of[-1,1]){const or=mesh(SPH(0.2,16,12),mp,a*(o.tl||1)*0.97,-0.04,0.0,hc);or.scale.set(0.42,1,0.75)}
 const bc=document.createElement('canvas');bc.width=bc.height=512;C.bg=bc.getContext('2d');C.btex=new THREE.CanvasTexture(bc);C.btex.colorSpace=THREE.SRGBColorSpace;C.btex.anisotropy=8;
 const dm=new THREE.MeshStandardMaterial({map:C.btex,transparent:true,roughness:0.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 const dec=new THREE.Mesh(new THREE.SphereGeometry(1.004,48,32,PI/2-0.9,1.8,1.45,1.0),dm);dec.scale.copy(crane.scale);dec.renderOrder=3;hc.add(dec);
 C.levre=o.levre||'#7a3a2c';C.barbe=o.barbe?barbe(o.barbe,o.barbeCol||'#2a1a10'):null;C.rides=!!o.rides;C.fossettes=!!o.fossettes;
 // yeux
 C.yeux=[];const ER=o.oeil||0.2,EX=0.36,EY=0.1,EZ=0.79;const mcern=o.cernes?peau(new THREE.Color(o.cernes).getHex()):null;
 for(const s of[-1,1]){const e=G(s*EX,EY,EZ,hc);const bulbe=G(0,0,0,e);mesh(SPH(ER,28,20),MAT_OEIL,0,0,0,bulbe,false);
  const iris=mesh(new THREE.SphereGeometry(ER*1.006,28,8,0,PI*2,0,0.62),new THREE.MeshPhysicalMaterial({color:o.iris||0x5a3a22,roughness:0.25,clearcoat:1}),0,0,0,bulbe,false);iris.rotation.x=PI/2;
  const pup=mesh(new THREE.SphereGeometry(ER*1.012,24,6,0,PI*2,0,0.3),MAT_PUP,0,0,0,bulbe,false);pup.rotation.x=PI/2;
  const b1=mesh(SPH(ER*0.13,10,8),MAT_BRILL,ER*0.3,ER*0.32,ER*0.95,e,false),b2=mesh(SPH(ER*0.06,8,6),MAT_BRILL,-ER*0.28,-ER*0.25,ER*0.97,e,false);
  const pH=mesh(new THREE.SphereGeometry(ER*1.08,28,14,0,PI*2,0,PI/2),mp,0,0,0,e,false);const pB=mesh(new THREE.SphereGeometry(ER*1.07,28,14,0,PI*2,PI/2,PI/2),mp,0,0,0,e,false);
  const cil=mesh(new THREE.TorusGeometry(ER*1.08,ER*(o.cils?0.075:0.05),6,28,PI),MAT_CIL,0,0,0,pH,false);cil.rotation.x=PI/2;
  if(o.cils){const l=mesh(CAPS(ER*0.05,ER*0.22,4),MAT_CIL,s*ER*0.95,ER*0.12,ER*0.3,pH,false);l.rotation.z=-s*1.0}
  if(mcern){const cn=mesh(new THREE.TorusGeometry(ER*1.1,ER*0.07,6,24,PI*0.75),mcern,0,0,0,e,false);cn.rotation.set(PI*0.55,0,PI+PI*0.125);cn.position.y=-ER*0.08}
  if(o.rides){for(let k=0;k<3;k++){const r=mesh(CAPS(0.012,0.07,4),peau(new THREE.Color(o.peau).multiplyScalar(0.82).getHex()),s*ER*1.45,ER*(0.35-k*0.35),-ER*0.35,e,false);r.rotation.z=s*(0.9-k*0.45)}}
  const hum=mesh(new THREE.TorusGeometry(ER*1.04,ER*0.05,6,24,PI*0.8),MAT_HUMIDE,0,0,0,pB,false);hum.rotation.set(PI/2,0,PI*0.1);hum.visible=false;nodep(hum);
  const goutte=mesh(SPH(ER*0.2,14,10),MAT_LARME,0,-ER*0.62,ER*0.86,e,false);goutte.visible=false;nodep(goutte);
  C.yeux.push({s,e,bulbe,pH,pB,b1,b2,hum,goutte})}
 C.sourcils=[];for(const s of[-1,1]){const p=G(s*0.36,0.42,0.86,hc);const cv=new THREE.QuadraticBezierCurve3(V3(-0.2,-0.03,-0.03),V3(0,0.06,0.04),V3(0.2,-0.02,-0.05));const sb=mesh(new THREE.TubeGeometry(cv,12,o.sourcil||0.055,8,false),tissu(o.sourcilCol||o.chev,0.7),0,0,0,p,false);sb.scale.x=s>0?1:-1;
  for(const e of[-1,1])mesh(SPH(o.sourcil||0.055,8,6),tissu(o.sourcilCol||o.chev,0.7),s*e*0.2,-0.025,-0.04,p,false);C.sourcils.push({s,p})}
 C.larmes=[];for(const s of[-1,1]){const pts=[];for(let i=0;i<=12;i++){const k=i/12;const d=V3(s*(0.36+0.08*k),-0.12-0.62*k,0.93-0.2*k).normalize();pts.push(d.multiply(crane.scale).multiplyScalar(1.015))}
  const cv=new THREE.CatmullRomCurve3(pts);const tg=new THREE.TubeGeometry(cv,40,0.022,6,false);const tm=new THREE.Mesh(tg,MAT_HUMIDE);hc.add(tm);tm.visible=false;nodep(tm);
  const dr=mesh(SPH(0.05,16,12),MAT_LARME,0,0,0,hc,false);dr.scale.set(0.75,1.25,0.6);dr.visible=false;nodep(dr);C.larmes.push({s,cv,tm,dr,n:tg.index.count})}
 // ---- cheveux ----
 const calx=o.calx||0.42,calo=o.calotte||1.25;
 const cal=mesh(new THREE.SphereGeometry(1.045,40,24,0,PI*2,0,calo),mh,0,0.02,-0.04,hc);cal.rotation.x=-calx;cal.scale.set(o.tl||1,1,1);
 const axe=V3(0,Math.cos(-calx),Math.sin(-calx));
 let sd=o.graine||17;const r_=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 if(o.style==='boucle'){// petites boucles sur toute la calotte
  const mb=[mh,tissu(new THREE.Color(o.chev).multiplyScalar(1.25).getHex(),0.75)];if(o.gris)mb.push(tissu(o.gris,0.8),tissu(o.gris,0.8));
  for(let i=0;i<o.nb||i<150;i++){const d=V3(r_()*2-1,r_()*2-1,r_()*2-1).normalize();if(d.dot(axe)<Math.cos(calo)+0.08)continue;const q=mesh(SPH(o.boucle||0.15,10,8),mb[i%mb.length],d.x*1.03*(o.tl||1),d.y*1.03+0.02,d.z*1.03-0.04,hc);q.scale.set(1,0.8,1)}}
 if(o.style==='chignon'){const mg=tissu(o.gris||0x8c8580,0.75);
  const bun=mesh(SPH(0.4,24,18),mh,0,0.72,-0.72,hc);bun.scale.set(1,0.9,0.85);for(let i=0;i<5;i++){const a=i/5*PI*2;const b=mesh(new THREE.TorusGeometry(0.28,0.05,8,20,PI*1.2),i%2?mg:mh,0,0.72,-0.72,hc);b.rotation.set(0.6+a*0.2,a,0.3)}
  // meches lissees vers l'arriere
  for(let i=0;i<9;i++){const x=-0.75+i*0.19;const pts=[V3(x*1.0,0.62,0.62),V3(x*0.9,0.95,0.1),V3(x*0.45,0.85,-0.55)];const cv=new THREE.CatmullRomCurve3(pts);mesh(new THREE.TubeGeometry(cv,14,0.07,6,false),i%3===1||o.toutGris?mg:mh,0,0,0,hc,false)}
  for(const a of[-1,1]){const l=mesh(SPH(0.3,14,10),o.toutGris?mg:mh,a*0.88,0.22,0.12,hc);l.scale.set(0.35,0.75,0.7)}}
 if(o.lunettes){C.lunettes=G(0,0,0,hc);const LG_=G(0,0,0,C.lunettes);for(const s of[-1,1]){const r=mesh(new THREE.TorusGeometry(0.27,0.022,8,32),CM.or,s*0.37,0.08,1.05,LG_,false);const v=mesh(new THREE.CircleGeometry(0.26,24),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.05,transparent:true,opacity:0.12,depthWrite:false}),s*0.37,0.08,1.05,LG_,false);nodep(v);
   barre([s*0.64,0.12,1.0],[s*0.98,0.12,0.1],0.018,CM.or,LG_)}barre([-0.1,0.12,1.08],[0.1,0.12,1.08],0.018,CM.or,LG_);C.lunettesG=LG_}
 if(o.capuche){C.capTete=mesh(new THREE.SphereGeometry(1.2,32,20,PI/2+1.05,PI*2-2.1,0,2.2),mt,0,0.05,-0.08,hc);C.capTete.visible=false}
 // ---- bras (IK) ----
 C.bras={};const A=o.bra||0.27,B=o.avb||0.26,mm=o.manche||mt;
 for(const s of[-1,1]){const sh=V3(s*0.19,0.31,0);const up=mesh(CAPS(0.058,A-0.05,10),mm,0,0,0,C.buste);const lo=mesh(CAPS(0.05,B-0.04,10),mm,0,0,0,C.buste);const coude=mesh(SPH(0.058,12,10),mm,0,0,0,C.buste);
  const poignet=G(0,0,0,C.buste);mesh(new THREE.TorusGeometry(0.048,0.012,8,20),o.poignet||mm,0,-0.005,0,poignet,false).rotation.x=PI/2;mesh(CYL(0.032,0.036,0.04,12),mp,0,0.02,0,poignet,false);
  const h=main(poignet,mp,s>0?1:-1,o.main||1.1);h.position.y=0.03;
  C.bras[s]={sh,A,B,up,lo,coude,poignet,h};
  if(o.alliance&&s>0){const al=mesh(new THREE.TorusGeometry(0.0115,0.0032,8,20),CM.or,0,0.012,0,h.userData.D[2][0],false);al.rotation.x=PI/2}}
 g.updateMatrixWorld(true);return C}
const _q=new THREE.Quaternion(),_m=new THREE.Matrix4();
function bras(C,s,cibleW,F,N,pole){const b=C.bras[s];C.g.updateMatrixWorld(true);const T=C.buste.worldToLocal(cibleW.clone());
 const d=T.clone().sub(b.sh);let Ld=d.length();const Lm=b.A+b.B-0.002;if(Ld>Lm){Ld=Lm}d.normalize();
 const ca=cl((b.A*b.A+Ld*Ld-b.B*b.B)/(2*b.A*Ld),-1,1),an=Math.acos(ca);const P=(pole||V3(s*0.5,-1,-0.2)).clone();P.sub(d.clone().multiplyScalar(P.dot(d))).normalize();
 const el=b.sh.clone().add(d.clone().multiplyScalar(Math.cos(an)*b.A)).add(P.multiplyScalar(Math.sin(an)*b.A));const wr=b.sh.clone().add(d.clone().multiplyScalar(Ld));
 orienter(b.up,b.sh,el);orienter(b.lo,el,wr);b.coude.position.copy(el);b.poignet.position.copy(wr);
 C.buste.getWorldQuaternion(_q);_q.invert();const f=(F||wr.clone().sub(el)).clone();if(F)f.applyQuaternion(_q);f.normalize();let n=(N||V3(0,0,1)).clone();if(N)n.applyQuaternion(_q);
 const z=n.clone().negate();z.sub(f.clone().multiplyScalar(z.dot(f))).normalize();const x=V3().crossVectors(f,z).normalize();_m.makeBasis(x,f,z);b.poignet.quaternion.setFromRotationMatrix(_m)}
// bras par cible en repere local du buste
function brasLocal(C,s,lx,ly,lz,fx,fy,fz,nx,ny,nz,pole,c=0.6,cp=0.3){C.g.updateMatrixWorld(true);const B=C.buste;bras(C,s,B.localToWorld(V3(lx,ly,lz)),V3(fx,fy,fz).normalize().transformDirection(B.matrixWorld),V3(nx,ny,nz).normalize().transformDirection(B.matrixWorld),pole||V3(s*0.7,-1,0));plier(C.bras[s].h,c,cp)}
function brasBas(C,s){brasLocal(C,s,s*0.22,-0.2,0.03,0,-1,0.1,-s,0,0,V3(s,0,-0.3),0.5,0.3)}
// bras vers une cible monde (pole local buste)
function brasMonde(C,s,W,F,N,pole,c=0.6,cp=0.3){bras(C,s,W,F,N,pole||V3(s*0.7,-1,0));plier(C.bras[s].h,c,cp)}
// ---------- visage ----------
function visage(C,t){C.t=t;const f=C.f;
 f.talkv=f.talk>0?f.talk*(0.25+0.75*Math.abs(Math.sin(t*11.3)*Math.sin(t*7.1+1))):0;
 for(const y of C.yeux){const lid=cl(f.lid+(y.s>0?f.winkR||0:f.winkL||0),0,1),lidL=cl(f.lidL,0,1);
  y.pH.rotation.x=lerp(-0.62,1.5,lid)-f.brow*0.12;y.pB.rotation.x=lerp(0.62,-0.2,lidL)+(lid>0.95?-0.4:0);
  y.bulbe.rotation.set(-f.gy*0.45,f.gx*0.5,0);y.b1.visible=y.b2.visible=lid<0.7;
  y.hum.visible=f.wet>0.05;y.goutte.visible=f.well>0.05&&y.s===C.side;y.goutte.scale.setScalar(0.4+f.well*0.9)}
 for(const b of C.sourcils){b.p.position.y=0.42+f.brow*0.12-(f.browIn<0?-f.browIn*0.03:0);b.p.rotation.z=-b.s*f.browIn*0.32;b.p.position.x=b.s*(0.36-Math.max(0,-f.browIn)*0.03)}
 for(const l of C.larmes){const on=f.tear>0.01&&l.s===C.side;l.tm.visible=on;l.dr.visible=on&&f.tear<0.99;if(on){const k=cl01(f.tear);l.tm.geometry.setDrawRange(0,Math.floor(l.n*k/6)*6);l.dr.position.copy(l.cv.getPointAt(Math.min(0.999,k)))}}
 dessinerBouche(C)}
const EXPR={neutre:{},triste:{lid:0.35,brow:0.1,browIn:0.9,smile:-0.45,wet:1},rire:{lid:0.55,lidL:0.6,brow:0.4,smile:1,open:0.75,wide:0.6,blush:0.6},sourire:{lid:0.25,lidL:0.35,smile:0.85,blush:0.35},
 tendre:{lid:0.3,lidL:0.3,brow:0.1,browIn:0.3,smile:0.6,blush:0.3},comprend:{lid:0.05,brow:0.45,browIn:0.7,open:0.12,smile:-0.1,wet:0.6},doux:{lid:0.35,lidL:0.15,brow:0.05,browIn:0.25,smile:0.35},
 concentre:{lid:0.25,brow:-0.15,browIn:-0.2,smile:-0.05,tight:0.3},presse:{lid:0.3,brow:-0.1,browIn:0.15,smile:-0.1,tight:0.4},index:{lid:0.05,brow:0.75,browIn:-0.1,smile:0.45,blush:0.3},
 fatigue:{lid:0.45,lidL:0.25,brow:0.2,browIn:0.55,smile:0.3,wet:0.5},defait:{lid:0.3,brow:0.25,browIn:0.95,smile:-0.35,open:0.06,wet:1},surpris:{lid:0.0,brow:0.8,browIn:0.1,open:0.45,wide:0.1},
 seule:{lid:0.4,brow:0.1,browIn:0.45,smile:0.05},sourireTriste:{lid:0.35,lidL:0.25,brow:0.15,browIn:0.6,smile:0.35,wet:0.6},yeuxciel:{lid:0.3,brow:0.45,smile:0.7,blush:0.2}};
function expr(C,nom,k=1,extra){const base={lid:0.12,lidL:0,brow:0,browIn:0,smile:0,open:0,wide:0,tight:0,blush:0,trem:0,talk:0,gx:0,gy:0,tear:0,well:0,wet:0,winkL:0,winkR:0};const e=Object.assign({},base,EXPR[nom]||{});
 for(const k_ in base)C.f[k_]=lerp(base[k_],e[k_],k);if(extra)Object.assign(C.f,extra)}
function melange(C,a,b,k,extra){const A=Object.assign({lid:0.12,lidL:0,brow:0,browIn:0,smile:0,open:0,wide:0,tight:0,blush:0,wet:0},EXPR[a]||{}),B=Object.assign({lid:0.12,lidL:0,brow:0,browIn:0,smile:0,open:0,wide:0,tight:0,blush:0,wet:0},EXPR[b]||{});
 expr(C,'neutre');for(const k_ in A)C.f[k_]=lerp(A[k_],B[k_],k);if(extra)Object.assign(C.f,extra)}
const cligne=(t,ph=0)=>{const x=((t+ph)%3.7);return x<0.13?Math.sin(x/0.13*PI):0};
// ---------- les personnages (fiche du script, couleurs hex) ----------
const TAB=new THREE.MeshStandardMaterial({map:texTablier,roughness:0.9});
const MALIKA62=perso({hr:0.122,style:'chignon',peau:0xc8936a,chev:0x3a2a22,gris:0x8c8580,iris:0x4a2f1e,haut:tricot('#7b2a35'),devant:tissu(0xf3e6cf),tablier:TAB,lunettes:1,cils:1,fossettes:1,rides:1,levre:'#a24a44',larg:0.15,torse:0.15,ventre:1,oeil:0.2,nez:0.11,bra:0.25,avb:0.24,bas:tissu(0x5a4a48),chaus:mc(0x2c3550,0.9),graine:5});
const MALIKA75=perso({hr:0.12,style:'chignon',peau:0xc08a63,chev:0xcfcac4,gris:0xe2ded8,toutGris:1,iris:0x4a2f1e,haut:tricot('#6a2a33'),devant:tissu(0xeee2cc),tablier:TAB,lunettes:1,cils:1,fossettes:1,rides:1,cernes:0x9c6e55,levre:'#9a4a44',larg:0.145,torse:0.14,ventre:1,oeil:0.19,nez:0.11,bra:0.24,avb:0.23,bas:tissu(0x5a4a48),chaus:mc(0x2c3550,0.9),graine:9});
const YANIS18=perso({hr:0.124,style:'boucle',peau:0xd8a47a,chev:0x3b2a20,iris:0x6b4a2b,haut:tissu(0x8e8e8e),capuche:1,sacados:1,larg:0.14,torse:0.16,oeil:0.21,nez:0.115,bra:0.3,avb:0.29,bas:tissu(0x3f5a7a,0.9),chaus:mc(0xf0f0f0,0.6),calotte:1.2,boucle:0.15,graine:3});
const YANIS30=perso({hr:0.124,style:'boucle',peau:0xd8a47a,chev:0x3b2a20,iris:0x6b4a2b,haut:tissu(0xb08a5b,0.9),revers:1,chemise:tissu(0xa9c4e2,0.8),manche:tissu(0xb08a5b,0.9),manteau:1,barbe:0.55,barbeCol:'#3b2a20',larg:0.15,torse:0.17,oeil:0.2,nez:0.115,bra:0.31,avb:0.3,bas:tissu(0x2c3444),chaus:mc(0x4a3020,0.5),calotte:1.15,boucle:0.13,graine:3,alliance:1});
const YANIS30B=perso({hr:0.124,style:'boucle',peau:0xd8a47a,chev:0x3b2a20,iris:0x6b4a2b,haut:tissu(0xa9c4e2,0.8),col:tissu(0xa9c4e2,0.8),barbe:0.55,barbeCol:'#3b2a20',larg:0.15,torse:0.17,oeil:0.2,nez:0.115,bra:0.31,avb:0.3,bas:tissu(0x2c3444),calotte:1.15,boucle:0.13,graine:3,alliance:1});
const YANIS60=perso({hr:0.126,style:'boucle',peau:0xd09c73,chev:0x9a948d,gris:0xc8c2ba,sourcilCol:0x8a847d,iris:0x6b4a2b,haut:tricot('#24324f'),col:tricot('#24324f'),lunettes:1,rides:1,barbe:0.9,barbeCol:'#b7b1aa',ventre:1,larg:0.17,torse:0.17,oeil:0.19,nez:0.12,bra:0.31,avb:0.3,bas:tissu(0x4a4a50),chaus:mc(0x6a4a3a,0.9),calotte:1.05,boucle:0.12,graine:3,alliance:1,machoire:1});
const NOAH=perso({hr:0.122,style:'boucle',peau:0xa8714b,chev:0x1e1712,iris:0x3a2418,haut:tissu(0x5e6b45,0.9),manche:tissu(0x5e6b45,0.9),capuche:1,revers:1,chemise:tissu(0x8e8e8e),larg:0.15,torse:0.17,oeil:0.21,nez:0.11,bra:0.31,avb:0.3,bas:tissu(0x2a2e36),chaus:mc(0xf0f0f0,0.6),calotte:1.15,boucle:0.13,graine:11});
const TOUS=[MALIKA62,MALIKA75,YANIS18,YANIS30,YANIS30B,YANIS60,NOAH];
