import json,re
from playwright.sync_api import sync_playwright
U='/courses/teaching-present-perfect'; exec(open('/home/claude/ev/browser.py').read().split('fail=0')[0].split("H='http")[0]) if 0 else None
OBS="""window.__s=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__s.push([+e.value.toFixed(4),e.hadRecentInput])}).observe({type:'layout-shift',buffered:true})"""
P={'base':4100,'prev':4101,'head':4102}
IDB="""async()=>{const out={};for(const d of await indexedDB.databases()){const db=await new Promise((r,j)=>{const q=indexedDB.open(d.name);q.onsuccess=()=>r(q.result);q.onerror=j});for(const s of db.objectStoreNames){out[d.name+'/'+s]=await new Promise(r=>{const q=db.transaction(s).objectStore(s).getAll();q.onsuccess=()=>r(q.result)})}db.close()}return out}"""
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    def new(w=1280,h=800):
        c=b.new_context(viewport={'width':w,'height':h}); return c,c.new_page()
    print('## EN CLS, three versions')
    for u in(U+'/unit-3','/library'):
      for v in P:
        for w,h in((1280,800),(390,844)):
          for slow in(0,1):
            r=[]
            for i in range(3 if not slow else 2):
                c,p=new(w,h); p.add_init_script(OBS)
                if slow:
                    s=c.new_cdp_session(p); s.send('Network.enable'); s.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':200000,'uploadThroughput':90000}); s.send('Emulation.setCPUThrottlingRate',{'rate':4})
                p.goto(f'http://127.0.0.1:{P[v]}/en{u}'); p.wait_for_timeout(5000 if slow else 2500); r.append(round(sum(x[0] for x in p.evaluate('window.__s')),4)); c.close()
            print('en',u.split('/')[-1],v,w,'slow' if slow else 'normal',r,flush=True)
    H='http://127.0.0.1:4102'
    print('## links: every academy/course link with its location')
    for u in(U,'/courses/backward-design/syllabus'):
        c,p=new(); p.goto(f'{H}/zh{u}?track=mandarin'); p.wait_for_timeout(600)
        for x in p.evaluate("[...document.querySelectorAll('a[href*=\"/academy\"],a[href*=\"/courses/\"]')].map(a=>[a.closest('nav')?.getAttribute('aria-label')||(a.closest('main')?'main':'other'),a.textContent.trim().slice(0,24),a.getAttribute('href')])"): print(u.split('/')[-1],x)
        c.close()
    print('## UI back: unit-3 -> course -> "back to academy" click')
    for t in('mandarin','core'):
        c,p=new(); p.goto(f'{H}/zh{U}/unit-3?track={t}'); p.wait_for_timeout(500); p.locator('main header a').first.click(); p.wait_for_url(re.compile(U+r'\?')); p.wait_for_timeout(400)
        l=p.locator(f'a[href="/zh/academy?track={t}"]'); print(t,'count',l.count()); l.first.click(); p.wait_for_url(re.compile('academy')); print(t,p.url.replace(H,'')); c.close()
    print('## ResumeCard click after finishing units 1-2 is covered in browser.txt (INFO lines); visible label:')
    print('## typing before hydration (scripts delayed 2s)')
    for v in P:
        c,p=new(); 
        def slowjs(route):
            import time; time.sleep(0.15); route.continue_()
        p.route('**/*.js*',slowjs); p.goto(f'http://127.0.0.1:{P[v]}/zh{U}/unit-3?track=mandarin',wait_until='commit')
        try:
            p.wait_for_selector('#field-topic',timeout=1500,state='attached'); p.locator('#field-topic').evaluate("e=>{e.focus();e.__mark=1}"); p.keyboard.type('水合前輸入'); a=p.locator('#field-topic').input_value(); p.wait_for_timeout(5000)
            print(v,'before',a,'| after',p.locator('#field-topic').input_value()[:30],'| same node',p.locator('#field-topic').evaluate('e=>!!e.__mark'),'| focus kept',p.evaluate("document.activeElement.id"))
        except Exception as e: print(v,'n/a',str(e)[:80])
        c.close()
    print('## draft protection across ?track= on head')
    c,p=new(); errs=[]; p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto(f'{H}/zh{U}/unit-3?track=mandarin'); p.wait_for_timeout(1500); p.locator('#field-topic').fill('我的主題XYZ'); p.locator('#field-prediction').fill('預測ABC'); p.wait_for_timeout(1200); d0=p.evaluate(IDB); 
    for q in('?track=core','','?track=evil','?track=mandarin'):
        p.goto(f'{H}/zh{U}/unit-3{q}'); p.wait_for_timeout(1500); d=p.evaluate(IDB); sc=lambda x:re.sub(r'"updated_at": ?"[^"]*"|\\"updated_at\\":\\"[^"]*\\"','',json.dumps(x,ensure_ascii=False)); print(q or '-',p.locator('#field-topic').input_value(),p.locator('#field-prediction').input_value(),'store identical except updated_at',sc(d)==sc(d0))
    print('pageerrors',errs); c.close()
    print('## untouched page: does a record appear (X-01), base vs head')
    for v in P:
        c,p=new(); p.goto(f'http://127.0.0.1:{P[v]}/zh{U}/unit-3'); p.wait_for_timeout(2500); s=json.dumps(p.evaluate(IDB),ensure_ascii=False); print(v,'records' if 'sheet' in s else 'none',len(s)); c.close()
    b.close()
