"""Regenerate public text formats from the sitemap. Requires beautifulsoup4."""
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from hashlib import sha256
from bs4 import BeautifulSoup, Comment, NavigableString

BASE = 'https://bogdanvuckovic.com/'
NAMES = {'atlas': 'Digital Atlas', 'work': 'Website case studies', 'notes': 'Essays and guides'}
SKILLS = ['portfolio-research','website-brief']


def dump(path, obj):
    Path(path).write_text(json.dumps(obj, indent=2, ensure_ascii=False)+'\n')


def render(node, url):
    """Keep source text and links. Skip decorative and interactive chrome."""
    if isinstance(node, Comment):
        return ''
    if isinstance(node, NavigableString):
        return re.sub(r'\s+', ' ', str(node))
    tag = node.name
    if tag in ('script','style','nav','footer','svg','template','canvas','form','dialog','select','textarea') or node.has_attr('hidden') or node.get('aria-hidden')=='true':
        return ''
    if tag=='label' or (tag=='button' and 'ghost' not in node.get('class',[])):
        return ''
    if tag=='br':
        return ' '
    if tag=='img':
        return node.get('alt','')
    body = ''.join(render(child,url) for child in node.children)
    text = body.strip()
    if not text:
        return ' '
    if tag=='pre' and node.code:
        # Preserve whitespace in copyable examples while normalizing the rest of the page.
        lang = next((cls[9:] for cls in node.code.get('class',[]) if cls.startswith('language-')), '')
        raw = node.code.get_text().strip('\n')
        if lang == 'json':
            json.loads(raw)
        return '\n\n```'+lang+'\n'+raw+'\n```\n\n'
    if tag=='code':
        return chr(96)+text+chr(96)
    if tag=='a' and node.get('href'):
        dest = urljoin(url, node['href'])
        if urlsplit(dest).scheme in ('http','https'):
            label = ' '.join(text.split()).replace('[',r'\[').replace(']',r'\]')
            return f' [{label}]({dest}) '
    if tag in ('h1','h2','h3','h4','h5','h6'):
        return '\n\n'+'#'*int(tag[1])+' '+text+'\n\n'
    if tag in ('b','strong','dt'):
        return f' **{text}** '
    if tag=='li':
        return '\n- '+' '.join(text.split())+'\n'
    if tag in ('p','div','section','article','header','blockquote','figure','figcaption','ul','ol','dl','dd','tr','aside','details','summary'):
        return '\n\n'+text+'\n\n'
    if tag in ('span','small','td','th','cite'):
        return ' '+text+' '
    return body


def build():
    records=[]
    sections={key:[] for key in NAMES}
    for element in ET.parse('sitemap.xml').findall('.//{*}loc'):
        url=element.text
        assert url.startswith(BASE)
        route=url[len(BASE):]
        page=Path(route+'index.html' if url.endswith('/') else route)
        if not page.is_file():
            continue
        assert '..' not in page.parts and page.suffix=='.html'
        soup=BeautifulSoup(page.read_text(), 'html.parser')
        assert soup.main and not soup.select('meta[name="robots"][content*="noindex" i]'), page
        assert soup.select_one('link[rel="canonical"]')['href']==url, page
        target=page.with_suffix('.md')
        # The original essay filename is reserved for an unpublished source document.
        if route=='notes/sell-by-camouflage.html':
            target=Path('notes/when-persuasion-becomes-noise.md')
        alternate=BASE+target.as_posix()
        assert soup.select_one('link[type="text/markdown"]')['href']==alternate, page
        title=soup.title.get_text(strip=True)
        description=soup.select_one('meta[name="description"]')['content']
        data={'title':title, 'description':description, 'canonical':url, 'source':url}
        front=''.join(k+': '+json.dumps(v,ensure_ascii=False)+'\n' for k,v in data.items())
        text=render(soup.main,url)
        chunks=re.split(r'(```[^\n]*\n.*?\n```)',text,flags=re.S)
        for n in range(0,len(chunks),2):
            prose=re.sub(r'[ \t]+',' ',chunks[n])
            prose=re.sub(r' *\n *','\n',prose)
            prose=re.sub(r'\n{3,}','\n\n',prose)
            chunks[n]=re.sub(r' +([.,!?])',r'\1',prose)
        text=''.join(chunks).strip()
        assert text.count('\n# ')+text.startswith('# ')==1 and len(text)>160,page
        target.write_text('---\n'+front+'---\n\n'+text+'\n\n[Original page]('+url+')\n')
        records.append({'@context':'https://schema.org','@id':url,'@type':'WebPage','name':title,
                        'description':description,'url':url,'inLanguage':soup.html.get('lang','en'),'encoding':{
                        '@type':'MediaObject','encodingFormat':'text/markdown','contentUrl':alternate}})
        if page.parts[0] in sections:
            sections[page.parts[0]].append(f'- [{title.split(" · Bogdan")[0]}]({alternate}): {description}')
    for key,rows in sections.items():
        Path(key,'llms.txt').write_text('# '+NAMES[key]+' · Bogdan Vučković\n\n## Reading list\n\n'+'\n'.join(rows)+'\n\n## Related\n\n- [Full site index]('+BASE+'llms.txt): Other sections and author information.\n')
    Path('pages.jsonl').write_text(''.join(json.dumps(r,ensure_ascii=False)+'\n' for r in records))
    entries=[]
    def entry(slug,label,kind,path,desc):
        entries.append(dict(identifier='urn:air:bogdanvuckovic.com:'+slug,displayName=label,
                            type=kind,url=BASE+path,description=desc))
    entry('portfolio','Portfolio and essays','text/plain','llms.txt','Find public cases, writing and experiments by topic.')
    entry('webmcp','Find relevant work','text/html','','Use find_relevant_work to match capabilities, list_docs or search_docs to find a page, and read_page to read the source.')
    entry('pages','Published page descriptions','application/x-ndjson','pages.jsonl','Read one schema.org WebPage per line with links to the original page and its Markdown copy.')
    entry('instructions','Portfolio research instructions','text/markdown','agents.md','When to use the work directory, MCP search and the Digital Atlas, with citation guidance.')
    entry('portfolio-docs:mcp','Portfolio documentation search','application/mcp-server-card+json','mcp/server-card','Search and read published portfolio pages using the read-only MCP server.')
    entry('portfolio-api','Portfolio API','application/vnd.oai.openapi+json','openapi.json','List, search and read public pages using the OpenAPI description.')
    entry('portfolio-guides','API and MCP documentation','text/html','docs/','Try the HTTP sandbox or connect to the MCP server without credentials.')
    entry('portfolio-mcp-guide','MCP server setup','text/html','docs/mcp/','Connect a reader to the portfolio MCP server and verify a source with search_docs and get_page.')
    entry('portfolio-cli','Portfolio CLI and JavaScript SDK','text/html','cli/','Run the CLI or install the Node.js client with TypeScript declarations.')
    skills=[]
    for name in SKILLS:
        path=f'.well-known/agent-skills/{name}/SKILL.md'
        raw=Path(path).read_bytes()
        desc=re.search(r'^description: (.+)$',raw.decode(),re.M)[1]
        skills.append(dict(name=name,description=desc,type='skill-md',url=BASE+path,digest='sha256:'+sha256(raw).hexdigest()))
        entry(name,name.replace('-',' ').title(),'text/markdown',path,desc)
    dump('.well-known/agent-skills/index.json',{'$schema':'https://schemas.agentskills.io/discovery/0.2.0/schema.json','skills':skills})
    host=dict(displayName='Bogdan Vučković',identifier=BASE,documentationUrl=BASE+'llms.md')
    dump('.well-known/ai-catalog.json',{'specVersion':'1.0','host':host,'entries':entries})
    dump('.well-known/ard.json',{'specVersion':'0.91','host':host,'entries':[
        {**e,'trustManifest':{'identity':BASE,'identityType':'https'}} for e in entries]})
    print(f'{len(records)} Markdown pages, {len(entries)} resources, {len(skills)} skills')


if __name__=='__main__':
    build()
