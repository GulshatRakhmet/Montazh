# 3D сынақ анимация (HyperFrames + Three.js)
```bash
npm install
mkdir -p film/fonts && cp index.html film/ && cp node_modules/gsap/dist/gsap.min.js film/
cp ../../.claude/skills/montazh-pro/fonts/Montserrat-{Black,Bold}.ttf film/fonts/
python3 snd.py
npx esbuild scene.js --bundle --minify --format=iife --outfile=film/scene.bundle.js
cd film && npx hyperframes render -f 30 -q delivery -w 3 -o ../out.mp4   # ~6 мин, фонда
```
Мәтін: `index.html`; 3D сахна мен уақыттар: `scene.js`; дыбыс: `snd.py`.
