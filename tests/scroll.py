"""Local-only exercise of scroll pacing, image downloads and swipe handlers."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import json,sys
base=sys.argv[1].rstrip('/')
assert urlsplit(base).hostname in ('localhost','127.0.0.1')
out=Path(sys.argv[2])
out.mkdir(parents=True,exist_ok=True)
report=[]

with sync_playwright() as playwright:
    browser=playwright.chromium.launch(channel='chrome',headless=True)
    for width,height in ((390,844),(1440,900)):
        mobile=width<640
        for slug in ['','products/','orman/#model','tas/']:
            context=browser.new_context(viewport={'width':width,'height':height},has_touch=mobile,is_mobile=mobile,reduced_motion='no-preference')
            page=context.new_page()
            page.set_default_timeout(9000)
            page.add_init_script("""window.large=[];window.shifts=[];window.paint=[];
                new PerformanceObserver(l=>large.push(...l.getEntries().map(e=>[e.startTime,e.duration]))).observe({type:'longtask',buffered:true});
                new PerformanceObserver(l=>shifts.push(...l.getEntries().filter(e=>!e.hadRecentInput).map(e=>e.value))).observe({type:'layout-shift',buffered:true});
                new PerformanceObserver(l=>paint.push(...l.getEntries().map(e=>e.startTime))).observe({type:'largest-contentful-paint',buffered:true});
                """)
            page.goto(base+'/tr/'+slug,wait_until='load')
            page.evaluate("document.fonts.ready.then(()=>1)")
            page.wait_for_timeout(450)
            if not slug:
                assert page.locator('.signature').get_attribute('data-motion')==('still' if mobile else 'running')
            if '#model' in slug:
                assert page.locator('#model picture img').get_attribute('src').endswith('-model.webp')
                page.screenshot(path=out/f'{width}-model.png',animations='disabled')
            if slug=='tas/' and mobile:
                btn=page.locator('button[aria-haspopup="dialog"]').first
                btn.dispatch_event('touchstart',{'touches':[{'identifier':1,'clientX':240,'clientY':220}]})
                btn.dispatch_event('touchend',{'changedTouches':[{'identifier':1,'clientX':60,'clientY':220}]})
                page.wait_for_function("document.querySelectorAll('#model button[aria-pressed]')[1].getAttribute('aria-pressed')==='true'")
                assert page.locator('dialog[open]').count()==0
            result=page.evaluate("""async()=>{
                    const ticks=[],start=performance.now(),h=document.documentElement.scrollHeight-innerHeight;
                    const before=performance.getEntriesByType("resource").filter(e=>e.name.includes('.webp')).map(e=>[new URL(e.name).pathname,e.encodedBodySize]);
                    for(let i=0;i<=90;i++){
                            const t=await new Promise(requestAnimationFrame);
                            ticks.push(t);window.scrollTo({top:Math.min(h,innerHeight*3.5)*i/90,behavior:'instant'});
                    }
                    await new Promise(r=>setTimeout(r,120));
                    const samples=ticks.slice(1).map((v,i)=>v-ticks[i]).sort((a,b)=>a-b);
                    return {p95:+samples[85].toFixed(1),max:+samples[89].toFixed(1),over50:samples.filter(n=>n>50.1).length,scrollLongTasks:large.filter(([s])=>s>start).length,initLongTasks:large.filter(([s])=>s<=start).length,images:before,layoutShift:+shifts.reduce((a,b)=>a+b,0).toFixed(4),lcp:paint.at(-1),imageKiB:Math.round(before.reduce((v,e)=>v+e[1],0)/1024)}
            }""")
            report.append(dict(width=width,path=slug,**result))
            print(width,slug,{k:v for k,v in result.items() if k!='images'},flush=True)
            context.close()
    browser.close()
(out/'scroll.json').write_text(json.dumps(report,indent=2),encoding='utf8')
