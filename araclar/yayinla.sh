#!/bin/bash
# Kullanım: araclar/yayinla.sh "kısa not"  — testi çalıştırır, sürümü 1 artırır, version.json'u yazar, main'e gönderir.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -n "${1:-}" ] || { echo "not gerekli"; exit 1; }
node araclar/test.js www
node araclar/denetim.js www || { echo 'Denetim hatası: havada ya da iç içe parça var, yayınlanmadı'; exit 1; }
python3 - "$1" <<'P'
import json,os,sys
v=json.load(open('version.json')); n=max(int(open('www/version.txt').read()),v['web'])+1
if os.environ.get('SURUM'): n=int(os.environ['SURUM'])
open('www/version.txt','w').write(f'{n}\n')
v.update(web=n,notes=sys.argv[1],files=sorted(os.listdir('www')))
json.dump(v,open('version.json','w'),ensure_ascii=False,indent=2)
P
N=$(tr -d '[:space:]' < www/version.txt)
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "Kendin Yap içerik $N: $1" -m "${EK:-Co-Authored-By: Claude <noreply@anthropic.com>}"
git push -q origin HEAD:main
echo "Yayınlandı: içerik $N"
