#!/bin/zsh
# Page d'accueil (automatisation) : public/accueil/index.html (textes, style) + ce dossier (scripts), servie à « / » par next.config.ts.
# Refaire bundle.js (la page) : BUILD=<dossier avec three et esbuild> ./construire.sh ; ajouter SCENE=1 pour refaire aussi machine.js (la 3D, three.js compris).
B=${BUILD:?indiquer BUILD=dossier avec node_modules (npm i three esbuild)}
cd "${0:h}" && NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" bundle=page.js ${SCENE:+machine=scene.js} --bundle --minify --target=es2020 --charset=utf8 --outdir=../public/accueil --log-level=warning
