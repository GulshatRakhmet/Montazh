cd /tmp/claude-0/s/587401255691/scratchpad
curl -s -o /dev/null http://127.0.0.1:8777/ || (cd web; setsid python3 -m http.server 8777 --bind 127.0.0.1 >/dev/null 2>&1 &) ; sleep 1
PY=python3; $PY -c "import numpy" 2>/dev/null || PY=/opt/mzpro/bin/python
D=$(python3 -c "import json;print(json.load(open('web/tl2.json'))['D'])"); rm -rf $2
$PY snd2.py & for i in 0 1 2; do node shoot2.js $1 $2 0 $D 30 $i 3 >$2$i.log 2>&1 & done; wait; ls $2 | wc -l
