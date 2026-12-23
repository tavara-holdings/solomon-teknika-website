#!/usr/bin/env python3
"""Collects the public text of this site into api/_knowledge.js, the only facts NIKA may use. Run after any change to index.html or llms.txt."""
import html, json, re, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
def text(p):
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'<(script|style|nav|footer|form|svg|head)\b.*?</\1>', ' ', s, flags=re.S | re.I)
    s = re.sub(r'<!--.*?-->', ' ', s, flags=re.S)
    return ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split())
body = '# Site index\n' + open('llms.txt', encoding='utf-8').read() + '\n\n# Page /\n' + text('index.html') + '\n\n# Page /privacy.html\n' + text('privacy.html')
open('api/_knowledge.js', 'w', encoding='utf-8').write('// Built by tools/build_knowledge.py. Do not edit.\nexport default ' + json.dumps(body, ensure_ascii=False) + ';\n')
print('knowledge characters:', len(body))
