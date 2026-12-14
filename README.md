# Les Boîtes (en construction)

Court film d'animation vertical 1080x1920, 30 i/s, en 3D (three.js rendu dans Chrome sans écran) : une mère remplit chaque dimanche des boîtes de plats pour son fils.
Voix : ElevenLabs. Sons et musique : synthèse par code + échantillons CC0 (voir `audio/openverse/CREDITS.md`).

- `outils/` : moteur three.js (vendor) et scène (`boites*.js`, `boites.html`)
- `production/` : script, storyboard/état 3D, scripts de voix et de son
- `projet/timing.json` : temps des mots, `audio/audio_mix.mp3` : mix final
- Rendu : onglet Actions, workflow `boites` (40 tâches), puis la vidéo est dans l'artefact `leger`/`plein`.

Licence MIT (code). Aucun secret dans ce dépôt.
