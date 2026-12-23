"""Install with --install at repository root. CI runs with --site _site."""
import argparse, re, subprocess
from html.parser import HTMLParser
from pathlib import Path

PAGES = ('ci-github-action-4f8857e3c8ba','css-box-model-display-6027338936e6','redis-redis-a27dd09fa8ab')
DEST = Path('.github/scripts/repair_chirpy_links.py')
COMMAND = 'python3 ' + DEST.as_posix() + ' --site _site'

class Anchors(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.source = source
        self.lines = [0] + [m.end() for m in re.finditer('\n',source)]
        self.current = None
        self.changes = []

    def position(self):
        line,col = self.getpos()
        return self.lines[line-1]+col

    def handle_starttag(self,tag,attrs):
        if tag != 'a': return
        if self.current is not None: raise ValueError('Nested anchors. Check source.')
        fields=dict(attrs)
        self.current=(self.position(),self.get_starttag_text(),not (fields.get('href') or '').strip())

    def handle_endtag(self,tag):
        if tag!='a' or self.current is None: return
        pos,opening,broken=self.current
        self.current=None
        if not broken: return
        end=self.position()
        closing=re.match(r'</a\s*>',self.source[end:],re.I)
        if not closing: raise ValueError('Malformed closing anchor')
        # Change only the element name. Preserve IDs, children and visible text.
        new=re.sub(r'^<a\b','<span',opening,flags=re.I)
        new=re.sub(r"""(?i)\s+href\s*=\s*(?:"\s*"|'\s*')(?=\s|>)""",'',new)
        self.changes.extend([(pos,pos+len(opening),new),(end,end+len(closing[0]),'</span>')])

def repair(text):
    parser=Anchors(text)
    parser.feed(text)
    parser.close()
    if parser.current: raise ValueError('Unclosed anchor')
    for start,end,value in reversed(parser.changes):
        text=text[:start]+value+text[end:]
    return text,len(parser.changes)//2

def run(site):
    if site.resolve()!=Path('_site').resolve() or site.is_symlink() or not site.is_dir():
        raise SystemExit('Expected generated _site folder')
    for slug in PAGES:
        f=site/'posts'/slug/'index.html'
        if not f.is_file():
            print('Skipped missing page',slug)
            continue
        if site.resolve() not in f.resolve().parents: raise ValueError('Path outside site')
        updated,n=repair(f.read_bytes().decode('utf-8'))
        print(slug,'empty anchors converted:',n)
        if n: f.write_bytes(updated.encode('utf-8'))

def install():
    matches=[]
    for f in Path('.github/workflows').glob('*.y*ml'):
        data=f.read_bytes().decode('utf-8')
        if re.search(r'(?m)^ +bundle exec htmlproofer +_site\b',data): matches.append((f,data))
    if len(matches)!=1: raise SystemExit('Expected one workflow containing bundle exec htmlproofer _site. No changes.')
    f,data=matches[0]
    code=Path(__file__).read_bytes()
    if DEST.exists() and DEST.read_bytes()!=code: raise SystemExit('Destination differs. No changes.')
    if COMMAND in data and DEST.exists():
        print('Already installed'); return
    if subprocess.check_output(['git','status','--porcelain','--',str(f),str(DEST)]):
        raise SystemExit('Workflow or script has local changes. No changes.')
    if COMMAND not in data:
        nl='\r\n' if '\r\n' in data else '\n'
        data=re.sub(r'(?m)^( +)bundle exec htmlproofer +_site\b',lambda m:m[1]+COMMAND+nl+m[0],data,count=1)
    DEST.parent.mkdir(parents=True,exist_ok=True)
    DEST.write_bytes(code)
    f.write_bytes(data.encode('utf-8'))
    print('Installed:',f,DEST)

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    g=p.add_mutually_exclusive_group(required=True)
    g.add_argument('--install',action='store_true')
    g.add_argument('--site',type=Path)
    args=p.parse_args()
    if args.install: install()
    else: run(args.site)
