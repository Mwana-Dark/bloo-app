# Assets portfolio BLOO

## Sites (`sites/`)
Captures des réalisations, ratio **3:2** (1536x1024). Les cartes du
carousel utilisent exactement ce ratio : aucune image n'est recadrée.

Pour ajouter un projet : déposer `site-0X.jpg` puis compléter
`SITE_SLOTS` dans `src/lib/data.ts` (avec `sector` et `alt`).

## UGC (`ugc/`)
Photos verticales, ratio **2:3 ou 9:16**. Renseigner `UGC_PHOTO_SLOTS`.

## Vidéo (`video/`)
`ugc-video-01.mp4` + son poster `ugc-video-01-poster.jpg`.

**Important** : n'utiliser que du **H.264 dans un conteneur .mp4**.
Un `.mov` HEVC (export iPhone par défaut) ne se lit ni sous Chrome ni
sous Firefox. Conversion sans installer d'outil, sur macOS :

```sh
avconvert -p Preset960x540 -s source.mov -o ugc-video-01.mp4
qlmanage -t -s 1200 -o . source.mov   # génère le poster
```
