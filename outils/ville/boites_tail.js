// ===== LES BOÎTES — plans, ambiances, animation, sous-titres, contrat de rendu (window.rendreImage(t)) =====
const DUR=DATA.duree;
SKY.visible=false;sun.intensity=0;sun.castShadow=false;S.fog=null;R.toneMapping=THREE.NoToneMapping;
// ---------------- objets mobiles ----------------
function mainSeule(peauC,manche,cote,ech=1.32){const g=new THREE.Group();const mp=peau(peauC);const av=mesh(CAPS(0.05,0.26,10),manche,0,-0.17,0,g);mesh(new THREE.TorusGeometry(0.05,0.014,8,20),manche,0,-0.03,0,g,false).rotation.x=PI/2;mesh(CYL(0.034,0.038,0.05,12),mp,0,0.0,0,g,false);
 const h=main(g,mp,cote,1);h.position.y=0.02;g.scale.setScalar(ech);g.userData.h=h;g.visible=false;return g}
const _x=V3(),_z=V3(),_mb=new THREE.Matrix4();
function poser(o,par,pos,F,N){if(o.parent!==par)par.add(o);o.visible=true;o.position.copy(pos);const f=F.clone().normalize();const z=N.clone().negate();z.sub(f.clone().multiplyScalar(z.dot(f))).normalize();_x.crossVectors(f,z).normalize();_mb.makeBasis(_x,f,z);o.quaternion.setFromRotationMatrix(_mb)}
const MANCHE_M=tricot('#7b2a35'),MANCHE_M75=tricot('#6a2a33');
const MAINS={mG:mainSeule(0xc8936a,MANCHE_M,1),mD:mainSeule(0xc8936a,MANCHE_M,-1),m75G:mainSeule(0xc08a63,MANCHE_M75,1),m75D:mainSeule(0xc08a63,MANCHE_M75,-1),
 yD:mainSeule(0xd8a47a,tissu(0xb08a5b,0.9),-1),yG:mainSeule(0xd8a47a,tissu(0xb08a5b,0.9),1),ybD:mainSeule(0xd8a47a,tissu(0xa9c4e2,0.8),-1),ybG:mainSeule(0xd8a47a,tissu(0xa9c4e2,0.8),1)};
const LOUCHE=new THREE.Group();{mesh(new THREE.SphereGeometry(0.045,20,10,0,PI*2,PI/2,PI/2),CM.chrome,0,0,0,LOUCHE);barre([0.04,0.01,0],[0.3,0.16,0],0.007,CM.chrome,LOUCHE);const n=mesh(new THREE.CircleGeometry(0.04,20),MAT_NOUR.soupe,0,-0.01,0,LOUCHE,false);n.rotation.x=-PI/2;LOUCHE.userData.nour=n;LOUCHE.visible=false}
const CUILL=new THREE.Group();{mesh(new THREE.SphereGeometry(0.03,16,8,0,PI*2,PI/2,PI/2),CM.chrome,0,0,0,CUILL).scale.set(1,0.5,1.4);barre([0.0,0.005,0.03],[0.0,0.06,0.2],0.006,CM.chrome,CUILL);CUILL.visible=false}
const MOBILE=new THREE.Group();{mesh(rbox(0.072,0.15,0.009,0.01),CM.noir,0,0,0,MOBILE);const sc_=mesh(new THREE.PlaneGeometry(0.064,0.138),new THREE.MeshBasicMaterial({map:canv(128,256,g=>{const r=g.createLinearGradient(0,0,0,256);r.addColorStop(0,'#3a6ab0');r.addColorStop(1,'#7a5ab0');g.fillStyle=r;g.fillRect(0,0,128,256);g.fillStyle='rgba(255,255,255,0.9)';g.font='700 30px Arial';g.textAlign='center';g.fillText('18:42',64,60);for(let i=0;i<3;i++){g.fillStyle='rgba(255,255,255,0.85)';g.beginPath();g.roundRect(10,100+i*44,108,36,8);g.fill()}}),toneMapped:false}),0,0,0.0047,MOBILE,false);MOBILE.visible=false}
const CLES=new THREE.Group();{mesh(new THREE.TorusGeometry(0.018,0.0025,8,24),CM.argent,0,0,0,CLES);for(let k=0;k<2;k++){const c=G(0,-0.02,0,CLES);c.rotation.z=(k-0.5)*0.5;mesh(rbox(0.016,0.022,0.004,0.004),k?mc(0x2a2a2e,0.4):CM.argent,0,-0.012,0,c);mesh(rbox(0.006,0.045,0.002,0.001),CM.argent,0,-0.045,0,c)}mesh(rbox(0.03,0.05,0.012,0.008),mc(0x1a1a1a,0.4),0.02,-0.03,0,CLES);CLES.scale.setScalar(1.3);CLES.visible=false}
const HERO=boite('bleu',{etiquette:true,nour:'soupe',niv:0.75});HERO.visible=false;
const HERO_GIVRE=mesh(new THREE.PlaneGeometry(0.19,0.13),MAT_GIVRE,0,0.0135,0,HERO.userData.cv,false);HERO_GIVRE.rotation.x=-PI/2;nodep(HERO_GIVRE);
const HERO_GIVRE_C=mesh(rbox(BW+0.002,BH+0.002,BD+0.002,0.018,2),new THREE.MeshStandardMaterial({color:0xeaf4ff,roughness:0.9,transparent:true,opacity:0.35,depthWrite:false}),0,BH/2,0,HERO,false);nodep(HERO_GIVRE_C);
const INS={rouge:boite('rouge',{nour:'couscous'}),vert:boite('vert',{nour:'gratin'}),jaune:boite('jaune',{nour:'soupe'}),bleu:boite('bleu',{nour:'soupe'}),pose:boite('vert',{})};for(const k in INS)INS[k].visible=false;
const BOLG=bolAssiette(S,0,0,0);BOLG.visible=false;
const MOBILES=[...Object.values(MAINS),LOUCHE,CUILL,MOBILE,CLES,HERO,BOLG,SAC,...Object.values(INS)];
function mettre(o,par,x,y,z,rx=0,ry=0,rz=0){if(o.parent!==par)par.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o}
// fil spirale du telephone (passe par un point du doigt)
let FIL=null;const MFIL=mc(0xe8dcc4,0.4);
function filTel(par,pts){if(FIL){FIL.parent&&FIL.parent.remove(FIL);FIL.geometry.dispose()}const cv=new THREE.CatmullRomCurve3(pts);const L_=cv.getLength();const P2=[];const n=360;
 for(let i=0;i<=n;i++){const k=i/n;const p=cv.getPointAt(k),tg=cv.getTangentAt(k);const a=V3(0,1,0).cross(tg).normalize();if(a.lengthSq()<0.1)a.set(1,0,0);const b=tg.clone().cross(a).normalize();const an=k*L_*170;P2.push(p.add(a.multiplyScalar(Math.cos(an)*0.007)).add(b.multiplyScalar(Math.sin(an)*0.007)))}
 FIL=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P2),900,0.0021,5,false),MFIL);FIL.castShadow=true;par.add(FIL)}
// ---------------- ambiances ----------------
const ENV={chaud:envDe(0x6a4a3a,0xffd8a0,0x5a3a2a,V3(0,1,0),0xffc070,0.4),gris:envDe(0xb8bec6,0xd0d4d8,0x7a7a78,V3(0,1,0.3),0xe0e8f0,0.2),froid:envDe(0x1a2a44,0x7aa4d0,0x101822,V3(0,0.5,1),0xbfe3ff,0.5),nuit:envDe(0x0e1630,0x2a3658,0x14100c,V3(0,1,0),0xffb060,0.2),bureau:envDe(0xdde6f0,0xeef3f8,0x8a9098,V3(0,1,1),0xffffff,0.3)};
const AMB={
 chaud:{env:'chaud',hc:0xffd9b0,hg:0x5a3a28,hi:0.5,lamp:1,rempl:1.3,fill:0xffd2a0,fi:0.7,expo:0.93,tint:[1.06,1.0,0.9],lift:[0.04,0.025,0.015],sat:1.05,bloom:0.45,vig:0.32,con:1.02},
 soir:{env:'nuit',hc:0x9aa6c8,hg:0x3a2a22,hi:0.38,lamp:0.8,rempl:0.4,fill:0xffc890,fi:0.5,expo:0.95,tint:[1.02,0.98,0.95],lift:[0.02,0.02,0.035],sat:0.9,bloom:0.4,vig:0.42,con:1.04},
 deuil:{env:'gris',hc:0xc4cad2,hg:0x5a5650,hi:0.62,lamp:0,jour:1.7,rempl:0,fill:0xdfe6ee,fi:0.5,expo:0.86,tint:[0.96,1.0,1.05],lift:[0.04,0.045,0.055],sat:0.55,bloom:0.15,vig:0.3,con:0.95,jourVitre:1},
 final:{env:'chaud',hc:0x9aa4b8,hg:0x4a3a30,hi:0.55,lamp:1,jour:0.4,rempl:0.3,fill:0xffd2a0,fi:0.5,expo:0.97,tint:[1.04,1.0,0.94],lift:[0.03,0.03,0.04],sat:0.85,bloom:0.45,vig:0.38,con:1.0},
 porte:{env:'nuit',hc:0x6a7ab0,hg:0x2a2018,hi:0.4,fill:0xffe6cc,fi:0.9,expo:1.0,tint:[1.04,1.0,0.96],lift:[0.02,0.025,0.05],sat:1.0,bloom:0.5,vig:0.35,con:1.04},
 porteTriste:{env:'nuit',hc:0x5a6aa0,hg:0x201810,hi:0.32,fill:0xffdcc0,fi:0.7,expo:0.95,tint:[1.0,0.98,0.98],lift:[0.02,0.025,0.05],sat:0.82,bloom:0.45,vig:0.42,con:1.04},
 studioJour:{env:'bureau',hc:0xf4f6fa,hg:0x8a8a88,hi:0.9,plaf:3.5,jour:1.6,fill:0xffffff,fi:0.5,expo:1.0,tint:[1.0,1.0,1.0],lift:[0.03,0.03,0.035],sat:1.05,bloom:0.25,vig:0.22,con:1.02},
 studioNuit:{env:'froid',hc:0x26324e,hg:0x0a0c12,hi:0.3,cong:3.2,fill:0x9ac8ff,fi:0.5,expo:0.95,tint:[0.92,1.0,1.1],lift:[0.0,0.02,0.05],sat:0.85,bloom:0.6,vig:0.45,con:1.06,brume:0.35},
 mental:{env:'froid',hc:0x5a6a8a,hg:0x1a1c22,hi:0.5,cong:6,fill:0xbfe3ff,fi:0.3,expo:1.1,tint:[0.92,1.0,1.12],lift:[0.05,0.06,0.09],sat:0.45,bloom:0.6,vig:0.5,con:0.95,brume:0.25},
 bureau:{env:'bureau',hc:0xe6f0ff,hg:0x6a6e76,hi:1.0,fill:0xe6f0ff,fi:0.5,expo:1.0,tint:[0.97,1.0,1.05],lift:[0.03,0.035,0.045],sat:0.9,bloom:0.35,vig:0.25,con:1.0},
 maison:{env:'chaud',hc:0xffdcb8,hg:0x5a3a28,hi:0.6,lamp:1,rempl:1.4,fill:0xffd2a0,fi:0.7,expo:1.0,tint:[1.05,1.0,0.92],lift:[0.04,0.03,0.02],sat:1.02,bloom:0.45,vig:0.32,con:1.02}};
function ambiance(nom,set){const a=AMB[nom];hemi.color.setHex(a.hc);hemi.groundColor.setHex(a.hg);hemi.intensity=a.hi;S.environment=ENV[a.env];
 Object.assign(POST,{expo:a.expo,tint:a.tint,lift:a.lift,sat:a.sat,bloom:a.bloom,vig:a.vig,con:a.con,thr:1.0});
 fill.color.setHex(a.fill);fill.intensity=a.fi;fill.distance=2.4;
 KC.lampe.userData.allumer(a.lamp||0,0.88);KC.jour.intensity=a.jour&&set==='cuis'?a.jour:0;KC.rempl.intensity=a.rempl||0;KC.vitre.material.map=a.jourVitre?T_JOURGRIS:T_NUIT;
 KS_.plaf.intensity=a.plaf||0;KS_.jour.intensity=set==='studio'?(a.jour||0):0;KS_.lum.intensity=a.cong||0;KS_.vitre.material.map=nom==='studioJour'?T_JOURGRIS:T_NUIT;
 KM.lampe.userData.allumer(set==='maison'?1:0,0.82);KM.rempl.intensity=set==='maison'?a.rempl||1:0;return a}
// ---------------- poses ----------------
function cacherTous(){for(const C of TOUS){C.g.visible=false;C.f.talk=0;C.side=1}for(const o of MOBILES)o.visible=false;if(FIL)FIL.visible=false}
function base(C,par,x,y,z,ry,sc){if(C.g.parent!==par)par.add(C.g);C.g.position.set(x,y,z);C.g.rotation.set(0,ry,0);C.g.scale.setScalar(sc);C.g.visible=true;C.buste.position.set(0,0,0);C.buste.rotation.set(0,0,0);C.buste.scale.set(1,1,1);C.tete.rotation.set(0,0,0);C.tete.rotation.order='YXZ';
 C.jambes.visible=false;C.jambesDebout.visible=false;C.jambesSol.visible=false;for(const a of[-1,1]){C.jd[a].hip.rotation.set(0,0,0);C.jd[a].genou.rotation.set(0,0,0)}if(C.lunettesG){C.lunettesG.position.set(0,0,0);C.lunettesG.rotation.set(0,0,0)}if(C.capTete)C.capTete.visible=false;if(C.sacados)C.sacados.visible=true;expr(C,'neutre')}
function debout(C,par,x,z,ry,sc=1.2,dy=0){base(C,par,x,0.79*sc+dy,z,ry,sc);C.jambesDebout.visible=true}
function assis(C,par,x,z,ry,sc=1.2,siege=0.49){base(C,par,x,siege+0.07*sc,z,ry,sc);C.jambes.visible=true}
function auSol(C,par,x,z,ry,sc=1.2){base(C,par,x,0.075*sc,z,ry,sc);C.jambesSol.visible=true}
function accroupi(C,h){// h = hauteur de hanche voulue (repere du personnage, avant echelle) ; plie les genoux
 const Lt=0.37,Ls=0.42;const a=Math.acos(cl(h/(Lt+Ls),0.2,1));for(const s of[-1,1]){C.jd[s].hip.rotation.x=-a;C.jd[s].genou.rotation.x=2*a}}
function marche(C,t,amp=0.45,f=1.9){for(const s of[-1,1]){const ph=Math.sin(t*f*PI*2+(s>0?0:PI));C.jd[s].hip.rotation.x=ph*amp;C.jd[s].genou.rotation.x=Math.max(0,-Math.cos(t*f*PI*2+(s>0?0:PI)))*amp*1.3}C.buste.position.y=Math.abs(Math.sin(t*f*PI*2))*0.02;C.buste.rotation.z=Math.sin(t*f*PI*2)*0.03}
function respire(C,t,ph=0,a=1){C.buste.scale.set(1,1+Math.sin(t*1.6+ph)*0.006*a,1);C.buste.rotation.x+=Math.sin(t*1.6+ph)*0.006*a}
function regarder(C,pW,k=0.7,yeux=true){C.g.updateMatrixWorld(true);const hc=C.HC.getWorldPosition(V3());const loc=C.buste.worldToLocal(pW.clone());const b=C.buste.worldToLocal(hc.clone());const d=loc.sub(b);
 const yaw=Math.atan2(d.x,d.z),pit=-Math.atan2(d.y,Math.hypot(d.x,d.z));C.tete.rotation.y=cl(yaw*k,-1.1,1.1);C.tete.rotation.x=cl(pit*k,-0.6,0.6);if(yeux){C.f.gx=cl((yaw-C.tete.rotation.y)*1.6,-1,1);C.f.gy=cl(-(pit-C.tete.rotation.x)*1.6,-1,1)}}
const W_=(set,x,y,z)=>SETS[set].localToWorld(V3(x,y,z));
const parle=(t,a,b,k=0.55)=>t>a&&t<b?k:0;
function cligner(C,t,ph){C.f.lid=Math.max(C.f.lid,cligne(t,ph))}
function regardCam(C,k=0.5){regarder(C,cam.position.clone(),k)}
// tenir un objet dans la main (s) : renvoie la position monde de la paume
function paume(C,s,dz=-0.03,dy=0.07){return C.bras[s].h.localToWorld(V3(0,dy,dz))}
// ---------------- cuisine : etats ----------------
KC.chaises[0].position.set(-0.42,0,-0.32);KC.chaises[0].rotation.y=0.5;
function cuisine(v,o={}){const chaud=v==='chaud'||v==='soir';KC.chaud.visible=!!o.boites;KC.nappe.visible=chaud;KC.deuil.visible=v==='deuil';KC.pile.visible=v==='final';
 KC.placardPlein.visible=chaud;KC.poussiere.visible=!chaud;KC.frigoPlein.visible=chaud;KC.bols.forEach(b=>b.visible=!chaud);
 KC.portePhotos.visible=chaud;KC.aimantsDeco.visible=true;const ph=o.photos===undefined?3:o.photos;KC.photo.badge.visible=ph>=1;KC.photo.mariage.visible=ph>=2;KC.photo.bebe.visible=ph>=3;
 KC.chaises.forEach((c,i)=>c.visible=v==='deuil'?i>=2:v==='final'?i===1:true);if(v==='final'){KC.chaises[1].position.set(0.25,0,1.3);KC.chaises[1].rotation.y=PI+0.35}else{KC.chaises[1].position.set(0.1,0,1.17);KC.chaises[1].rotation.y=PI}
 KC.tel.visible=chaud;KC.assietteSeule.visible=!!o.assiette;KC.portes.forEach((p,i)=>p.rotation.y=(o.placard&&i===2)?-o.placard*1.75:0);KC.frigoPorte.rotation.y=-(o.frigo||0)*1.9;KC.frigoLum.intensity=(o.frigo||0)>0.05?1.1*o.frigo:0;
 KC.lampe.userData.piv.rotation.set(o.balance||0,0,(o.balance||0)*0.6);KC.marmite.visible=KC.casserole.visible=chaud;KC.horloge.userData.heure(v==='soir'?20.75:v==='chaud'?19.4:15.2);
 for(const vp of KC.vap)vp.L.forEach(p=>p.s.visible=!!o.vapeur)}
function porteEtat(variante){const m60=variante==='60';KP.porteMat.color.setHex(m60?0xd8a878:0xb07650);KP.pap.map=m60?T_PAPIER60:T_PAPIER;KP.pap.needsUpdate=true;KP.fac.color.setHex(m60?0xe8e0d4:0xf0e2cc);KP.voit.visible=true}
// sac pose sur une table (repere-cle : vue de dessus identique)
const SAC_POS={cuis:[-0.27,0.765,0.6],maison:[-0.32,0.765,0.55]};
function vueSac(set,liste,lt,affaisse=0){const p=SAC_POS[set];mettre(SAC,SETS[set],p[0],p[1],p[2],0,0.04,0);remplirSac(liste,affaisse)}
function camSac(set){const p=SAC_POS[set];return {cam:[[p[0]+0.001,p[1]+1.02,p[2]],[p[0]+0.001,p[1]+0.93,p[2]]],look:[[p[0],p[1]+0.05,p[2]],[p[0],p[1]+0.05,p[2]]],up:[1,0,0],fov:[40,40],ap:4}}
// ---------------- la liste des plans ----------------
const SH=[];const sh=(t0,nom,o)=>SH.push(Object.assign({t0,nom},o));
// Malika a la table (cote fond), face a +z
const MPOS=[0.22,-0.1];
function malikaTable(C,t,lt,sc=1.12,penche=0.22){debout(C,CUIS,MPOS[0],MPOS[1],0,sc);C.buste.rotation.x=penche;respire(C,t,0.3);cligner(C,t,0.4)}
// ===== TEMPS 1 =====
sh(0.00,'S01 L1 mains agees ferment le couvercle bleu',{set:'cuis',amb:'chaud',cam:[[0.2,1.2,0.92],[0.19,1.17,0.86]],look:[[0.12,0.82,0.33],[0.12,0.82,0.33]],fov:[36,34],ap:12,
 a:(t,lt)=>{cuisine('chaud',{boites:1,vapeur:1,photos:0});const b=mettre(INS.bleu,CUIS,0.12,0.765,0.33,0,0.08,0);const k=eio(seg(lt,0.25,1.45));b.userData.ouvrir(1.05*(1-k));b.userData.niveau(0.8);
  const clic=seg(lt,1.45,1.6)-seg(lt,1.65,1.9);const yb=0.765+BH+0.012;
  for(const s of[-1,1]){const h=s>0?MAINS.mG:MAINS.mD;// mains sur les bords du couvercle
   const pivW=V3(0.12+s*0.1,yb+0.01+Math.sin((1-k)*1.05)*0.07-clic*0.008,0.33-0.02-Math.cos((1-k)*1.05)*0.0);poser(h,CUIS,pivW.clone().add(V3(s*0.07,0.05,-0.03)),V3(-s*0.8,-0.6,0.1),V3(-s*0.2,-1,0.1));plier(h.userData.h,0.35+clic*0.2,0.5)}
  KC.boitesTable.forEach(x=>x.visible=x.position.z<0.5)}});
sh(2.86,'S02 L2 dezoom : la table couverte de boites',{set:'cuis',amb:'chaud',cam:[[0.18,1.32,0.95],[0.55,1.72,2.75]],look:[[0.12,0.79,0.33],[0.1,1.05,0.2]],fov:[32,48],foc:'auto',ap:5,
 a:(t,lt)=>{cuisine('chaud',{boites:1,vapeur:1,photos:0});const b=mettre(INS.bleu,CUIS,0.12,0.765,0.33,0,0.08,0);b.userData.ouvrir(0);
  malikaTable(MALIKA62,t,lt,1.12,0.3);expr(MALIKA62,'tendre',0.8);regarder(MALIKA62,W_('cuis',0.3,0.8,0.6),0.6);
  brasMonde(MALIKA62,-1,W_('cuis',0.0,0.86,0.25),V3(0.2,-0.3,1),V3(0,-1,0),null,0.6,0.3);brasMonde(MALIKA62,1,W_('cuis',0.45,0.84+Math.sin(t*3)*0.01,0.3),V3(-0.2,-0.3,1),V3(0,-1,0),null,0.9,0.6);
  mettre(CUILL,MALIKA62.bras[1].h,0,0.06,-0.02,0.4,0,0)}});
sh(4.36,'S03a L3 Yanis 18 ans attend au chambranle',{set:'cuis',amb:'chaud',cam:[[1.2,1.48,0.35],[1.22,1.47,0.42]],look:[[2.3,1.42,1.15],[2.3,1.42,1.15]],fov:[40,38],foc:'auto',ap:9,
 a:(t,lt)=>{cuisine('chaud',{boites:1,vapeur:1,photos:0});const Y=YANIS18;debout(Y,CUIS,2.28,1.38,-PI/2-0.35,1.22);Y.buste.rotation.z=0.06;respire(Y,t,1);
  expr(Y,'doux',1,{smile:0.45});regarder(Y,W_('cuis',0.2,1.4,0.0),0.5);cligner(Y,t,0.2);brasLocal(Y,1,0.05,0.1,0.25,0.5,0.6,0.5,0,0,-1,null,0.9,0.5);brasLocal(Y,-1,-0.22,-0.15,0.05,0,-1,0.1,1,0,0,null,0.5,0.3)}});
sh(5.56,'S03b L3 elle remplit le sac (mise au point -> le fils)',{set:'cuis',amb:'chaud',cam:[[-1.05,1.55,2.35],[-0.95,1.52,2.25]],look:[[0.35,1.05,0.4],[0.6,1.1,0.55]],fov:[44,43],ap:7,focF:(lt)=>lerp(2.8,3.6,eio(seg(lt,1.4,2.2))),
 a:(t,lt)=>{cuisine('chaud',{boites:1,vapeur:1,photos:0});const M=MALIKA62;malikaTable(M,t,lt,1.12,0.3);expr(M,'concentre',0.6,{smile:0.3});
  mettre(SAC,CUIS,0.35,0.765,0.38,0,0.15,0);remplirSac(['rouge','vert','jaune'].slice(0,1+Math.floor(seg(lt,0.2,2.0)*2.99)));
  const k=(lt*0.8)%1;const bm=mettre(INS.bleu,CUIS,0,0,0);const pm=W_('cuis',lerp(0.05,0.3,eio(seg(k,0,0.6))),0.95-0.08*seg(k,0.5,0.9),lerp(0.3,0.36,k));bm.position.copy(CUIS.worldToLocal(pm.clone()));bm.userData.ouvrir(0);
  brasMonde(M,-1,pm.clone().add(V3(-0.07,0.05,0)),V3(0.3,-0.2,1),V3(1,0,0),null,0.6,0.5);brasMonde(M,1,pm.clone().add(V3(0.08,0.05,0)),V3(-0.3,-0.2,1),V3(-1,0,0),null,0.6,0.5);regarder(M,pm,0.6);
  const Y=YANIS18;debout(Y,CUIS,2.28,1.38,-PI/2-0.35,1.22);respire(Y,t,1);expr(Y,'doux',1,{smile:0.4});regarder(Y,MALIKA62.HC.getWorldPosition(V3()),0.5);brasLocal(Y,1,0.05,0.1,0.25,0.5,0.6,0.5,0,0,-1,null,0.9,0.5);brasLocal(Y,-1,-0.22,-0.15,0.05,0,-1,0.1,1,0,0,null,0.5,0.3)}});
function insertRemplir(nom,coul,outil){return {set:'cuis',amb:'chaud',cam:[[0.3,1.22,0.9],[0.28,1.19,0.85]],look:[[0.13,0.82,0.34],[0.13,0.82,0.34]],fov:[38,36],ap:13,
 a:(t,lt,u)=>{cuisine('chaud',{boites:1,vapeur:1,photos:0});KC.boitesTable.forEach(x=>x.visible=x.position.z<0.5);const b=mettre(INS[coul],CUIS,0.13,0.765,0.33,0,-0.1,0);b.userData.ouvrir(1);
  const v=seg(u,0.25,0.8);b.userData.niveau(0.1+0.7*v);const o=outil==='louche'?LOUCHE:CUILL;const h=MAINS.mD;
  const pos=W_('cuis',0.2+0.05*(1-seg(u,0,0.3)),0.93+0.12*(1-seg(u,0,0.3))-0.05*seg(u,0.85,1),0.36);const tilt=outil==='louche'?1.6*seg(u,0.25,0.7):0.9*Math.sin(seg(u,0.2,0.9)*PI*2);
  poser(h,CUIS,CUIS.worldToLocal(pos.clone().add(V3(0.2,0.12,0.04))),V3(-0.6,0.2,0.4),V3(0,-1,0.2));plier(h.userData.h,1.3,1.0);
  mettre(o,CUIS,0,0,0);o.position.copy(CUIS.worldToLocal(pos.clone()));o.rotation.set(tilt*0.2,-0.1,-tilt*0.6);if(o===LOUCHE){LOUCHE.userData.nour.visible=u<0.55;LOUCHE.userData.nour.material=MAT_NOUR[nom]}}}}
sh(8.04,'S04a L4 couscous',insertRemplir('couscous','rouge','cuill'));
sh(8.86,'S04b L4 gratin',Object.assign(insertRemplir('gratin','vert','cuill'),{cam:[[-0.06,1.22,0.88],[-0.04,1.19,0.83]]}));
sh(9.54,'S04c L4 soupe aux lentilles',Object.assign(insertRemplir('soupe','jaune','louche'),{cam:[[0.14,1.3,0.86],[0.14,1.26,0.8]]}));
sh(10.48,'S05 L5 REPERE sac vue de dessus : 4 boites',Object.assign(camSac('cuis'),{set:'cuis',amb:'chaud',a:(t,lt)=>{cuisine('chaud',{boites:0,photos:0});vueSac('cuis',['rouge','vert','jaune','bleu'],lt)}}));
// plan-porte : cadrage verrouille
const CAM_PORTE={cam:[[0.26,1.46,1.35],[0.26,1.46,1.35]],look:[[-0.06,1.22,-1.8],[-0.06,1.22,-1.8]],fov:[46,46],foc:2.6,ap:3.5};
function scenePorte(t,lt,mere,fils,o={}){porteEtat(o.v);KP.porte.rotation.y=o.porte===undefined?1.75:o.porte;KP.silMat.opacity=0;
 if(mere){debout(mere,PORTE,0.12,-0.78,-2.05,mere===MALIKA75?1.06:mere===YANIS60?1.22:1.12);respire(mere,t,0.3);cligner(mere,t,0.4);regarder(mere,fils?fils.HC.getWorldPosition(V3()):W_('porte',0,1.5,-3),0.6);expr(mere,o.expM||'tendre',1);brasBas(mere,1)}
 if(fils){debout(fils,PORTE,-0.28,-1.98,0.3,fils===NOAH?1.25:fils===YANIS18?1.22:1.25);respire(fils,t,1.3);cligner(fils,t,0.9);if(mere)regarder(fils,mere.HC.getWorldPosition(V3()),0.55);expr(fils,o.expF||'doux',1);brasBas(fils,-1);brasBas(fils,1)}}
function tendreSac(mere,fils,k,liste){// la mere tend le sac (main gauche) ; k=0 tenu pres d'elle -> 1 donne
 const p=lerpV(W_('porte',0.05,0.92,-1.0),W_('porte',-0.06,0.9,-1.48),k);brasMonde(mere,-1,p.clone().add(V3(0,0.09,0)),V3(-0.2,0.2,-1),V3(1,0,0),null,1.2,1.0);
 mettre(SAC,PORTE,0,0,0);SAC.position.copy(PORTE.worldToLocal(p.clone().add(V3(0,-SH_+0.02,0))));SAC.rotation.set(0,PI/2,0);SAC.scale.setScalar(0.85);remplirSac(liste,0)}
const lerpV=(a,b,k)=>a.clone().lerp(b,k);
sh(11.48,'S06 L6 PLAN-PORTE : elle tend le sac',Object.assign({},CAM_PORTE,{set:'porte',amb:'porte',a:(t,lt)=>{scenePorte(t,lt,MALIKA62,YANIS18,{expM:'tendre',expF:'doux'});const k=eio(seg(lt,0.2,1.6));tendreSac(MALIKA62,YANIS18,k,['rouge','vert','jaune','bleu']);
 if(k>0.6)brasMonde(YANIS18,-1,SAC.getWorldPosition(V3()).add(V3(0.05,SH_+0.05,0)),V3(0.3,0.3,1),V3(-1,0,0),null,1.2,0.9)}}));
sh(13.88,'S07a L7 « Et tu me rends mes boites, hein ! » index leve',{set:'porte',amb:'porte',camF:()=>{const C=MALIKA62;return{p:W_('porte',-0.34,1.5,-1.5),l:C.tete.localToWorld(V3(0.05,0.0,0))}},fov:[36,34],ap:9,
 a:(t,lt)=>{scenePorte(t,lt,MALIKA62,YANIS18,{});const M=MALIKA62;expr(M,'index',seg(lt,0.05,0.3),{talk:parle(t,13.88,14.9),smile:0.45});M.tete.rotation.z=Math.sin(t*5)*0.05;
  brasLocal(M,1,0.12,0.42,0.22,0,1,0.1,0,0,-1,V3(1,-0.6,0),0.4,0.3);index(M.bras[1].h,1.6);M.bras[1].poignet.rotation.z+=Math.sin(t*9)*0.12;regarder(M,YANIS18.HC.getWorldPosition(V3()),0.5)}});
sh(14.86,'S07b L7 il leve les yeux au ciel en riant',{set:'porte',amb:'porte',camF:()=>{const C=YANIS18;return{p:W_('porte',-0.02,1.6,-1.0),l:C.tete.localToWorld(V3(0,0.0,0))}},fov:[34,33],ap:9,
 a:(t,lt)=>{scenePorte(t,lt,MALIKA62,YANIS18,{});const Y=YANIS18;const k=seg(lt,0.05,0.3)-seg(lt,0.5,0.62)*0.6;melange(Y,'doux','rire',seg(lt,0.3,0.6));Y.f.gy=0.95*Math.max(0,k);Y.f.lid=0.3-0.15*k;Y.f.brow=0.45*k+0.2;Y.tete.rotation.x-=0.12*k;Y.tete.rotation.z=0.06*seg(lt,0.3,0.6)}});
sh(15.50,'S08 L8 il s eloigne de dos, le sac balance',{set:'porte',amb:'porte',cam:[[0.08,1.5,-1.15],[0.06,1.48,-1.25]],look:[[-0.1,1.0,-6],[-0.1,1.0,-6]],fov:[44,44],foc:'fils',ap:4,
 a:(t,lt)=>{porteEtat();KP.porte.rotation.y=1.75;KP.silMat.opacity=0;const Y=YANIS18;const z=-2.05-lt*1.25;const dy=z<-2.22?-0.13:0;debout(Y,PORTE,-0.05+Math.sin(lt*6)*0.01,z,PI,1.22,dy);marche(Y,lt,0.4,1.7);
  brasLocal(Y,1,0.22,-0.2,0.05+Math.sin(lt*PI*2*1.7)*0.06,0,-1,0.1,-1,0,0,V3(1,0,-0.3),0.4,0.3);brasLocal(Y,-1,-0.24,-0.12,0.03,0,-1,0.1,1,0,0,V3(-1,0,-0.3),1.2,1.0);
  const p=paume(Y,-1,-0.01,0.08);mettre(SAC,PORTE,0,0,0);SAC.position.copy(PORTE.worldToLocal(p.add(V3(0,-SH_,0))));SAC.rotation.set(Math.sin(lt*PI*2*1.7)*0.18,0.1,Math.sin(lt*PI*1.7)*0.08);SAC.scale.setScalar(0.85);remplirSac(['rouge','vert','jaune','bleu'])}});
// studio : avalanche
function studioBase(t,lt,ouv,nuit){KS_.porte.rotation.y=ouv*1.9;KS_.couvOr.visible=false;for(const a of KS_.aval){a.b.visible=false}KS_.brume.op=(AMB[nuit?'studioNuit':'studioJour'].brume||0)*ouv;KS_.brume.maj(t)}
function avalanche(t0,t){for(const a of KS_.aval){const k=seg(t,t0+a.dl,t0+a.dl+0.5);a.b.visible=true;a.b.userData.ouvrir(0);if(k<=0){a.b.position.copy(a.dep);a.b.rotation.set(0,PI/2,0);continue}
  const e=k;const p=a.dep.clone().lerp(a.arr,e);p.y=lerp(a.dep.y,0,e*e)+Math.sin(e*PI)*0.15;const rb=seg(t,t0+a.dl+0.5,t0+a.dl+0.75);p.y+=Math.sin(rb*PI)*0.04;a.b.position.copy(p);a.b.rotation.set((1-e)*a.ry*2+Math.sin(rb*PI)*0.15,PI/2+a.ry*e,(1-e)*a.ry*1.5)}}
sh(17.00,'S09a L9 il ouvre le congelateur : avalanche',{set:'studio',amb:'studioJour',cam:[[1.5,1.35,1.45],[1.45,1.25,1.35]],look:[[0.6,0.8,-0.6],[0.65,0.55,-0.45]],fov:[52,52],foc:'auto',ap:3,
 a:(t,lt)=>{const ouv=eio(seg(lt,0.2,0.65));studioBase(t,lt,ouv,0);avalanche(17.5,t);const Y=YANIS18;Y.sacados.visible=false;const rec=eio(seg(lt,0.55,0.95));debout(Y,STUDIO,0.4,-0.18+0.18*rec,PI-0.45,1.22);
  expr(Y,'surpris',rec,{});regarder(Y,W_('studio',0.85,0.1,0.0),0.7*rec+0.2);Y.buste.rotation.x=-0.12*rec;
  if(lt<0.7){brasMonde(Y,1,W_('studio',0.66+0.25*ouv*0,1.0,-0.8+0.3*ouv),V3(0,1,0),V3(1,0,0.3),null,1.2,0.8)}else{brasLocal(Y,1,0.25,0.35*rec,0.2,0.3,1,0.2,0,0,-1,null,0.3,0.2);brasLocal(Y,-1,-0.25,0.3*rec,0.2,-0.3,1,0.2,0,0,-1,null,0.3,0.2)}if(lt<0.7)brasBas(Y,-1)}});
sh(19.46,'S09b L9 bleues, vertes, rouges… au sol',{set:'studio',amb:'studioJour',cam:[[1.45,0.42,0.9],[0.4,0.42,0.9]],look:[[1.3,0.02,-0.1],[0.45,0.02,-0.1]],fov:[46,46],foc:'auto',ap:7,
 a:(t,lt)=>{studioBase(t,lt,1,0);avalanche(17.5,t);const Y=YANIS18;Y.sacados.visible=false;debout(Y,STUDIO,0.28,-0.02,PI+0.55,1.22);expr(Y,'surpris',0.5,{smile:0.3});brasBas(Y,1);brasBas(Y,-1)}});
sh(21.40,'S09c L9 « une qui fermait plus » : le couvercle orange fendu roule',{set:'studio',amb:'studioJour',cam:[[0.15,0.3,1.25],[0.35,0.26,1.15]],look:[[0.7,0.05,0.45],[1.05,0.02,0.6]],fov:[40,40],foc:'auto',ap:10,
 a:(t,lt)=>{studioBase(t,lt,1,0);avalanche(17.5,t);const Y=YANIS18;Y.sacados.visible=false;debout(Y,STUDIO,0.28,-0.02,PI+0.55,1.22);brasBas(Y,1);brasBas(Y,-1);
  const c=KS_.couvOr;c.visible=true;const k=seg(lt,0,1.0),f=seg(lt,1.0,1.6);const x=lerp(0.45,1.05,eio(k)),R_=(BD+0.008)/2;
  if(f<=0){c.position.set(x,R_,0.55);c.rotation.set(0,0.2,0);c.rotateX(PI/2);c.rotateY(-x/R_)}else{const w=Math.sin(f*PI*5)*(1-f)*0.25;c.position.set(1.05,R_*(1-f)+0.012*f,0.55);c.rotation.set(PI/2*(1-eio(f))+w,0.2,w*0.6);c.rotateY(-1.05/R_*(1-f))}}});
// ===== TEMPS 2 =====
sh(23.20,'S10 L10 trois aimants : badge, mariage, bebe',{set:'cuis',amb:'chaud',cam:[[-0.85,1.22,-0.8],[-0.9,1.21,-0.82]],look:[[-1.73,1.12,-0.95],[-1.73,1.12,-0.95]],fov:[44,42],ap:9,foc:'auto',
 a:(t,lt)=>{const n=t<24.48?0:t<25.38?1:t<26.3?2:3;cuisine('chaud',{photos:n});const ts=[24.48,25.38,26.3],cles=['badge','mariage','bebe'];
  for(let i=0;i<3;i++){const ph=KC.photo[cles[i]];const k=seg(t,ts[i]-0.35,ts[i]);if(t>ts[i]-0.35&&t<ts[i]+0.5){ph.visible=true;const base_=ph.userData.base||(ph.userData.base=ph.position.clone());ph.position.copy(base_).add(V3(0.03*(1-k),0.02*(1-k),0.12*(1-eio(k))));
    const pw=ph.getWorldPosition(V3());const r=seg(t,ts[i]+0.08,ts[i]+0.5);poser(MAINS.mD,CUIS,CUIS.worldToLocal(pw.add(V3(0.06+0.2*r,-0.01,0.06+0.25*r))),V3(-0.35,0.35,-0.85),V3(-1,0,0.1).normalize());plier(MAINS.mD.userData.h,0.25,0.4)}else if(ph.userData.base)ph.position.copy(ph.userData.base)}}});
sh(27.42,'S11a L11 calendrier : un dimanche sur deux',{set:'cuis',amb:'chaud',cam:[[-1.6,1.55,0.3],[-1.66,1.54,0.3]],look:[[-2.4,1.5,0.3],[-2.4,1.5,0.3]],fov:[40,38],ap:6,foc:'auto',
 a:(t,lt)=>{cuisine('chaud',{});dessinerCalendrier('MARS',[0,2,4],false,1)}});
sh(28.88,'S11b L11 puis un par mois : « Yanis ? » au crayon',{set:'cuis',amb:'soir',cam:[[-1.62,1.52,0.33],[-1.75,1.48,0.31]],look:[[-2.4,1.44,0.3],[-2.4,1.42,0.3]],fov:[38,34],ap:6,foc:'auto',flashDebut:0.12,
 a:(t,lt)=>{cuisine('soir',{});dessinerCalendrier('NOVEMBRE',[3],lt>0.5,1)}});
sh(30.24,'S12 L12 seule a table le soir, une assiette, l horloge',{set:'cuis',amb:'soir',cam:[[0.95,1.42,1.75],[0.88,1.4,1.65]],look:[[0.0,1.08,-0.1],[0.0,1.08,-0.1]],fov:[44,43],foc:'auto',ap:6,
 a:(t,lt)=>{cuisine('soir',{assiette:1});const M=MALIKA62;assis(M,CUIS,0.1,-0.25,0,1.12);KC.chaises[0].visible=false;expr(M,'seule',1);respire(M,t,0.4);cligner(M,t,0.2);
  const tel=KC.tel;tel.position.set(-0.3,0.765,0.18);tel.rotation.y=0.6;const comb=tel.userData.comb;const ear=M.tete.localToWorld(V3(0.14,0.1,0.02));brasMonde(M,1,ear.clone().add(V3(0.02,-0.13,0.05)),V3(-0.1,1,0.2),V3(-1,0,0),V3(1,-1,0),1.3,1.2);
  comb.position.copy(tel.worldToLocal(ear.clone().add(V3(0.0,-0.02,0.04))));comb.rotation.set(0,0,0);comb.lookAt(ear.clone().add(V3(0,-1,0.4)));
  regarder(M,W_('cuis',1.45,1.5,-2),0.5);brasMonde(M,-1,W_('cuis',0.0,0.8,0.15),V3(0.2,0,1),V3(0,-1,0),null,0.5,0.3);
  FIL&&(FIL.visible=true);if(!FIL||lt<0.05||!FIL.userData.ok){filTel(CUIS,[tel.localToWorld(V3(-0.1,0.05,0)),W_('cuis',-0.15,0.7,0.0),CUIS.localToWorld(V3()).add(comb.getWorldPosition(V3())).sub(CUIS.localToWorld(V3()))].map(p=>CUIS.worldToLocal(p)));FIL.userData.ok=1}}});
sh(32.96,'S13 L13 elle enroule le fil, regard vers la fenetre noire',{set:'cuis',amb:'soir',camF:()=>{const C=MALIKA62;return{p:C.tete.localToWorld(V3(-0.42,-0.12,0.72)),l:C.tete.localToWorld(V3(0.02,-0.05,0))}},fov:[36,34],ap:10,
 a:(t,lt)=>{cuisine('soir',{assiette:1});const M=MALIKA62;assis(M,CUIS,0.1,-0.25,0,1.12);KC.chaises[0].visible=false;expr(M,'seule',1,{talk:parle(t,34.12,35.5,0.4),smile:0.2*seg(t,34.1,34.5)});respire(M,t,0.4);cligner(M,t,0.2);
  const tel=KC.tel;tel.position.set(-0.3,0.765,0.18);tel.rotation.y=0.6;const comb=tel.userData.comb;const ear=M.tete.localToWorld(V3(0.14,0.1,0.02));brasMonde(M,1,ear.clone().add(V3(0.02,-0.13,0.05)),V3(-0.1,1,0.2),V3(-1,0,0),V3(1,-1,0),1.3,1.2);
  comb.position.copy(tel.worldToLocal(ear.clone().add(V3(0.0,-0.02,0.04))));comb.lookAt(ear.clone().add(V3(0,-1,0.4)));regarder(M,W_('cuis',1.45,1.5,-2),0.55);
  // l'autre main tourne le fil autour de l'index
  const hp=M.buste.localToWorld(V3(-0.02,0.2,0.28+0.015*Math.sin(t*3)));brasMonde(M,-1,hp,V3(0.6,0.6,0.3),V3(0,0,-1),null,0.5,0.3);index(M.bras[-1].h,1.2);
  const tip=M.bras[-1].h.localToWorld(V3(0,0.11,0));const pts=[tel.localToWorld(V3(-0.1,0.05,0)),W_('cuis',-0.12,0.7,0.0),tip.clone().add(V3(0.015*Math.cos(t*6),-0.01,0.015*Math.sin(t*6))),tip.clone().add(V3(0,0.02,0)),comb.getWorldPosition(V3()).add(V3(0,-0.08,0))];
  filTel(CUIS,pts.map(p=>CUIS.worldToLocal(p)));FIL.visible=true}});
sh(35.74,'S14 L14 au bureau, telephone coince contre l epaule',{set:'bureau',amb:'bureau',cam:[[0.42,1.42,-0.25],[0.38,1.41,-0.22]],look:[[0.0,1.3,0.55],[0.0,1.3,0.55]],fov:[40,39],foc:'auto',ap:9,
 a:(t,lt)=>{const Y=YANIS30B;assis(Y,BUREAU,0,0.55,PI,1.25);Y.buste.rotation.x=0.12;Y.tete.rotation.z=0.2;const rit=seg(t,36.7,37.0)-seg(t,37.9,38.4)*0.6;expr(Y,'concentre',1-rit);if(rit>0)melange(Y,'concentre','rire',rit*0.8,{talk:parle(t,37.38,39.0,0.35)});
  regarder(Y,W_('bureau',0,1.07,-0.22),0.4);Y.tete.rotation.z=0.2;cligner(Y,t,0.6);const ear=Y.tete.localToWorld(V3(-0.17,0.1,0.02));mettre(MOBILE,BUREAU,0,0,0);MOBILE.position.copy(BUREAU.worldToLocal(ear.clone()));MOBILE.lookAt(ear.clone().add(Y.tete.localToWorld(V3(-1,0,0)).sub(Y.tete.getWorldPosition(V3()))));MOBILE.rotateY(PI/2);MOBILE.rotateX(-0.3);
  for(const s of[-1,1]){const p=W_('bureau',s*0.1+Math.sin(t*14+s)*0.012,0.8+Math.max(0,Math.sin(t*17+s*2))*0.02,0.12);brasMonde(Y,s,p.add(V3(0,0.02,0.06)),V3(0,-0.2,-1),V3(0,-1,0),null,0.4,0.2)}}});
sh(39.24,'S15a L15 REPERE sac : trois boites',Object.assign(camSac('cuis'),{set:'cuis',amb:'chaud',a:(t,lt)=>{cuisine('chaud',{boites:0});vueSac('cuis',t<41.08?['rouge','vert','jaune','bleu']:['vert','jaune','bleu'],lt,0.3)}}));
sh(41.94,'S15b L15 REPERE sac : puis deux',Object.assign(camSac('cuis'),{set:'cuis',amb:'chaud',a:(t,lt)=>{cuisine('chaud',{boites:0});vueSac('cuis',['jaune','bleu'],lt,0.55)}}));
sh(42.74,'S16 L16 Malika 70 ans ferme une boite, lunettes au bout du nez',{set:'cuis',amb:'chaud',camF:()=>{const C=MALIKA75;return{p:C.buste.localToWorld(V3(0.25,0.55,0.75)),l:C.buste.localToWorld(V3(0,0.33,0.25))}},fov:[40,39],ap:7,
 a:(t,lt)=>{cuisine('chaud',{});const M=MALIKA75;malikaTable(M,t,lt,1.06,0.38);expr(M,'concentre',0.8,{lid:0.45,smile:0.1});M.lunettesG.position.set(0,-0.14,0.06);M.lunettesG.rotation.x=0.12;
  const b=mettre(INS.vert,CUIS,0.24,0.765,0.22,0,-0.05,0);b.userData.niveau(0.6);const k=eio(seg(lt,0.3,2.4));b.userData.ouvrir(1.05*(1-k));regarder(M,W_('cuis',0.24,0.8,0.22),0.7);M.tete.rotation.x=Math.max(M.tete.rotation.x,0.35);
  const top=b.userData.cv.getWorldPosition(V3());for(const s of[-1,1])brasMonde(M,s,top.clone().add(V3(s*0.09,0.06,-0.01)),V3(-s*0.4,-0.4,0.6),V3(-s*0.3,-1,0),null,0.5,0.4);M.bras[1].poignet.rotation.z+=Math.sin(t*23)*0.02}});
sh(45.50,'S17a L17 PLAN-PORTE : le dernier dimanche, cles en main, telephone',Object.assign({},CAM_PORTE,{set:'porte',amb:'porte',a:(t,lt)=>{scenePorte(t,lt,MALIKA75,YANIS30,{expM:'fatigue',expF:'presse'});const Y=YANIS30;
 brasLocal(Y,1,0.06,0.22,0.3,0,0.4,1,0,1,-0.3,null,0.8,0.6);mettre(MOBILE,PORTE,0,0,0);const p=paume(Y,1,-0.02,0.07);MOBILE.position.copy(PORTE.worldToLocal(p));MOBILE.rotation.set(-1.0,0.1,0);regarder(Y,p,0.6);
 brasLocal(Y,-1,-0.2,-0.1,0.15,0,-1,0.3,1,0,0,null,1.2,0.9);mettre(CLES,PORTE,0,0,0);CLES.position.copy(PORTE.worldToLocal(paume(Y,-1,-0.01,0.06)));CLES.rotation.set(0.2,0,Math.sin(t*4)*0.3)}}));
sh(47.82,'S17b L17 « J etais presse » : son visage, le telephone',{set:'porte',amb:'porte',camF:()=>{const C=YANIS30;return{p:W_('porte',-0.08,1.72,-0.85),l:C.tete.localToWorld(V3(0,0.1,0))}},fov:[36,35],ap:9,
 a:(t,lt)=>{scenePorte(t,lt,MALIKA75,YANIS30,{expM:'fatigue',expF:'presse'});const Y=YANIS30;brasLocal(Y,1,0.06,0.22,0.3,0,0.4,1,0,1,-0.3,null,0.8,0.6);mettre(MOBILE,PORTE,0,0,0);const p=paume(Y,1,-0.02,0.07);MOBILE.position.copy(PORTE.worldToLocal(p));MOBILE.rotation.set(-1.0,0.1,0);regarder(Y,p,0.6);Y.f.lid=0.35;
  MOBILE.userData.lum=1}});
sh(48.76,'S18 L18 REPERE sac : une seule boite, couvercle bleu',Object.assign(camSac('cuis'),{set:'cuis',amb:'soir',a:(t,lt)=>{cuisine('chaud',{boites:0});vueSac('cuis',['bleu'],lt,0.85)}}));
sh(52.02,'S19 L19 sa main tremble ; il prend le sac sans la toucher',{set:'porte',amb:'porte',cam:[[0.3,0.98,-0.75],[0.28,0.97,-0.8]],look:[[-0.1,0.88,-1.55],[-0.1,0.88,-1.55]],fov:[40,38],foc:'auto',ap:12,
 a:(t,lt)=>{porteEtat();KP.porte.rotation.y=1.75;KP.silMat.opacity=0;const tr=Math.sin(t*31)*0.006+Math.sin(t*19)*0.004;const hp=V3(-0.02+tr,0.98+tr*0.5,-1.45);
  poser(MAINS.m75G,PORTE,hp,V3(-0.15,0.2,-1),V3(1,0.3,0));plier(MAINS.m75G.userData.h,1.4,1.0);
  const prend=eio(seg(lt,1.1,1.9)),part=seg(lt,2.0,2.4);const yp=lerpV(V3(-0.35,1.05,-1.65),V3(-0.13,1.0,-1.5),prend).add(V3(0,-0.25*part,-0.2*part));poser(MAINS.yD,PORTE,yp,V3(0.6,0.3,0.4),V3(-1,-0.2,0));plier(MAINS.yD.userData.h,0.4+1.0*prend,0.8);
  mettre(SAC,PORTE,hp.x-0.03,hp.y-SH_-0.08-0.25*part,hp.z-0.02-0.2*part,0,PI/2,Math.sin(t*31)*0.01);SAC.scale.setScalar(0.85);remplirSac(['bleu'],0.8)}});
sh(54.42,'S20 L20 « Et tu me rends mes boites. » sourire fatigue',{set:'porte',amb:'porteTriste',camF:()=>{const C=MALIKA75;return{p:C.tete.localToWorld(V3(-0.28,0.02,0.82)),l:C.tete.localToWorld(V3(-0.04,0.02,0))}},fov:[32,30],ap:11,
 a:(t,lt)=>{scenePorte(t,lt,MALIKA75,YANIS30,{expM:'fatigue'});const M=MALIKA75;expr(M,'fatigue',1,{talk:parle(t,54.45,55.85,0.35)});M.tete.rotation.x+=0.05;cligner(M,t,0.4)}});
sh(55.92,'S21a L21 je n ai meme pas repondu : la porte se ferme',Object.assign({},CAM_PORTE,{set:'porte',amb:'porteTriste',a:(t,lt)=>{const k=eio(seg(lt,0.15,1.05));scenePorte(t,lt,MALIKA75,YANIS30,{expM:'fatigue',porte:1.75*(1-k)});const Y=YANIS30;Y.g.rotation.y=0.12+PI*seg(lt,0.0,0.6);brasBas(Y,1);
  KC.chaises.forEach(()=>0)}}));
sh(57.10,'S21b SILENCE 1 : porte fermee, son ombre derriere la vitre',{set:'porte',amb:'porteTriste',cam:[[0.35,1.25,-6.4],[0.35,1.25,-6.2]],look:[[0.0,1.45,-1.4],[0.0,1.45,-1.4]],fov:[38,36],foc:'auto',ap:2.5,
 a:(t,lt)=>{porteEtat();KP.porte.rotation.y=0;KP.silMat.map=KP.silSans;KP.silMat.opacity=0.9;KP.vitreMat.emissiveIntensity=1.4;KP.phares.forEach(p=>p.material.color.setHex(0x332211))}});
// ===== TEMPS 3 =====
sh(59.40,'S22 L22 meme cuisine, jour gris : chaises retournees, cartons',{set:'cuis',amb:'deuil',cam:[[-0.35,1.62,2.8],[-0.3,1.6,2.72]],look:[[0.25,0.95,-0.4],[0.25,0.95,-0.4]],fov:[50,49],foc:'auto',ap:3,
 a:(t,lt)=>{cuisine('deuil',{})}});
sh(61.04,'S23 L23 il ouvre un placard haut, manteau sur le dos',{set:'cuis',amb:'deuil',cam:[[0.62,1.45,0.22],[0.55,1.46,0.15]],look:[[-0.5,1.6,-1.2],[-0.5,1.63,-1.2]],fov:[50,48],foc:'auto',ap:5,
 a:(t,lt)=>{const k=eio(seg(lt,0.9,1.9));cuisine('deuil',{placard:k});const Y=YANIS30;debout(Y,CUIS,-0.5,-0.92,PI+0.25,1.25);respire(Y,t,1);cligner(Y,t,0.5);expr(Y,'triste',0.4,{wet:0});
  const dp=KC.portes[2];const hw=dp.localToWorld(V3(0.62,-0.25,0.04));regarder(Y,W_('cuis',-0.55,1.95,-1.8),0.6);brasMonde(Y,1,lt<0.5?Y.buste.localToWorld(V3(0.24,-0.18,0.05)):hw.clone().add(V3(0.0,-0.06,0.05)),V3(0,1,0.2),V3(0,0,-1),V3(1,-0.6,0),0.9,0.6);brasBas(Y,-1)}});
sh(64.16,'S24 L24 plan fixe : placard vide, rond de poussiere',{set:'cuis',amb:'deuil',cam:[[-0.3,2.22,-1.12],[-0.31,2.21,-1.15]],look:[[-0.55,1.98,-1.82],[-0.55,1.98,-1.82]],fov:[46,46],foc:'auto',ap:4,
 a:(t,lt)=>{cuisine('deuil',{placard:1})}});
sh(65.60,'S25 L25 le frigo : trois bols sous des assiettes retournees',{set:'cuis',amb:'deuil',cam:[[-0.95,1.2,-0.55],[-1.08,1.15,-0.6]],look:[[-2.0,0.7,-0.95],[-2.0,0.7,-0.95]],fov:[50,46],foc:'auto',ap:6,
 a:(t,lt)=>{cuisine('deuil',{placard:1,frigo:eio(seg(lt,0.0,0.9))})}});
sh(69.44,'S26 L26 lent travelling avant sur son visage',{set:'cuis',amb:'deuil',camF:(lt,u)=>{const C=YANIS30;const d=lerp(0.72,0.5,eio(u));return{p:C.tete.localToWorld(V3(0.15*d,0.02,d)),l:C.tete.localToWorld(V3(0,0.05,0))}},fov:[34,32],ap:9,
 a:(t,lt,u)=>{cuisine('deuil',{placard:1,frigo:1});const Y=YANIS30;debout(Y,CUIS,-0.72,-0.55,-PI/2-0.25,1.25);respire(Y,t,1,1.4);expr(Y,'comprend',eio(u),{wet:0.6*u});regarder(Y,W_('cuis',-2.0,0.75,-0.95),0.5);Y.f.gy=-0.4;cligner(Y,t,0.5);brasBas(Y,1);brasBas(Y,-1)}});
sh(70.94,'S27 L27 souvenir : le congelateur plein de couvercles',{set:'studio',amb:'mental',cam:[[0.92,0.98,0.35],[0.92,0.95,0.05]],look:[[0.92,0.82,-1.2],[0.92,0.8,-1.2]],fov:[40,38],foc:'auto',ap:5,flashDebut:0.2,
 a:(t,lt)=>{studioBase(t,lt,1,1);KS_.vitre.visible=true}});
sh(73.68,'S28 L28 il glisse le long du placard',{set:'cuis',amb:'deuil',camF:(lt,u)=>{const C=YANIS30;return{p:C.g.localToWorld(V3(0.15,0.55-0.12*eio(u),1.35)),l:C.g.localToWorld(V3(0,0.55-0.3*eio(u),0))}},fov:[40,40],ap:6,
 a:(t,lt,u)=>{cuisine('deuil',{placard:1});const Y=YANIS30;const k=eio(seg(lt,0.2,2.6));const h=lerp(0.79,0.3,k);debout(Y,CUIS,-0.55,-1.22,0,1.25,0);Y.g.position.y=h*1.25;accroupi(Y,h);Y.buste.rotation.x=-0.05+0.12*k;
  respire(Y,t,1,1.5);expr(Y,'defait',0.5+0.5*k);Y.f.gy=-0.3;regarder(Y,W_('cuis',0.6,0.3,1.5),0.4);brasLocal(Y,1,0.24,-0.05-0.1*k,0.08,0,-1,0.2,-1,0,0,V3(1,0,-0.3),0.5,0.3);brasLocal(Y,-1,-0.24,-0.05-0.1*k,0.08,0,-1,0.2,1,0,0,V3(-1,0,-0.3),0.5,0.3)}});
sh(76.44,'S29 L29 assis par terre, un bol sur les genoux (SILENCE 2 : la lampe se balance)',{set:'cuis',amb:'deuil',cam:[[-1.6,1.12,0.85],[-1.6,1.12,0.85]],look:[[-0.6,0.75,-1.15],[-0.6,0.75,-1.15]],fov:[48,48],foc:2.25,ap:3,
 a:(t,lt)=>{const bal=t>78.9?Math.sin((t-78.9)*2.1)*0.035*seg(t,78.9,79.6):0;cuisine('deuil',{placard:1,balance:bal});const Y=YANIS30;auSol(Y,CUIS,-0.55,-1.2,0,1.25);Y.buste.rotation.x=0.12;respire(Y,t,1,1.6);
  expr(Y,'defait',1,{wet:1,open:parle(t,78.7,79.3,0.08)});Y.tete.rotation.x=0.32;Y.f.gy=-0.5;cligner(Y,t,0.5);
  const bp=Y.g.localToWorld(V3(0,0.36,0.42));mettre(BOLG,CUIS,0,0,0);BOLG.position.copy(CUIS.worldToLocal(bp));BOLG.scale.setScalar(1.0);
  for(const s of[-1,1])brasMonde(Y,s,bp.clone().add(V3(s*0.11,0.05,0.0)),V3(-s*0.3,0.3,1),V3(-s,0,0),null,0.9,0.6)}});
// ===== TEMPS 4 =====
sh(81.65,'S30a L30 la nuit, il ouvre son congelateur',{set:'studio',amb:'studioNuit',cam:[[-0.95,1.35,1.55],[-0.85,1.33,1.45]],look:[[0.75,1.05,-0.75],[0.78,1.05,-0.75]],fov:[44,43],foc:'auto',ap:4,
 a:(t,lt)=>{const ouv=eio(seg(lt,0.3,1.0));studioBase(t,lt,ouv,1);AMB.studioNuit.cong=5*ouv+0.01;KS_.lum.intensity=5*ouv;const Y=YANIS30B;debout(Y,STUDIO,0.45,-0.35,PI+0.3,1.25);Y.buste.rotation.x=0.15;respire(Y,t,1);expr(Y,'triste',0.6,{wet:0.3});cligner(Y,t,0.2);
  regarder(Y,W_('studio',0.9,1.0,-1.1),0.6);brasMonde(Y,1,lt<1.0?W_('studio',0.66,1.0,-0.85+0.5*ouv):Y.buste.localToWorld(V3(0.22,-0.15,0.1)),V3(0,1,0),V3(1,0,0.3),null,1.2,0.8);brasBas(Y,-1)}});
sh(83.17,'S30b L30 depuis le congelateur : lumiere bleue sur son visage, le givre fume',{set:'studio',amb:'studioNuit',cam:[[0.95,1.4,-1.12],[0.94,1.4,-1.08]],look:[[0.62,1.55,-0.45],[0.62,1.55,-0.45]],fov:[50,48],foc:'auto',ap:9,
 a:(t,lt)=>{studioBase(t,lt,1,1);const Y=YANIS30B;debout(Y,STUDIO,0.62,-0.42,PI,1.25);Y.buste.rotation.x=0.32;respire(Y,t,1);expr(Y,'triste',0.5,{wet:0.5});cligner(Y,t,0.2);
  const cible=W_('studio',0.8+0.1*Math.sin(t*0.9),0.95,-1.1);regarder(Y,cible,0.6);brasMonde(Y,-1,W_('studio',1.1+0.05*Math.sin(t*1.3),1.05,-0.98),V3(0.1,0.2,-1),V3(0,-1,0),null,0.6,0.4);brasBas(Y,1)}});
function heroLabel(set,par){}
// inserts : la boite dans le congelateur (sur l'etagere du milieu, devant)
const HEROP=[0.12,0.882,-1.08];
function heroDansCong(t,lt,givre=1){studioBase(t,lt,1,1);KS_.lum.intensity*=0.6;mettre(HERO,STUDIO,HEROP[0],HEROP[1],HEROP[2],0,0.05,0);HERO.userData.ouvrir(0);HERO_GIVRE.visible=givre>0;HERO_GIVRE_C.visible=givre>0}
sh(85.95,'S31a L31 couvercle bleu',{set:'studio',amb:'studioNuit',cam:[[0.42,1.12,-0.72],[0.4,1.1,-0.75]],look:[[0.12,0.91,-1.08],[0.12,0.91,-1.08]],fov:[38,36],foc:'auto',ap:11,a:(t,lt)=>{heroDansCong(t,lt);dessinerGivre(1,0)}});
sh(87.31,'S31b L31 un bout de scotch',{set:'studio',amb:'studioNuit',cam:[[-0.12,1.2,-0.8],[-0.1,1.18,-0.82]],look:[[0.12,0.9,-1.08],[0.12,0.9,-1.08]],fov:[32,30],foc:'auto',ap:12,a:(t,lt)=>{heroDansCong(t,lt);dessinerGivre(1,0)}});
sh(88.47,'S31c L31 son ecriture',{set:'studio',amb:'studioNuit',cam:[[0.12,1.38,-0.98],[0.12,1.33,-1.0]],look:[[0.12,0.9,-1.08],[0.12,0.9,-1.08]],up:[0,0,-1],fov:[34,32],foc:'auto',ap:8,a:(t,lt)=>{heroDansCong(t,lt);dessinerGivre(0.9,0)}});
sh(89.75,'S32 L32 « Soupe. Pour mon fils. Mange chaud. » (SILENCE 3 : son pouce efface le givre)',{set:'studio',amb:'studioNuit',cam:[[0.125,1.47,-1.06],[0.125,1.4,-1.065]],look:[[0.12,0.9,-1.08],[0.12,0.9,-1.08]],up:[0,0,-1],fov:[30,34],foc:'auto',ap:6,
 a:(t,lt)=>{heroDansCong(t,lt);const e=seg(t,92.55,94.0);dessinerGivre(lerp(0.9,0.55,seg(t,89.75,92.5)),e);
  if(t>92.2){const k=seg(t,92.2,92.55);const x=lerp(0.06,0.2,e);poser(MAINS.ybD,STUDIO,V3(x-0.02,0.945+0.05*(1-k),-0.96),V3(0.25,-0.1,-1),V3(0,-1,0.1));plier(MAINS.ybD.userData.h,1.2,0.1)}}});
sh(94.36,'S33a L33 il serre la boite contre sa poitrine',{set:'studio',amb:'studioNuit',cam:[[1.12,1.5,-0.72],[1.1,1.5,-0.7]],look:[[0.45,1.4,0.0],[0.45,1.42,0.0]],fov:[42,41],foc:'auto',ap:8,
 a:(t,lt)=>{studioBase(t,lt,1,1);const Y=YANIS30B;debout(Y,STUDIO,0.45,0.0,PI-0.75,1.25);respire(Y,t,1,1.6);Y.buste.rotation.x=0.1;expr(Y,'defait',1,{wet:1,trem:0.3});Y.tete.rotation.x=0.25;cligner(Y,t,0.5);
  const bp=Y.buste.localToWorld(V3(0,0.24,0.2));mettre(HERO,STUDIO,0,0,0);HERO.position.copy(STUDIO.worldToLocal(bp.clone().add(V3(0,-BH/2,0))));HERO.quaternion.copy(Y.buste.getWorldQuaternion(new THREE.Quaternion()));HERO.rotateX(-0.25);HERO_GIVRE.visible=true;HERO_GIVRE_C.visible=false;
  brasLocal(Y,1,0.06,0.2,0.27,-0.9,0.3,0.1,0,0,1,V3(1,-1,0),0.6,0.4);brasLocal(Y,-1,-0.06,0.26,0.27,0.9,0.3,0.1,0,0,1,V3(-1,-1,0),0.6,0.4)}});
sh(95.88,'S33b L33 « elle me l avait donnee quand meme » : une larme',{set:'studio',amb:'studioNuit',camF:()=>{const C=YANIS30B;return{p:C.tete.localToWorld(V3(0.22,0.02,0.85)),l:C.tete.localToWorld(V3(0.02,0.08,0))}},fov:[32,30],ap:12,
 a:(t,lt)=>{studioBase(t,lt,1,1);const Y=YANIS30B;debout(Y,STUDIO,0.45,0.0,PI-0.75,1.25);respire(Y,t,1,1.6);Y.buste.rotation.x=0.1;expr(Y,'defait',1,{wet:1,trem:0.4});Y.side=1;Y.f.tear=eio(seg(lt,0.2,1.6));Y.tete.rotation.x=0.18;Y.f.lid=Math.max(0.35,cligne(t,0.5));
  const bp=Y.buste.localToWorld(V3(0,0.24,0.2));mettre(HERO,STUDIO,0,0,0);HERO.position.copy(STUDIO.worldToLocal(bp.clone().add(V3(0,-BH/2,0))));HERO.quaternion.copy(Y.buste.getWorldQuaternion(new THREE.Quaternion()));HERO.rotateX(-0.25);
  brasLocal(Y,1,0.06,0.2,0.27,-0.9,0.3,0.1,0,0,1,V3(1,-1,0),0.6,0.4);brasLocal(Y,-1,-0.06,0.26,0.27,0.9,0.3,0.1,0,0,1,V3(-1,-1,0),0.6,0.4)}});
sh(97.64,'S34a L34 il pose la derniere boite sur la pile',{set:'cuis',amb:'final',cam:[[0.42,1.48,1.2],[0.4,1.46,1.15]],look:[[0.2,1.25,0.4],[0.2,1.25,0.4]],fov:[38,37],foc:'auto',ap:9,
 a:(t,lt)=>{cuisine('final',{});const k=eio(seg(lt,0.2,1.6));const top=V3(0.17,0.765+8*(BH+0.014),0.35);const p=lerpV(top.clone().add(V3(0.1,0.22,0.35)),top,k);const b=mettre(INS.pose,CUIS,p.x,p.y,p.z,0,-0.12,0);
  const r=seg(lt,1.8,2.4);for(const s of[-1,1]){const h=s>0?MAINS.yG:MAINS.yD;poser(h,CUIS,p.clone().add(V3(s*0.11,0.045,0.02+0.2*r)).add(V3(0,0.08*r,0)),V3(-s*0.4,0.1,-1),V3(-s,0,0));plier(h.userData.h,0.5,0.4)}}});
sh(100.32,'S34b L34 « Toutes. Sauf celle-la. » la pile, la chaise vide',{set:'cuis',amb:'final',cam:[[0.9,1.55,2.75],[0.78,1.5,2.5]],look:[[0.1,1.05,0.4],[0.1,1.05,0.4]],fov:[44,43],foc:'auto',ap:5,
 a:(t,lt)=>{cuisine('final',{});const b=mettre(INS.pose,CUIS,0.17,0.765+8*(BH+0.014),0.35,0,-0.12,0)}});
// ===== TEMPS 5 =====
function yanis60Table(t,lt){const Y=YANIS60;debout(Y,MAISON,0.08,-0.15,0,1.2);Y.buste.rotation.x=0.25;respire(Y,t,0.5);cligner(Y,t,0.3)}
sh(103.10,'S35a L35 trente ans plus tard : il remplit des boites',{set:'maison',amb:'maison',cam:[[0.6,1.28,2.2],[0.5,1.27,2.05]],look:[[-0.1,1.22,-0.3],[-0.1,1.22,-0.3]],fov:[46,45],foc:'auto',ap:5,
 a:(t,lt)=>{yanis60Table(t,lt);const Y=YANIS60;expr(Y,'sourireTriste',1);const k=(lt*0.7)%1;const bi=Math.floor(lt*0.7)%4;const tb=KM.boites[bi].getWorldPosition(V3());const p=lerpV(W_('maison',-0.6,1.1,-1.65),tb.clone().add(V3(0.02,0.16,0)),eio(seg(k,0.1,0.5)));
  mettre(LOUCHE,MAISON,0,0,0);LOUCHE.position.copy(MAISON.worldToLocal(p));LOUCHE.rotation.set(0,-0.6,-1.4*seg(k,0.55,0.8));LOUCHE.userData.nour.visible=k<0.6;brasMonde(Y,-1,p.clone().add(V3(0.22,0.16,0.02)),V3(-0.6,0.3,0.4),V3(0,-1,0.2),null,1.3,1.0);
  brasMonde(Y,1,W_('maison',0.35,0.82,0.2),V3(0,-0.2,1),V3(0,-1,0),null,0.5,0.3);regarder(Y,tb,0.6);KM.vap.maj(t)}});
sh(105.58,'S35b L35 « Mon fils vient le dimanche. Quand il peut. » la boite bleue en pot a crayons',{set:'maison',amb:'maison',cam:[[-0.55,1.68,-1.05],[-0.62,1.65,-1.2]],look:[[-0.93,1.57,-1.89],[-0.93,1.57,-1.89]],fov:[36,34],foc:'auto',ap:9,
 a:(t,lt)=>{yanis60Table(t,lt);const Y=YANIS60;Y.buste.rotation.x=0.05;expr(Y,'sourireTriste',1);regarder(Y,W_('maison',-0.75,1.6,-1.9),0.6);brasBas(Y,1);brasBas(Y,-1);KM.vap.maj(t)}});
sh(108.32,'S36 L36 REPERE sac : quatre boites, sans la bleue',Object.assign(camSac('maison'),{set:'maison',amb:'maison',a:(t,lt)=>{KM.boites.forEach(b=>b.visible=false);vueSac('maison',['rouge','vert','jaune','orange'],lt)}}));
sh(110.90,'S37a L37 PLAN-PORTE chez lui : Noah, les cles',Object.assign({},CAM_PORTE,{set:'porte',amb:'porte',a:(t,lt)=>{scenePorte(t,lt,YANIS60,NOAH,{v:'60',expM:'doux',expF:'doux'});const N=NOAH;
 brasLocal(N,-1,-0.2,-0.1,0.15,0,-1,0.3,1,0,0,null,1.2,0.9);mettre(CLES,PORTE,0,0,0);CLES.position.copy(PORTE.worldToLocal(paume(N,-1,-0.01,0.06)));CLES.rotation.set(0.2,0,Math.sin(t*4)*0.3);
 const k=eio(seg(lt,0.2,1.4));tendreSac(YANIS60,NOAH,k,['rouge','vert','jaune','orange']);if(k>0.6)brasMonde(NOAH,1,SAC.getWorldPosition(V3()).add(V3(-0.05,SH_+0.05,0)),V3(-0.3,0.3,1),V3(1,0,0),null,1.2,0.9)}}));
sh(112.98,'S37b L37 « Et tu me rends mes boites, hein ! » il leve l index comme sa mere',{set:'porte',amb:'porte',camF:()=>{const C=YANIS60;return{p:W_('porte',-0.4,1.72,-1.78),l:C.tete.localToWorld(V3(0.05,0.0,0))}},fov:[34,32],ap:9,
 a:(t,lt)=>{scenePorte(t,lt,YANIS60,NOAH,{v:'60'});const Y=YANIS60;expr(Y,'index',seg(t,113.3,113.55),{talk:parle(t,113.38,114.45),smile:0.45,wet:0.5});Y.tete.rotation.z=Math.sin(t*5)*0.04;
  if(t>113.25){brasLocal(Y,1,0.12,0.42,0.22,0,1,0.1,0,0,-1,V3(1,-0.6,0),0.4,0.3);index(Y.bras[1].h,1.6);Y.bras[1].poignet.rotation.z+=Math.sin(t*9)*0.12}regarder(Y,NOAH.HC.getWorldPosition(V3()),0.5)}});
sh(115.26,'S38a L38 Noah leve les yeux au ciel en riant',{set:'porte',amb:'porte',camF:()=>{const C=NOAH;return{p:W_('porte',-0.02,1.62,-1.0),l:C.tete.localToWorld(V3(0,0.0,0))}},fov:[34,33],ap:9,
 a:(t,lt)=>{scenePorte(t,lt,YANIS60,NOAH,{v:'60'});const N=NOAH;const k=seg(lt,0.1,0.4)-seg(lt,0.8,1.0)*0.6;melange(N,'doux','rire',seg(lt,0.4,0.8));N.f.gy=0.95*Math.max(0,k);N.f.lid=0.3-0.15*k;N.f.brow=0.45*k+0.2;N.tete.rotation.x-=0.12*k;N.tete.rotation.z=0.06*seg(lt,0.4,0.8)}});
sh(116.88,'S38b L38 « exactement comme moi » : le meme geste, Yanis a 18 ans',Object.assign({},SH.find(s=>s.nom.startsWith('S07b')),{t0:116.88,nom:'S38b L38 exactement comme moi : Yanis 18 ans, meme geste',flashDebut:0.15,souvenir:1,
 a:(t,lt)=>{scenePorte(t,lt,MALIKA62,YANIS18,{});const Y=YANIS18;const k=seg(lt,0.1,0.4)-seg(lt,0.7,0.85)*0.6;melange(Y,'doux','rire',seg(lt,0.35,0.7));Y.f.gy=0.95*Math.max(0,k);Y.f.lid=0.3-0.15*k;Y.f.brow=0.45*k+0.2;Y.tete.rotation.x-=0.12*k;Y.tete.rotation.z=0.06*seg(lt,0.35,0.7)}}));
sh(118.44,'S39 L39 porte fermee : son ombre derriere la vitre, la main a plat',{set:'porte',amb:'porteTriste',cam:[[0.35,1.25,-6.4],[0.35,1.25,-6.2]],look:[[0.0,1.45,-1.4],[0.0,1.45,-1.4]],fov:[38,36],foc:'auto',ap:2.5,
 a:(t,lt)=>{porteEtat('60');KP.porte.rotation.y=0;KP.silMat.map=KP.silMain;KP.silMat.opacity=0.9;KP.vitreMat.emissiveIntensity=1.4;KP.voit.visible=false}});
sh(119.84,'S40 L40 sa cuisine : la boite bleue au vieux scotch, sous la lampe jaune',{set:'maison',amb:'maison',cam:[[0.7,1.6,2.2],[-0.5,1.64,-1.0]],look:[[-0.5,1.35,-1.4],[-0.9,1.6,-1.9]],fov:[46,40],foc:'auto',ap:5,fin:[123.3,125.3],
 a:(t,lt)=>{KM.boites.forEach(b=>b.visible=false);KM.vap.maj(t)}});
SH.forEach((s,i)=>s.t1=i<SH.length-1?SH[i+1].t0:DUR);
// ---------------- sous-titres ----------------
const SUB=document.getElementById('sub');
{const st=SUB.style;st.left=Math.round(60*KS)+'px';st.width=Math.round(840*KS)+'px';st.top=Math.round(1330*KS)+'px';st.fontSize=Math.round(68*KS)+'px';
 const o=Math.max(1,Math.round(6*KS));const sh_=[];for(let a=0;a<16;a++){const x=Math.cos(a/16*PI*2)*o,y=Math.sin(a/16*PI*2)*o;sh_.push(`${x.toFixed(1)}px ${y.toFixed(1)}px 0 #1a1a1a`)}sh_.push(`0 ${Math.round(8*KS)}px ${Math.round(14*KS)}px rgba(0,0,0,0.55)`);st.textShadow=sh_.join(',')}
let subKey='';
function sousTitres(t,cache){let html='';if(!cache&&q.get('soustitres')!=='0'){for(const g of DATA.groupes){if(t>=g.t0-0.02&&t<g.t1){let last=-1;for(const k of g.k)if(DATA.mots[k].t<=t+0.02)last=k;
  html=g.k.map(k=>{const w=DATA.mots[k];const vis=w.t<=t+0.02;const cls=w.q===1?'m':w.q===2?'f':'';return `<span class="${cls}" style="visibility:${vis?'visible':'hidden'};${k===last&&!w.q?'color:#FFE9A8':''}">${w.w}</span>`}).join(' ');break}}}
 if(html!==subKey){SUB.innerHTML=html;subKey=html}}
// ---------------- rendu d'une image ----------------
window.rendreImage=async(t)=>{let s=SH[0],i=0;for(let k=0;k<SH.length;k++)if(t>=SH[k].t0){s=SH[k];i=k}const lt=t-s.t0,u=cl01(lt/(s.t1-s.t0)),k=eio(u);
 for(const n in SETS)SETS[n].visible=n===s.set;
 const A=ambiance(s.amb,s.set);cacherTous();
 s.a(t,lt,u);
 for(const C of TOUS)if(C.g.visible)visage(C,t);
 if(s.set==='cuis')for(const vp of KC.vap)vp.maj(t);
 S.updateMatrixWorld(true);
 let P,Lk;if(s.camF){const r=s.camF(lt,u);P=r.p;Lk=r.l}else{P=W_(s.set,...lerpA(s.cam[0],s.cam[1],k));Lk=W_(s.set,...lerpA(s.look[0],s.look[1],k))}
 const hh=0.0035;P.x+=Math.sin(t*1.3)*hh+Math.sin(t*3.1)*hh*0.4;P.y+=Math.cos(t*1.7)*hh;Lk.x+=Math.sin(t*1.1+1)*hh*0.5;
 cam.position.copy(P);cam.up.set(...(s.up||[0,1,0]));cam.lookAt(Lk);cam.fov=lerp(s.fov[0],s.fov[1],k);if(q.get('dcam')){const d=q.get('dcam').split(',').map(Number);P=W_(s.set,d[0],d[1],d[2]);cam.position.copy(P);cam.up.set(0,1,0);cam.lookAt(W_(s.set,d[3],d[4],d[5]));cam.fov=d[6]||60}cam.near=0.01;cam.far=200;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
 fill.position.copy(cam.position).add(V3(0,0.15,0));
 let foc=s.foc===undefined||s.foc==='auto'?cam.position.distanceTo(Lk):s.foc==='fils'?cam.position.distanceTo(YANIS18.HC.getWorldPosition(V3())):s.foc;if(s.focF)foc=s.focF(lt,u);
 POST.foc=foc;POST.ap=q.get('nodof')?0:(s.ap||0);POST.grain=0.03;
 let fl=0,fa=0;if(s.flashDebut&&lt<s.flashDebut)fl=0.85*(1-lt/s.flashDebut);if(s.souvenir){POST.sat*=0.7;POST.lift=[0.07,0.05,0.03]}
 if(s.fin)fa=Math.pow(seg(t,s.fin[0],s.fin[1]),1.4);if(t<0.25)fa=Math.max(fa,1-t/0.25);if(t>=DUR-0.05)fa=1;
 // noir tenu : coupure nette entre la porte qui se ferme et le silence
 POST.flash=fl;POST.fade=fa;
 sousTitres(t,fa>0.6);
 rendreTout(t);return {plan:i,nom:s.nom}};
window.shotsInfo=()=>SH.map((s,i)=>[i,s.nom,+s.t0.toFixed(2),+s.t1.toFixed(2)]);
window.DUREE=DUR;
window.pret=true;
