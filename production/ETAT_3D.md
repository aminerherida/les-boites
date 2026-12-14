# LES BOÎTES — état de la 3D (14/12/2026)

Page three.js : `LA_FACTURE_3D/depot/outils/ville/boites.html` (générée par `LES_BOITES/gen.py`, qui assemble
`boites_moteur.js` (copie de detour_moteur), `boites_objets.js`, `boites_perso.js`, `boites_decor.js`, `boites_tail.js`).
Les fichiers `detour_*` n'ont pas été modifiés. Durée 126,6 s, 30 i/s = 3798 images. 58 plans.
Sous-titres mot par mot calés sur timing.json (alignement difflib texte du script / mots whisper) : `soustitres.json`
(355 mots, 121 groupes). Paroles de la mère en italique ambre, celles du fils en italique clair.

## Commandes
Depuis `LA_FACTURE_3D/depot/outils/moteur_three` :
```
python ../../../../LES_BOITES/gen.py
CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe" node ../ville/rendre.mjs --page boites.html --projet ../../../../LES_BOITES --l 1080 --h 1920 --de 0 --a 3798 --sortie DOSSIER --jpeg 85
```
(720p : `--l 720 --h 1280`.) Contrôle : `bash LES_BOITES/rendre_stills.sh rendus/pX t1,t2,...` puis
`python LES_BOITES/planche.py rendus/pX rendus/planche_pX.png 8 rendus/shots.json`.
Caméra de debug : `bash LES_BOITES/explorer.sh nom t "x,y,z,lx,ly,lz,fov"` (coordonnées du décor). `--param nodof=1` coupe le flou.
Vitesse mesurée en 270x480 : ~0,8 s/image (SwiftShader). En 1080x1920 compter bien plus (non mesuré).

## Contrôles faits (vus à l'image)
- Planches de TOUS les plans (milieu de plan) : passes p1 → p6 (`rendus/planche_p6.png` = état actuel).
- Mouvements : 10 images de S02 (dézoom), S09a (avalanche), S32 (pouce sur le givre) : `rendus/planche_m1.png`, `planche_m2.png`.
- Corrigé : caméras dans les murs/corps (S01, S04, S07, S14, S17b, S23, S25, S30b, S33, S37b, S38a), frigo plein (corps creux),
  porte (vitre visible), silhouette vue de dehors, étagère + pot à crayons bleu visible (S35b, S40), éclairage gris surexposé (deuil),
  congélateur trop brillant, sous-titres « » coupés.

## Points faibles connus (honnête)
- Rendu final 1080x1920 complet PAS lancé, vidéo PAS montée (voix + musique à poser par le montage).
- Contrôlé surtout au milieu des plans ; débuts/fins de plans en mouvement pas tous vérifiés.
- S02 commence derrière une boîte jaune au premier plan (voulu comme amorce, flou).
- S21b/S39 : la silhouette derrière la vitre reste discrète à petite taille.
- S30a : Yanis vu de dos, visage dans l'ombre. Mains parfois raides (S10, S19).
- Polices Ink Free / Segoe Print / Georgia : présentes sur ce PC Windows ; sur Kaggle (Linux) elles manqueront → rendre en local ou embarquer les polices.
- Pas de lèvres synchronisées fines (bouche animée simple).

## Liste des plans
| plan | début | fin | contenu |
|---|---|---|---|
| S01 | 0.00 | 2.86 | L1 mains agees ferment le couvercle bleu |
| S02 | 2.86 | 4.36 | L2 dezoom : la table couverte de boites |
| S03a | 4.36 | 5.56 | L3 Yanis 18 ans attend au chambranle |
| S03b | 5.56 | 8.04 | L3 elle remplit le sac (mise au point -> le fils) |
| S04a | 8.04 | 8.86 | L4 couscous |
| S04b | 8.86 | 9.54 | L4 gratin |
| S04c | 9.54 | 10.48 | L4 soupe aux lentilles |
| S05 | 10.48 | 11.48 | L5 REPERE sac vue de dessus : 4 boites |
| S06 | 11.48 | 13.88 | L6 PLAN-PORTE : elle tend le sac |
| S07a | 13.88 | 14.86 | L7 « Et tu me rends mes boites, hein ! » index leve |
| S07b | 14.86 | 15.50 | L7 il leve les yeux au ciel en riant |
| S08 | 15.50 | 17.00 | L8 il s eloigne de dos, le sac balance |
| S09a | 17.00 | 19.46 | L9 il ouvre le congelateur : avalanche |
| S09b | 19.46 | 21.40 | L9 bleues, vertes, rouges… au sol |
| S09c | 21.40 | 23.20 | L9 « une qui fermait plus » : le couvercle orange fendu roule |
| S10 | 23.20 | 27.42 | L10 trois aimants : badge, mariage, bebe |
| S11a | 27.42 | 28.88 | L11 calendrier : un dimanche sur deux |
| S11b | 28.88 | 30.24 | L11 puis un par mois : « Yanis ? » au crayon |
| S12 | 30.24 | 32.96 | L12 seule a table le soir, une assiette, l horloge |
| S13 | 32.96 | 35.74 | L13 elle enroule le fil, regard vers la fenetre noire |
| S14 | 35.74 | 39.24 | L14 au bureau, telephone coince contre l epaule |
| S15a | 39.24 | 41.94 | L15 REPERE sac : trois boites |
| S15b | 41.94 | 42.74 | L15 REPERE sac : puis deux |
| S16 | 42.74 | 45.50 | L16 Malika 70 ans ferme une boite, lunettes au bout du nez |
| S17a | 45.50 | 47.82 | L17 PLAN-PORTE : le dernier dimanche, cles en main, telephone |
| S17b | 47.82 | 48.76 | L17 « J etais presse » : son visage, le telephone |
| S18 | 48.76 | 52.02 | L18 REPERE sac : une seule boite, couvercle bleu |
| S19 | 52.02 | 54.42 | L19 sa main tremble ; il prend le sac sans la toucher |
| S20 | 54.42 | 55.92 | L20 « Et tu me rends mes boites. » sourire fatigue |
| S21a | 55.92 | 57.10 | L21 je n ai meme pas repondu : la porte se ferme |
| S21b | 57.10 | 59.40 | SILENCE 1 : porte fermee, son ombre derriere la vitre |
| S22 | 59.40 | 61.04 | L22 meme cuisine, jour gris : chaises retournees, cartons |
| S23 | 61.04 | 64.16 | L23 il ouvre un placard haut, manteau sur le dos |
| S24 | 64.16 | 65.60 | L24 plan fixe : placard vide, rond de poussiere |
| S25 | 65.60 | 69.44 | L25 le frigo : trois bols sous des assiettes retournees |
| S26 | 69.44 | 70.94 | L26 lent travelling avant sur son visage |
| S27 | 70.94 | 73.68 | L27 souvenir : le congelateur plein de couvercles |
| S28 | 73.68 | 76.44 | L28 il glisse le long du placard |
| S29 | 76.44 | 81.65 | L29 assis par terre, un bol sur les genoux (SILENCE 2 : la lampe se balance) |
| S30a | 81.65 | 83.17 | L30 la nuit, il ouvre son congelateur |
| S30b | 83.17 | 85.95 | L30 depuis le congelateur : lumiere bleue sur son visage, le givre fume |
| S31a | 85.95 | 87.31 | L31 couvercle bleu |
| S31b | 87.31 | 88.47 | L31 un bout de scotch |
| S31c | 88.47 | 89.75 | L31 son ecriture |
| S32 | 89.75 | 94.36 | L32 « Soupe. Pour mon fils. Mange chaud. » (SILENCE 3 : son pouce efface le givre) |
| S33a | 94.36 | 95.88 | L33 il serre la boite contre sa poitrine |
| S33b | 95.88 | 97.64 | L33 « elle me l avait donnee quand meme » : une larme |
| S34a | 97.64 | 100.32 | L34 il pose la derniere boite sur la pile |
| S34b | 100.32 | 103.10 | L34 « Toutes. Sauf celle-la. » la pile, la chaise vide |
| S35a | 103.10 | 105.58 | L35 trente ans plus tard : il remplit des boites |
| S35b | 105.58 | 108.32 | L35 « Mon fils vient le dimanche. Quand il peut. » la boite bleue en pot a crayons |
| S36 | 108.32 | 110.90 | L36 REPERE sac : quatre boites, sans la bleue |
| S37a | 110.90 | 112.98 | L37 PLAN-PORTE chez lui : Noah, les cles |
| S37b | 112.98 | 115.26 | L37 « Et tu me rends mes boites, hein ! » il leve l index comme sa mere |
| S38a | 115.26 | 116.88 | L38 Noah leve les yeux au ciel en riant |
| S38b | 116.88 | 118.44 | L38 exactement comme moi : Yanis 18 ans, meme geste |
| S39 | 118.44 | 119.84 | L39 porte fermee : son ombre derriere la vitre, la main a plat |
| S40 | 119.84 | 126.60 | L40 sa cuisine : la boite bleue au vieux scotch, sous la lampe jaune |
