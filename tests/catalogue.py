"""Responsive catalogue acceptance tests. Run against an isolated local static export only.
Requires Python with Playwright and a locally installed Chrome for headless testing.
Example from the repo root: py -3 tests/catalogue.py http://127.0.0.1:4186 ../proof
"""
from pathlib import Path
import json, sys
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

base=sys.argv[1].rstrip('/')
assert urlsplit(base).hostname in ('127.0.0.1','localhost') and urlsplit(base).scheme=='http'
out=Path(sys.argv[2])
out.mkdir(parents=True,exist_ok=True)
quick='--quick' in sys.argv
issues=[]; logs=[]; counts={'pages':0,'cards':0,'details':0,'photos':0,'modals':0}

def check(valid,*detail):
    if not valid:
        issues.append([tag,*detail])
        if len(issues)<=20:print(issues[-1],flush=True)

def capture(name):
    page.screenshot(path=out/(tag+'-'+name+'.png'),animations='disabled',timeout=5000)

def visit(path):
    page.goto(base+path,wait_until="domcontentloaded")
    page.wait_for_selector('main',state='attached')
    page.evaluate('document.fonts.ready.then(()=>true)')
    page.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(0))))")
    counts['pages']+=1
    layout(path)

def layout(where):
    problems=page.evaluate("""()=>{
    const result=[],vw=innerWidth;
    if(document.documentElement.scrollWidth>vw+1) result.push('width: '+document.documentElement.scrollWidth);
    for (const el of document.querySelectorAll('main a, button, h1, h2, h3, p, dt, dd, select, textarea, header nav, footer a')){
    const b=el.getBoundingClientRect();
    if(!b.width||!b.height||el.closest('[hidden]')||el.closest('dialog:not([open])')) continue;
    if(b.left < -1||b.right>vw+1 || (el.clientWidth && el.scrollWidth>el.clientWidth+3 && el.matches('p,h1,h2,h3,dd,dt,button:not(:has(img))'))) result.push([el.tagName,el.textContent.slice(0,26),Math.round(b.left),Math.round(b.right),el.clientWidth,el.scrollWidth]);
    }return result.slice(0,4)}""")
    check(not problems,where,problems)

def settle():
    page.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(0))))")

def intro(locale,shot):
    root='/'+locale+'/'
    visit(root)
    for sel in ['button[aria-controls=languages]','button[aria-controls=mobile-navigation]']:
        ctl=page.locator(sel)
        if ctl.is_visible():
            ctl.click()
            panel=page.locator('#'+ctl.get_attribute('aria-controls'))
            check(panel.is_visible() and panel.evaluate('el=>el.getBoundingClientRect().bottom<=innerHeight+1'),'header',sel)
            page.keyboard.press('Escape')
            check(not panel.is_visible(),'escape',sel)
    for part in ('spikenard','polo'):
        card=page.locator('article#'+part)
        card.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
        if part=='spikenard' and shot:
            page.evaluate('document.activeElement.blur()')
            capture("home")
        for state in ['image','description']:
            result=card.evaluate("""el=>{let a=el.getBoundingClientRect(),bar=document.querySelector('body>header,header').offsetHeight,problems=[];
            for(const child of el.querySelectorAll('button,a,h3,p,dd,h4')){
                if(child.closest('[hidden]'))continue;
                const b=child.getBoundingClientRect();
                if(b.width && (b.top<a.top-1||b.bottom>a.bottom+1||b.left<a.left-1||b.right>a.right+1)) problems.push(child.tagName+child.textContent.slice(0,12))}
            return {height:a.height,available:innerHeight-bar,problems}}""")
            check(result['height']<=result['available']+1 and not result['problems'],part,state,result)
            card.locator("button.detail").click()
            settle()
            check(card.locator('.card-notes').is_visible()==(state=='image'),part,'notes')
    if shot:
        page.locator('#spikenard button.expand').click();check(page.locator('dialog[open]').is_visible(),'home zoom');page.keyboard.press("Escape")
        for _ in range(3):page.locator('#guide [role=group] button').first.click()
        check(page.locator('#guide a').count()>0,'guide')
    visit(root+'categories/')
    check(page.locator('a[data-theme]').count()==6,'categories')
    if shot:capture('categories')
    visit(root+'products/')
    cards=page.locator('a[data-kind]')
    links=cards.evaluate_all('es=>es.map(e=>e.getAttribute("href"))')
    check(len(set(links))==31,'card count',len(set(links)))
    sizes=cards.evaluate_all("""els=>els.map(el=>{const r=el.getBoundingClientRect(),p=el.querySelector("picture").getBoundingClientRect();
    return [el.getAttribute("href"),Math.round(r.height),+(p.width/p.height).toFixed(2),Math.round(innerHeight-document.querySelector('header').offsetHeight),el.scrollHeight-el.clientHeight]})""")
    for href,h,ratio,available,o in sizes:
        check(h<=available+2 and o<3 and (ratio<=1.19 or height<=530),href,'card',h,ratio,available,o)
    counts['cards']+=len(sizes)
    if shot and width in (390,1440):
        for i in range(len(links)):
            item=cards.nth(i)
            item.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            item.locator('img').evaluate('e=>e.decode()')
            check(item.evaluate("el=>{const b=el.getBoundingClientRect();return b.top>=document.querySelector('header').offsetHeight-1 && b.bottom<=innerHeight+1}"),links[i],'card bounds')
    if shot:
        cards.first.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
        capture('products')
    if shot:
        for name,n in [('polo',7),('shirt',4),('trouser',7),('scent',7),('box',5),('set',1),('new',28),('wear',18),('all',31)]:
            page.locator('#'+name).click()
            page.locator('#'+name+'[aria-current]').wait_for(state='attached')
            check(page.locator('a[data-kind]:visible').count()==n,'filter',name)
        page.locator('#trouser').click()
        page.locator('main button[aria-pressed]').nth(1).click()
        page.locator('[data-cut=trouser] picture[data-worn=true]').first.wait_for()
        check(page.locator('a[data-cut=trouser][href$="#model"]').count()==7,'model links')
        capture('trouser')
    visit(root+'collections/')
    if shot:capture('looks')
    visit(root+'sets/')
    if shot:
        picks=page.locator('#pair select')
        for i,value in enumerate(['incir','orman','avlu']):picks.nth(i).select_option(value)
        check(page.locator('#pair img').count()==3 and 'Avlu' in page.locator('#pair a[href^="mailto"]').get_attribute('href'),'pair')
        layout('pair')
    return links

def detail(href,shot,allPhotos):
    visit(href)
    container=page.locator("#model")
    thumbs=container.locator('button[aria-pressed]')
    count=thumbs.count()
    counts['details']+=1
    check(count in (3,4,6),href,'gallery count',count)
    first=container.locator('button[aria-haspopup="dialog"]')
    first.locator('img').evaluate('e=>e.decode()')
    rect=container.evaluate("""el=>{const r=el.getBoundingClientRect(),pic=el.querySelector('picture').getBoundingClientRect();return [Math.round(r.height),Math.round(innerHeight-document.querySelector('header').offsetHeight),Math.round(pic.width),Math.round(pic.height)]}""")
    check(rect[0]<=rect[1]+1 and min(rect[2:])>95,href,'gallery',rect)
    if shot:capture(href.strip('/').split('/')[-1])
    if height<=600 and width>=520:
        check(container.evaluate("e=>e.getBoundingClientRect().bottom<=innerHeight+1"),href,'initial gallery bottom')
    if not allPhotos:return
    srcs=set()
    for n in range(count):
        thumbs.nth(n).click()
        page.wait_for_function("n=>document.querySelectorAll('#model button[aria-pressed]')[n].getAttribute('aria-pressed')==='true'",arg=n)
        img=first.locator("img")
        img.evaluate("e=>e.decode()")
        srcs.add(img.get_attribute('src'))
        counts['photos']+=1
    check(len(srcs)==count,href,'unique')
    first.click()
    modal=page.locator('dialog[open]');modal.wait_for()
    modal.locator('img').evaluate("e=>e.decode()")
    page.keyboard.press('ArrowRight')
    page.wait_for_function("()=>document.querySelector('#model button[aria-pressed]').getAttribute('aria-pressed')==='true'")
    modal.locator('button').nth(1).click()
    check(modal.locator('[data-zoomed=true]').count()==1,href,'zoom')
    page.keyboard.press('Shift+ArrowRight')
    check(modal.locator('[data-zoomed=true]').count()==1,href,'shift-pan')
    page.keyboard.press('Escape');modal.wait_for(state='hidden')
    counts['modals']+=1
    if shot:
        page.locator('main summary').first.click()
        page.locator('textarea').fill("NARD & Çiçek")
        check("%26" in page.locator('main a[href^="mailto:"]').first.get_attribute('href'),href,'note')
        layout(href+' note')

def run(browser,width,height,locale,deep=False):
    global page,tag
    tag=f"{locale}-{width}x{height}"
    print(tag,flush=True)
    ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=width<701 or height<530,has_touch=width<701 or height<530,reduced_motion="reduce")
    page=ctx.new_page()
    page.set_default_timeout(7000)
    page.on('pageerror',lambda e: logs.append([tag,str(e)[:180]]))
    page.on('console',lambda m: logs.append([tag,m.text[:160]]) if m.type=='error' else None)
    page.on('requestfailed',lambda r: logs.append([tag,r.url,r.failure]) if 'ERR_ABORTED' not in (r.failure or '') else None)
    page.on('response',lambda r: logs.append([tag,r.status,r.url]) if r.status>=400 else None)
    try:
        shot=locale=='tr' and (width in (390,1440,568,640))
        links=intro(locale,shot)
        for href in links:
            slug=href.split('/')[-2]
            if not deep and slug not in ('orman','incir','tas','kemer','sovereign','murekkep'):continue
            detail(href,shot and slug in ('orman','incir','tas','kemer'),deep)
    except Exception as exc:
        capture("failure");check(False,page.url,str(exc)[:450])
    finally:
        ctx.close()
        (out/'results.json').write_text(json.dumps(dict(counts=counts,issues=issues,errors=logs),ensure_ascii=False,indent=1),encoding='utf8')

with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome', headless=True)
    print('headless test version',browser.version,flush=True)
    widths=[(390,844),(1440,900),(320,568),(568,320),(640,531),(844,390),(768,1024),(1024,768),(1366,768)]
    widths.extend([(667,375),(810,540),(360,640),(430,932),(1280,720),(812,375),(1920,1080)])
    if '--matrix' in sys.argv:widths=widths[2:]
    if '--phone' in sys.argv:widths=[(390,844)]
    if '--desktop' in sys.argv:widths=[(1440,900)]
    for width,height in widths:
        run(browser,width,height,'tr',not quick and width in [390,1440])
    if not quick and not any(a in sys.argv for a in ('--phone','--desktop')):
        for locale in ['en','de','fr']:
            for width,height in [(320,568),(844,390),(1440,900)]:run(browser,width,height,locale)
    browser.close()
    print(counts,len(issues),'issues',len(logs),'errors',logs[:2])
sys.exit(int(bool(issues or logs)))
