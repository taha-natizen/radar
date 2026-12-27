import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
name=sys.argv[1];stills=[float(a) for a in sys.argv[2:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/google/chrome/chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']);g=b.new_page(viewport={'width':1080,'height':1350})
    g.on('pageerror',lambda e:print('ERR',e));g.goto(f'file://{os.path.dirname(os.path.abspath(__file__))}/{name}.html')
    g.evaluate("async()=>{for(const f of document.fonts)await f.load();if(window.thumbs)thumbs();else if(typeof thumbs!='undefined')thumbs()}")
    g.evaluate('window.ready')
    D=g.evaluate('DUR');sh=lambda t:base64.b64decode(g.evaluate(f"(draw({t}),c.toDataURL('image/jpeg',.95).split(',')[1])"))
    if stills:
        from PIL import Image;import io
        ims=[Image.open(io.BytesIO(sh(t))).resize((432,540)) for t in stills];k=5;o=Image.new('RGB',(432*k,540*((len(ims)+k-1)//k)))
        for i,m in enumerate(ims):o.paste(m,(i%k*432,i//k*540))
        o.save(f'{name}.jpg',quality=88)
    else:
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',f'{name}.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(int(D*30)):f.stdin.write(sh(i/30))
        f.stdin.close();assert f.wait()==0;os.rename(f'{name}.tmp.mp4',f'{name}.v.mp4')
    b.close()
