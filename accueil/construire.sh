#!/bin/zsh
# Page d'accueil (automatisation), servie à « / » par next.config.ts. Sources (ce dossier) : page.html, style.css, couleurs.css, page.js, scene.js (3D de l'ouverture), metiers.js, symboles.html.
# Refaire public/accueil : BUILD=<dossier avec node_modules (npm i gsap lenis esbuild three)> ./construire.sh
B=${BUILD:?indiquer BUILD=dossier avec node_modules (npm i gsap lenis esbuild three)}
cd "${0:h}" && NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" bundle=page.js style=style.css --bundle --minify --target=es2020,safari15 '--external:/accueil/*' --charset=utf8 --outdir="$B/sortie" --log-level=warning || exit 1
NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" scene.js --bundle --minify --format=esm --target=es2020,safari15 --charset=utf8 --outfile="$B/sortie/scene.js" --log-level=warning || exit 1
python3 -I - "$B/sortie" <<'P'
import hashlib, html, json, re, shutil, sys
s = sys.argv[1]; page = open('page.html').read(); css = open(s + '/style.css').read(); sc = open(s + '/scene.js', 'rb').read(); js = open(s + '/bundle.js', 'rb').read().replace(b'/accueil/scene.js', b'/accueil/scene.js?v=' + hashlib.sha256(sc).hexdigest()[:8].encode())
nu = lambda t: html.unescape(re.sub(r'<[^>]+>', '', t)).strip()
u = 'https://getbloo.fr/#prix'
offre = lambda n, **k: {'@type': 'Offer', 'name': n, 'url': u, **k}
ld = [{'@context': 'https://schema.org', '@type': 'Service', 'name': 'Automatisation des tâches répétitives', 'provider': {'@type': 'Organization', 'name': 'BLOO', 'url': 'https://getbloo.fr', 'email': 'contact@getbloo.fr'}, 'areaServed': 'FR',
       'offers': [offre('1 tâche automatisée', price=190, priceCurrency='EUR'), offre('3 tâches qui s’enchaînent', price=490, priceCurrency='EUR'), offre('Un assistant complet', priceSpecification={'@type': 'PriceSpecification', 'minPrice': 990, 'priceCurrency': 'EUR'})]},
      {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': nu(q), 'acceptedAnswer': {'@type': 'Answer', 'text': nu(r)}} for q, r in re.findall(r'<summary>(.*?)</summary><p>(.*?)</p>', page)]}]
v = hashlib.sha256(js).hexdigest()[:8]
# Espaces insécables du français, seulement dans le texte.
N = '\u00a0'
def fr(x):
    x = re.sub(r' ([?!:;»%€])', N + r'\1', x).replace('« ', '«' + N)
    x = re.sub(r'(\d) h(?= \d)', r'\1' + N + 'h', x); x = re.sub(r'(\d%sh) (\d)' % N, r'\1' + N + r'\2', x); return re.sub(r'(?<!Votre )\b(?:rendez-vous|e-mails?)\b', r'<span class="nb">\g<0></span>', x)
tete, corps = page.split('<body>'); corps = re.sub(r'>[^<]+<', lambda m: fr(m[0]), corps); page = tete + '<body>' + corps
page = page.replace('<!--SYMBOLES-->', open('symboles.html').read().strip()).replace('<!--LD-->', '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>').replace('/*CSS*/', css.strip()).replace('/accueil/bundle.js', '/accueil/bundle.js?v=' + v)
open('../public/accueil/index.html', 'w').write(page); open('../public/accueil/bundle.js', 'wb').write(js); shutil.copy(s + '/scene.js', '../public/accueil/scene.js')
P
