import json,re
from playwright.sync_api import sync_playwright
U='/courses/teaching-present-perfect'
GET="""async()=>{const db=await new Promise((r,j)=>{const q=indexedDB.open('oew');q.onsuccess=()=>r(q.result);q.onerror=j});const a=await new Promise(r=>{const q=db.transaction('records').objectStore('records').getAll();q.onsuccess=()=>r(q.result)});db.close();const x=a.find(r=>{try{return Array.isArray(JSON.parse(r.value).records)}catch{return false}});return x?{key:x.key,v:JSON.parse(x.value)}:null}"""
SET="""async([k,v])=>{const db=await new Promise((r,j)=>{const q=indexedDB.open('oew');q.onsuccess=()=>r(q.result);q.onerror=j});await new Promise(r=>{const t=db.transaction('records','readwrite');t.objectStore('records').put({key:k,value:JSON.stringify(v)});t.oncomplete=r});db.close()}"""
OBS="window.__s=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.__s+=e.value}).observe({type:'layout-shift',buffered:true})"
fail=0
def ck(n,ok,x=''):
    global fail; fail+=not ok; print('PASS' if ok else 'FAIL',n,x,flush=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome'); print('chrome',b.version)
    def ctx(w=1280,h=800):
        c=b.new_context(viewport={'width':w,'height':h}); p=c.new_page(); p.errs=[]
        p.on('pageerror',lambda e:p.errs.append(str(e)[:200])); p.on('console',lambda m:m.type=='error' and p.errs.append(m.text[:200])); return c,p
    def finish(p):
        for _ in range(40):
            if p.get_by_role('heading',level=2).count() and p.locator('main a.btn-primary[href*="/unit-"]').count(): return
            p.locator('main button.btn-primary, main button[class*=primary]').last.click(); p.wait_for_timeout(120)
        raise Exception('not finished')
    def units(p,H,l,q):
        p.goto(f'{H}/{l}{U}{q}'); p.wait_for_timeout(500); p.locator('main a.btn-primary').first.click(); p.wait_for_url(re.compile('unit-1')); p.wait_for_timeout(400); finish(p)
        p.locator('main a.btn-primary[href*="unit-2"]').click(); p.wait_for_url(re.compile('unit-2')); p.wait_for_timeout(400); finish(p)
        p.locator('main header a').first.click(); p.wait_for_url(re.compile(U+r'(\?|$)')); p.wait_for_timeout(500)
    card='[aria-labelledby=resume-title] a'
    print('## A. 完成單元一、二 → 回課程頁 → 實點卡片')
    for v,port in(('8cab470(對照)',4201),('444510d',4202)):
        H=f'http://127.0.0.1:{port}'
        for l in('zh','en'):
            for t in('mandarin','core','evil','english',''):
                for (w,h) in ((1280,800),(390,844)) if port==4202 else ((1280,800),):
                    c,p=ctx(w,h); units(p,H,l,f'?track={t}' if t else ''); 
                    if t in('evil','english'): p.goto(f'{H}/{l}{U}?track={t}'); p.wait_for_timeout(500)
                    src=p.url.replace(H,''); a=p.locator(card); lab=a.inner_text(); href=a.get_attribute('href'); ev=p.locator('a[href*=evil]').count(); a.click(); p.wait_for_url(re.compile('unit-3')); p.wait_for_timeout(500)
                    got=p.url.replace(H,''); exp=f'/{l}{U}/unit-3'+(f'?track={t}' if t in('mandarin','core') else '')
                    msg=f'{src} [{lab}] href={href} > {got} evilLinks={ev} errs={p.errs}'
                    if port==4201: print('INFO',v,l,t or '-',msg)
                    else: ck(f'{v} {l} {w} {t or "-"}',got==exp and href==exp and ev==0 and not p.errs,msg)
                    c.close()
    H='http://127.0.0.1:4202'
    print('## B. 既有草稿：current=null（直接改 IndexedDB 佈置）→ 點卡片')
    for t in('mandarin','core','evil'):
        for how in('click','Enter'):
            c,p=ctx(); units(p,H,'zh',''); p.locator(card).click(); p.wait_for_url(re.compile('unit-3')); p.wait_for_timeout(1200)
            p.locator('#field-topic').fill('草稿主題XYZ'); p.wait_for_timeout(1000); s=p.evaluate(GET); did=s['v']['current']; n=len(s['v']['records'])
            p.goto(f'{H}/zh/about'); p.wait_for_timeout(300); s['v']['current']=None; p.evaluate(SET,[s['key'],s['v']])
            p.goto(f'{H}/zh{U}?track={t}'); p.wait_for_timeout(700); b4=p.evaluate(GET)['v']['current']
            a=p.locator(card)
            if how=='click': a.click()
            else: a.focus(); p.keyboard.press('Enter')
            p.wait_for_url(re.compile('unit-3')); p.wait_for_timeout(1500); s2=p.evaluate(GET)['v']; top=p.locator('#field-topic').input_value()
            ex=f'/zh{U}/unit-3'+(f'?track={t}' if t!='evil' else '')
            ck(f'draft {t} {how}',b4 is None and s2['current']==did and top=='草稿主題XYZ' and len(s2['records'])==n and p.url.replace(H,'')==ex and not p.errs,f"current {b4} > {'draftId' if s2['current']==did else s2['current']} records {n}>{len(s2['records'])} topic={top} url={p.url.replace(H,'')} errs={p.errs}")
            c.close()
    c,p=ctx(); units(p,H,'zh',''); p.locator(card).click(); p.wait_for_url(re.compile('unit-3')); p.wait_for_timeout(1200); p.locator('#field-topic').fill('草稿主題XYZ'); p.wait_for_timeout(1000); s=p.evaluate(GET); p.goto(f'{H}/zh/about'); p.wait_for_timeout(300); s['v']['current']=None; p.evaluate(SET,[s['key'],s['v']]); p.goto(f'{H}/zh{U}/unit-3?track=mandarin'); p.wait_for_timeout(1500); s2=p.evaluate(GET)['v']
    print('INFO 負對照：current=null 直接開 unit-3，不點卡片 → topic=',p.locator('#field-topic').input_value(),'records',len(s['v']['records']),'>',len(s2['records'])); c.close()
    print('## C. 兩份草稿、current 指向較舊那份')
    c,p=ctx(); units(p,H,'zh',''); p.locator(card).click(); p.wait_for_url(re.compile('unit-3')); p.wait_for_timeout(1200); p.locator('#field-topic').fill('較舊草稿'); p.wait_for_timeout(1000); s=p.evaluate(GET); old=s['v']['records'][0]; nw=json.loads(json.dumps(old)); nw['id']='second-draft'; nw['sheet']['answers']['topic']='較新草稿'; s['v']['records'].append(nw); p.goto(f'{H}/zh/about'); p.wait_for_timeout(300); p.evaluate(SET,[s['key'],s['v']]); p.goto(f'{H}/zh{U}?track=core'); p.wait_for_timeout(700); p.locator(card).click(); p.wait_for_url(re.compile('unit-3')); p.wait_for_timeout(1000); s2=p.evaluate(GET)['v']
    ck('two drafts keeps older current',s2['current']==old['id'] and p.locator('#field-topic').input_value()=='較舊草稿' and len(s2['records'])==2); 
    print('## D. 卡片的其他使用位置'); 
    for u in('/zh','/zh/portfolio'):
        p.errs.clear(); p.goto(H+u); p.wait_for_timeout(700); hs=p.locator(card).evaluate_all("x=>x.map(a=>a.getAttribute('href'))"); ck('card on '+u,hs==[f'/zh{U}/unit-3'] and not p.errs,str(hs)+str(p.errs))
    c.close()
    print('## E. F-01 回歸抽查')
    for l in('zh','en'):
        c,p=ctx(); p.add_init_script(OBS); p.goto(f'{H}/{l}{U}/unit-3?track=mandarin'); p.wait_for_timeout(2500); cls=round(p.evaluate('window.__s'),4); ck(f'CLS {l} 1280',cls==(0 if l=='zh' else 0.0489),cls); c.close()
    for l in('zh','en'):
        n=open(f'/home/claude/wt/head/.next/server/app/{l}{U}/unit-3.html',encoding='utf8').read().count('<textarea'); ck(f'prerender textarea {l}',n==11,n)
    b.close()
print('FAILURES',fail)
