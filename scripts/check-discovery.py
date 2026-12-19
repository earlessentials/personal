"""Fail deployment on malformed public SEO or accidental discovery expansion. Stdlib only."""
from pathlib import Path
from html.parser import HTMLParser
import json, re, sys, xml.etree.ElementTree as ET

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.meta={}; self.canon=[]; self.h1=0; self.links=[]; self.ld=[]; self.in_ld=False; self.data=''; self.lang=None
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='html': self.lang=a.get('lang')
        if tag=='meta': self.meta.setdefault(a.get('name',a.get('property')),[]).append(a.get('content',''))
        if tag=='link' and a.get('rel')=='canonical': self.canon.append(a.get('href'))
        if tag=='h1': self.h1+=1
        if tag=='a' and a.get('href'): self.links.append(a['href'])
        if tag=='script' and a.get('type')=='application/ld+json': self.in_ld=True; self.data=''
    def handle_data(self, data):
        if self.in_ld:self.data+=data
    def handle_endtag(self, tag):
        if tag=='script' and self.in_ld:
            self.ld.append(json.loads(self.data)); self.in_ld=False

root='https://pearlinglim.com'; out=Path('out'); pages=json.loads(Path('content/discovery.json').read_text())
errors=[]; rows=[]; paths={p['path'] for p in pages}
def require(ok,message):
    if not ok: errors.append(message)
policy=json.loads(Path('content/discovery-policy.json').read_text())
for file in Path('app').rglob('page.tsx'):
    relative=file.parent.relative_to('app').as_posix()
    if '[' in relative:
        pattern='^/'+('/'.join('[a-z0-9-]+' if segment.startswith('[') else re.escape(segment) for segment in relative.split('/')))+'/$'
        require(any(re.match(pattern,path) for path in paths),f'Unclassified dynamic route {relative}: register its public exports or explicitly extend the exclusion policy')
        continue
    route='/' if relative=='.' else '/'+relative+'/'
    require(route in paths or route in policy['excludedNextRoutes'],f'Unclassified route {route}: register public metadata or document its exclusion')
for entry in pages:
    path=entry['path']; file=out/path.lstrip('/')/'index.html'
    require(file.exists(),f'{path}: missing export')
    if not file.exists():continue
    text=file.read_text(); p=Page(text)
    require(p.canon==[root+path],f'{path}: canonical missing, duplicated or wrong: {p.canon}')
    require(len(p.meta.get('description',[]))==1,f'{path}: missing/duplicate description')
    require('noindex' not in ' '.join(p.meta.get('robots',[])),f'{path}: public resource is noindex')
    require(p.lang=='en',f'{path}: expected English document language')
    # This phase preserves the existing page body, including /stalk's original heading structure.
    if path!='/stalk/':require(p.h1==1,f'{path}: expected one h1, found {p.h1}')
    require(p.meta.get('og:url')==[root+path],f'{path}: incorrect Open Graph URL')
    require(bool(p.meta.get('og:image')),f'{path}: social preview missing')
    require(bool(p.ld),f'{path}: structured data missing')
    for href in p.links:
        local=href[len(root):] if href.startswith(root+'/') else href
        local=local.split('#')[0].split('?')[0]
        if local.startswith('/') and not local.startswith('//'):
            dest=out/local.lstrip('/')
            require(dest.is_file() or (dest/'index.html').is_file(),f'{path}: broken local link {href}')
    rows.append({'path':path,'html_bytes':file.stat().st_size,'canonical':p.canon,'h1':p.h1,'json_ld_blocks':len(p.ld)})
sitemap=ET.parse(out/'sitemap.xml'); actual={n.text for n in sitemap.iter() if n.tag.endswith('}loc')}
require(actual=={root+p for p in paths},'Sitemap differs from reviewed public registry')
require(not any(n.tag.endswith('}lastmod') for n in sitemap.iter()),'Do not invent sitemap modification dates')
ET.parse(out/'feed.xml')
directory=json.loads((out/'public-resources.json').read_text())
require({p['url'] for p in directory['resources']}==actual,'JSON resource directory differs from sitemap')
llms=(out/'llms.txt').read_text()
require(all(root+p in llms for p in paths),'llms directory is incomplete')
require(not re.search(r'workers\.dev|supabase|signature=|token=|/privatematter/(?:read|studio|access)|/thanks/',llms),'Private endpoint in llms')
thanks=Page((out/'thanks/index.html').read_text())
require('noindex' in ' '.join(thanks.meta.get('robots',[])),'Thank-you page must be noindex')
alias=Page((out/'lady-in-shore/index.html').read_text())
require(alias.canon==[root+'/about/'],'Biography alias must canonicalize to /about/')
robots=(out/'robots.txt').read_text().strip()
require(robots=='User-Agent: *\nAllow: /\n\nSitemap: https://pearlinglim.com/sitemap.xml','Crawler/training policy changed: explicit review required')
# Block accidental source/data export without inspecting or fetching member material.
bad=[]
for f in out.rglob('*'):
    if f.is_file() and (f.suffix in ('.sql','.sqlite','.db','.tar','.gz','.env','.map') or f.name.startswith('.env') or f.name in ('wrangler.jsonc','wrangler.toml')): bad.append(str(f))
require(not bad,f'Sensitive build artifacts: {bad}')
Path('work').mkdir(exist_ok=True)
Path('work/discovery-results.json').write_text(json.dumps({'pages':rows,'errors':errors},indent=2)+'\n')
if errors:
    print('\n'.join(errors));sys.exit(1)
print(f'PASS: {len(rows)} public pages; metadata, canonicals, headings, JSON-LD, links, sitemap, RSS, robots policy and export boundaries.')
