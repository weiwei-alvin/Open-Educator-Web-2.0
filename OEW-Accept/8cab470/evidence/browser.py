import json,re
from playwright.sync_api import sync_playwright
H='http://127.0.0.1:4102'; U='/courses/teaching-present-perfect'
OBS="""window.__s=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__s.push([+e.value.toFixed(4),e.hadRecentInput,(e.sources||[]).slice(0,2).map(s=>s.node&&(s.node.className||s.node.nodeName)+'')])}).observe({type:'layout-shift',buffered:true})"""
def new(b,w=1280,h=800,js=True):
    c=b.new_context(viewport={'width':w,'height':h},java_script_enabled=js); p=c.new_page(); p.errs=[]
    p.on('pageerror',lambda e:p.errs.append('PAGE '+str(e)[:200])); p.on('console',lambda m:m.type=='error' and p.errs.append('CON '+m.text[:200]))
    return c,p
fail=0
def ck(n,ok,x=''):
    global fail; fail+=not ok; print('PASS' if ok else 'FAIL',n,x,flush=True)
def path(p): return p.url.replace(H,'')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    print('chrome',b.version)
    print('## CLS (no input, 2.5s after load)')
    for v,port in(('base',4100),('prev',4101),('head',4102)):
        for (w,h) in((1280,800),(390,844)):
            for q in('','?track=mandarin','?track=core'):
                for l in(('zh','en') if v=='head' else('zh',)):
                  for slow in (0,1):
                    r=[]
                    for i in range(3 if not slow else 1):
                        c,p=new(b,w,h); p.add_init_script(OBS)
                        if slow:
                            s=c.new_cdp_session(p); s.send('Network.enable'); s.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':200000,'uploadThroughput':90000}); s.send('Emulation.setCPUThrottlingRate',{'rate':4})
                        p.goto(f'http://127.0.0.1:{port}/{l}{U}/unit-3{q}'); p.wait_for_timeout(2500 if not slow else 5000)
                        s_=p.evaluate('window.__s'); r.append(round(sum(x[0] for x in s_ if not x[1]),4)); ta=p.locator('textarea:visible').count(); ov=p.evaluate('document.documentElement.scrollWidth-innerWidth'); er=len(p.errs); c.close()
                    print(v,l,w,q or '-', 'slow' if slow else 'normal','cls',r,'ta',ta,'ovf',ov,'err',er)
                    if v=='head': ck('CLS=0 '+l+str(w)+q+(' slow' if slow else ''),max(r)==0 and ta==11 and er==0 and ov<=0, '' if max(r)==0 else json.dumps(s_,ensure_ascii=False)[:300])
    print('## No-JS')
    for l in('zh','en'):
      for w in(1280,390):
        c,p=new(b,w,844,js=False); p.goto(f'{H}/{l}{U}/unit-3'); vis=p.locator('main textarea:visible').count(); n=len(p.locator('main').inner_text())
        ck(f'no-js {l} {w}',vis==11,f'visible textareas {vis}, main innerText {n}')
        if l=='zh': p.screenshot(path=f'/home/claude/ev/unit3-nojs-{w}.png')
        c.close()
    print('## F-02 click paths')
    def finish(p):
        for _ in range(40):
            nx=p.locator('main a.btn-primary[href*="/unit-"]')
            if nx.count(): return nx.first
            p.locator('main button.btn-primary, main button[class*=primary]').last.click(); p.wait_for_timeout(120)
        raise Exception('not finished')
    for l in('zh','en'):
      for t in('mandarin','core','evil','english'):
        exp='?track='+t if t in('mandarin','core') else ''
        # direct: academy -> course -> unit-3
        c,p=new(b); p.goto(f'{H}/{l}/academy?track={t}'); p.wait_for_timeout(400)
        p.locator(f'main a.btn-secondary[href^="/{l}{U}"]').first.click(); p.wait_for_url(re.compile(U)); a=path(p); p.wait_for_timeout(400)
        p.locator('main h3 a[href*="unit-3"]').click(); p.wait_for_url(re.compile('unit-3')); p.wait_for_timeout(400)
        ck(f'{l} {t} academy>course>unit-3',a==f'/{l}{U}{exp}' and path(p)==f'/{l}{U}/unit-3{exp}',a+' > '+path(p)); c.close()
        # units chain from course page opened with the raw query
        c,p=new(b); p.goto(f'{H}/{l}{U}?track={t}'); p.wait_for_timeout(500); tr=[path(p)]
        leaks=p.evaluate("[...document.querySelectorAll('a[href*=evil]')].map(a=>a.getAttribute('href'))")
        p.locator('main a.btn-primary').first.click(); p.wait_for_url(re.compile('unit-1')); tr.append(path(p)); p.wait_for_timeout(500)
        finish(p).click(); p.wait_for_url(re.compile('unit-2')); tr.append(path(p)); p.wait_for_timeout(500)
        finish(p).click(); p.wait_for_url(re.compile('unit-3')); tr.append(path(p)); p.wait_for_timeout(500)
        ck(f'{l} {t} course>u1>u2>u3',all(x.split('#')[0].endswith(exp) if exp else '?track' not in x for x in tr[1:]) and not leaks and not p.errs,' > '.join(tr)+f' leaks={leaks} err={p.errs}')
        sel=p.locator('main input[type=radio]:checked, main [aria-pressed=true]').count()
        # back links
        p.locator('main header a').first.click(); p.wait_for_url(re.compile(U+r'(\?|$)')); p.wait_for_timeout(500); k=path(p)
        resume=p.evaluate("[...document.querySelectorAll('[aria-labelledby=resume-title] a')].map(a=>a.getAttribute('href'))")
        ac=p.locator(f'main a[href^="/{l}/academy"]').first.get_attribute('href')
        ck(f'{l} {t} back>course>academy',k==f'/{l}{U}{exp}' and ac==f'/{l}/academy{exp}',k+' ; '+ac)
        print('INFO',l,t,'ResumeCard href',resume); c.close()
        # syllabus
        c,p=new(b); p.goto(f'{H}/{l}/courses/backward-design?track={t}'); p.wait_for_timeout(500); p.locator('main a.btn-secondary[href*=syllabus]').click(); p.wait_for_url(re.compile('syllabus')); s1=path(p); p.wait_for_timeout(500)
        hs=p.evaluate("[...document.querySelectorAll('main a[href*=\"/courses/\"]')].map(a=>a.getAttribute('href'))")
        bad=[x for x in hs if (exp and not x.endswith(exp)) or (not exp and 'track' in x)]
        p.locator(f'main a[href*="{U}"]').click(); p.wait_for_url(re.compile(U)); p.wait_for_timeout(400); p.locator('main h3 a[href*="unit-3"]').click(); p.wait_for_url(re.compile('unit-3')); 
        ck(f'{l} {t} syllabus>taster>unit-3',not bad and path(p)==f'/{l}{U}/unit-3{exp}' and s1.endswith('syllabus'+exp),f'{s1} links={len(hs)} bad={bad} > {path(p)} err={p.errs}'); c.close()
    print('## evil direct on every page: no href carries it')
    for l in('zh','en'):
      for u in(U,U+'/unit-1',U+'/unit-2',U+'/unit-3','/courses/backward-design','/courses/backward-design/syllabus','/courses/backward-design/m0','/courses/backward-design/m8'):
        for t in('evil','history','%22%3E%3Cscript%3E','MANDARIN','evil&track=mandarin'):
          c,p=new(b); p.goto(f'{H}/{l}{u}?track={t}'); p.wait_for_timeout(300)
          hs=p.evaluate("[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>/track=/.test(h))"); ck(f'{l}{u} ?{t}',not hs and not p.errs,str(hs[:3])+str(p.errs)) if hs or p.errs else None; c.close()
    print('evil sweep done (only failures listed)')
    b.close()
print('FAILURES',fail)
