import re,sys
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True); s.m=0; s.skip=0; s.t=[]; s.ta=0; s.f=[]; s.main=0
    def handle_starttag(s,t,a):
        if t=='main': s.m+=1
        if t in('script','style'): s.skip+=1
        if t=='textarea': s.ta+=1; s.main+=s.m>0; s.f.append(dict(a).get('id'))
    def handle_endtag(s,t):
        if t=='main': s.m-=1
        if t in('script','style'): s.skip-=1
    def handle_data(s,d):
        if s.m>0 and not s.skip: s.t.append(d)
for v in('base','prev','head'):
    for l in('zh','en'):
        h=open(f'/home/claude/wt/{v}/.next/server/app/{l}/courses/teaching-present-perfect/unit-3.html',encoding='utf8').read()
        p=P();p.feed(h); t=''.join(p.t)
        open(f'/tmp/{v}-{l}.txt','w').write('\n'.join(x for x in p.t if x.strip()))
        print(v,l,'textarea',p.ta,'(in main',p.main,') mainChars',len(t),'bailout',h.count('BAILOUT_TO_CLIENT_SIDE_RENDERING'),'dupIds',len(p.f)-len(set(p.f)))
        if v=='head': print('  ids',p.f)
