import re
from playwright.sync_api import sync_playwright
U='/courses/teaching-present-perfect'; H='http://127.0.0.1:4102'
OBS="""window.__s=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.__s+=e.value}).observe({type:'layout-shift',buffered:true})"""
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for v,port in(('base',4100),('head',4102)):
      for bl in(0,1):
        c=b.new_context(viewport={'width':1280,'height':800}); p=c.new_page(); p.add_init_script(OBS)
        if bl: p.route('**/*.woff2',lambda r:r.abort())
        p.goto(f'http://127.0.0.1:{port}/en{U}/unit-3'); p.wait_for_timeout(2500); print('en CLS',v,'fonts blocked' if bl else 'fonts on',round(p.evaluate('window.__s'),4)); c.close()
    for t in('mandarin','core'):
        c=b.new_context(viewport={'width':1280,'height':800}); p=c.new_page(); p.goto(f'{H}/zh{U}?track={t}'); p.wait_for_timeout(500)
        p.locator('main a.btn-primary').first.click(); p.wait_for_url(re.compile('unit-1')); p.wait_for_timeout(400)
        def fin():
            for _ in range(40):
                n=p.locator('main a.btn-primary[href*="/unit-"]')
                if n.count(): return n.first
                p.locator('main button.btn-primary, main button[class*=primary]').last.click(); p.wait_for_timeout(120)
        fin().click(); p.wait_for_url(re.compile('unit-2')); p.wait_for_timeout(400); fin(); 
        p.locator('main header a').first.click(); p.wait_for_url(re.compile(U+r'\?')); p.wait_for_timeout(500)
        a=p.locator('[aria-labelledby=resume-title] a'); print(t,'course page',p.url.replace(H,''),'| ResumeCard',a.inner_text()); a.click(); p.wait_for_url(re.compile('unit-3')); print(t,'after click',p.url.replace(H,''),'<-- track lost' if 'track' not in p.url else 'kept'); c.close()
        c=b.new_context(); p=c.new_page(); p.goto(f'{H}/zh/courses/backward-design/syllabus?track={t}'); p.wait_for_timeout(400); p.locator('nav a[href$="/courses/backward-design"]').click(); p.wait_for_url(re.compile('backward-design$')); print(t,'breadcrumb syllabus>course',p.url.replace(H,'')); c.close()
    b.close()
