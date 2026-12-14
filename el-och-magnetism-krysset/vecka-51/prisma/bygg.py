"""Kör i prisma med en katalog för granskade inspelningar och en tom utdatakatalog."""
import hashlib, json, sys
from pathlib import Path

def build(source, dest):
    html = Path('../index.html').read_text()
    entries = json.JSONDecoder().raw_decode(html.split('const PUZZLE_DATA=')[1])[0]['board']['entries']
    expected = {e['d']+str(e['n']):e['q'] for e in entries}
    jobs = json.loads(Path('manus.json').read_text())
    if len(jobs)!=len(expected) or {j['id']:j['question'] for j in jobs}!=expected:
        raise SystemExit('Kontrollera ändrade ledtrådar.')
    files = {}
    for j in jobs:
        key = j['id']
        clip = source / (key+'.mp3')
        if not clip.is_file() or not clip.stat().st_size:
            raise SystemExit('Saknar inspelning '+key)
        data = clip.read_bytes()
        digest = hashlib.sha256(data).hexdigest()
        if j['approved_sha256'] != digest or j.get('voice')!='Prisma' or not j.get('review'):
            raise SystemExit('Saknar godkänd avlyssning '+key)
        files[key] = (digest+'.mp3',data)
    if len(set(name for name,_ in files.values()))!=len(expected):
        raise SystemExit('Dubbel ljudfil')
    player = Path('spelare.js').read_text().replace('{}/*FILES*/',json.dumps({k:v[0] for k,v in files.items()}))
    dest.mkdir()
    (dest/'ljud').mkdir()
    for name,data in files.values():
        (dest/'ljud'/name).write_bytes(data)
    html = html.replace('</body>', '<script>'+player+'</script></body>')
    (dest/'index.html').write_text(html)

if __name__=='__main__':
    build(*map(Path,sys.argv[1:]))
