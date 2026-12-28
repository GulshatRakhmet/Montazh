cd /tmp/claude-0/s/625424977829/scratchpad/w; npx esbuild scenes.js --bundle --format=esm --outfile=pub/bundle.js --log-level=warning && (for k in 0 1 2; do timeout 150 node shoot.js ../st $k 3 still & done; wait)
cd ..; python3 -c "import PIL" 2>/dev/null && PY=python3 || PY=/opt/mzpro/bin/python; $PY sheet.py
/opt/mzpro/bin/python sk.py
