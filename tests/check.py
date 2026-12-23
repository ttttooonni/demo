from pathlib import Path
from html.parser import HTMLParser
import json,re,sys
root=Path(__file__).resolve().parents[1]
def check(p):
 p=p.split('?',1)[0]
 assert not p.startswith('/') and '..' not in p.split('/'),p
 assert (root/p).exists(),p
class Page(HTMLParser):
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  for key in ('src','href'):
   x=a.get(key,'')
   if x and not x.startswith(('https:','mailto:','#','data:')):check(x)
  assert not any(k.startswith('on') for k in a)
p=Page();p.feed((root/'index.html').read_text())
catalog=json.loads((root/'data/catalogo.json').read_text())
assert len(catalog)==len({x['id'] for x in catalog})==17
for item in catalog:
 assert item['category'] in ('cristal','metal','singular','taller')
 assert all(item['title'].get(l) and item['description'].get(l) for l in ('es','en'))
 for path in [item['thumbnail'],*item['images']]:check(path)
manifest=json.loads((root/'manifest.webmanifest').read_text())
assert manifest['scope']==manifest['start_url']=='./'
for icon in manifest['icons']:check(icon['src'])
sw=(root/'sw.js').read_text()
files=json.loads(re.search(r'const FILES=(\[.*?\]);',sw).group(1))
assert len(set(files))==len(files)
for path in files:check(path)
for path in (root/'assets').rglob('*'):
 if path.is_file(): assert './'+path.relative_to(root).as_posix() in files
js=(root/'app.js').read_text()
assert 'innerHTML' not in js and 'eval(' not in js and 'new Function' not in js
assert 'SAMARA_ACTIVATE' in sw and 'SAMARA_ACTIVATE' in js
assert 'http://' not in (root/'index.html').read_text()
print(f'PASS: {len(catalog)} gallery entries; {len(files)} precached paths; local references, manifest, bilingual data, update protocol and safe DOM checks.')
