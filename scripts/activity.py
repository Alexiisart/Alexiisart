"""Public GitHub data only. No credentials required."""
import json
from urllib.request import Request, urlopen
import os
from pathlib import Path
from html import escape

def github(url, timeout):
    request = Request(url)
    if os.getenv("GITHUB_ACTIONS") == "true":
        request.add_header("Authorization", "Bearer " + os.environ["GH_TOKEN"])
    return urlopen(request, timeout=timeout)

def api(path):
    with github('https://api.github.com/repos/Alexiisart/' + path,timeout=25) as r:
        return json.load(r)

def project(repo, label, branch):
    commit = api(f'{repo}/commits/{branch}')
    tree = api(f'{repo}/git/trees/{commit["sha"]}?recursive=1')
    if tree['truncated']:
        raise ValueError('Incomplete tree')
    files = [x['path'] for x in tree['tree'] if x['type']=='blob' and x['path'].endswith('.ts')]
    releases = api(repo+'/releases?per_page=1')
    tag = releases[0]['tag_name'][:12] if releases else ''
    return label, len(files), commit['commit']['committer']['date'][:10], tag

def corner_css():
    # Keep the visible radius near 16 px as GitHub scales the SVG.
    rules = []
    width = 240
    while width < 2000:
        start = int(width / 1.022 + 0.5)
        rules.append(f'@media(min-width:{start}px){{#corners16{{rx:{920*16/width:.3f}px}}}}')
        width = int(width * 1.045 + 0.5)
    return ''.join(rules)

def render(data, en):
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="920" height="246" viewBox="0 0 920 246"><style>' + corner_css() + '</style><rect id="corners16" width="920" height="246" rx="26.910" fill="#062d28"/><g font-family="Arial,sans-serif" fill="#c4ead0">']
    def line(x,y,size,s):
        parts.append(f'<text x="{x}" y="{y}" font-size="{size}">{escape(str(s))}</text>')
    line(38,46,19,'PUBLIC CODE' if en else 'CÓDIGO PÚBLICO')
    line(310,46,19,'.ts files' if en else 'Archivos .ts')
    line(548,46,19,'Last commit' if en else 'Último commit')
    line(764,46,19,'Release' if en else 'Versión')
    scale = max(1,max(row[1] for row in data))
    for i,(name,count,date,tag) in enumerate(data):
        y = 119 + i*80
        parts.append(f'<path d="M38 {y-49}h844" stroke="#346154"/>')
        line(38,y,31,name)
        line(310,y,26,count)
        parts.append(f'<rect x="375" y="{y-15}" width="{132*count/scale:.1f}" height="9" rx="4" fill="#91ceaa"/>')
        line(548,y,24,date)
        line(764,y,18,tag or '—')
    Path('assets/activity'+('-en' if en else '')+'.svg').write_text('\n'.join(parts+['</g></svg>']))

if __name__=='__main__':
    data=[project('openiis-ui','OpenIIS UI','master'),project('checklist','Checkliist','main')]
    for en in (False,True):
        render(data,en)

def highlights():
    # Only public metadata. Avoid reflecting user-generated titles in Markdown.
    import re
    with github('https://api.github.com/users/Alexiisart/repos?sort=pushed&per_page=100', timeout=25) as response:
        repos = [r for r in json.load(response) if not r['private'] and not r['fork'] and not r['archived'] and r['name'].lower()!='alexiisart'][:3]
    with github('https://api.github.com/search/issues?q=author:Alexiisart+is:pr+is:merged+is:public&sort=updated&per_page=3',timeout=25) as response:
        pulls=json.load(response)['items']
    rows=[]
    for repo in repos:
        if re.fullmatch(r'[A-Za-z0-9._-]+',repo['name']):
            rows.append(f"[{repo['name']}](https://github.com/Alexiisart/{repo['name']})")
    links=[]
    for pr in pulls:
        url=pr['html_url']
        match=re.fullmatch(r'https://github.com/([A-Za-z0-9._-]+/[A-Za-z0-9._-]+)/pull/(\d+)',url)
        if match:
            links.append(f'[{match[1]} #{match[2]}]({url})')
    for en in (False,True):
        file=Path('README.en.md' if en else 'README.md')
        start,end='<!-- feed -->','<!-- /feed -->'
        before,rest=file.read_text().split(start)
        _,after=rest.split(end)
        items=[]
        if rows:
            items.append(('Recently updated' if en else 'Repositorios recientes')+' · '+' · '.join(rows))
        if links:
            items.append(('Merged pull requests' if en else 'Contribuciones integradas')+' · '+' · '.join(links))
        file.write_text(before+start+'\n\n'+'\n\n'.join(items)+'\n\n'+end+after)

if __name__=='__main__':
    highlights()
