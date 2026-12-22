"""入口打包封面和通用加载页。报告脚本、示例数据和资源包在同目录 report/ 下按需加载。"""
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
ASSETS = ROOT / 'assets'

def source(path):
    return (SRC / path).read_text(encoding='utf-8')

def inline(path, mime):
    data = base64.b64encode((ASSETS / path).read_bytes()).decode('ascii')
    return 'data:' + mime + ';base64,' + data

def image(path,mime):
    return path.split('/')[0],inline(path,mime)

def build():
    images = {key: image('carbon/' + key + '.webp', 'image/webp')
              for key in ('sprout', 'grove', 'forest', 'grass')}
    images.update({key: image('companion/' + key + '.webp', 'image/webp')
                   for key in ('suitcase','balloon','cloud','puff','car','wheel','pine','fir')})
    images.update({key: image('total/' + key + '.webp', 'image/webp')
                   for key in ('printer','stock')})
    images.update({key: image('station/' + key + '.webp', 'image/webp')
                   for key in ('dusk','station','lamp-left','lamp-right','pool-left','pool-right',
                               'windows-west','windows-east')})
    images.update({key: image('monthly/' + key + '.webp','image/webp')
                   for key in ('summer-shore','summer-grain','summer-sun','summer-wisp','summer-cloud','summer-tide',
                               'summer-sail','felt-leaf','felt-iris','felt-coral',
                               'spring-land','spring-sun','spring-wisp','spring-cloud','spring-bloom','spring-petal','felt-bud','felt-jade',
                               'autumn-land','autumn-wisp','autumn-cloud','autumn-maple','felt-butter','felt-spice','felt-maple',
                               'winter-land','winter-flake','winter-cloud','winter-wisp','felt-ice','felt-frost')})
    images.update({key: image('highlight/' + key + '.webp','image/webp')
                   for key in ('harbor','harbor-sail')})
    images.update({key: image('member/' + key + '.webp','image/webp')
                   for key in ('member-sky','member-star','member-lining','member-pocket',
                               'saving-sky','saving-pig','saving-coin','saving-cloud','saving-foreground','saving-blink')})
    images['member-face'] = image('member/Top02.jpg', 'image/jpeg')
    for period in ('dawn','day','dusk','night'):
        for suffix in ('','-orbit','-haze'):
            key = 'rhythm-' + period + suffix
            images[key] = image('rhythm/' + key + '.webp','image/webp')
    # 只打包封面实际引用的图层，避免再次带入旧的抽屉标题图。
    shell, rest = source('shell.html').split('<!-- REPORT START -->')
    templates, end = rest.split('<!-- REPORT END -->')
    names = set(re.findall(r'data-src="(cover-[a-z-]+)"', shell))
    cover = {}
    for path in sorted((ASSETS / 'cover').iterdir()):
        key = 'cover-' + path.stem
        if key in names and path.suffix in ('.webp', '.svg'):
            cover[key] = inline('cover/' + path.name,
                'image/svg+xml' if path.suffix == '.svg' else 'image/webp')
    assert names == cover.keys(), '缺少封面素材 ' + str(names - cover.keys())
    cover_css = '\n'.join(source(f) for f in ('shared/base.css','shared/loading.css','cover/page.css'))
    for weight, name in ((400,'Normal'),(600,'Semibold')):
        url = inline('fonts/Cover-' + name + '.woff2', 'font/woff2')
        cover_css += ('\n@font-face{font-family:CoverSans;font-weight:%s;font-display:swap;'
                      'src:url("%s") format("woff2")}' % (weight, url))
    # 加载页是与用户数据无关的固定画面。提前带上精简插画及两份字体，报告继续复用 num。
    art = {name:inline('loading/'+name+'.webp','image/webp')
           for name in ('balloon','puff','cloud','wisp','grain')}
    for family,filename,weight in (('num','digits',400),('LoadingMiSans','Loading-Semibold',600)):
        url=inline('fonts/'+filename+'.woff2','font/woff2')
        glyphs = 'unicode-range:U+002C,U+002E,U+0030-0039,U+0067,U+006B;' if family=='num' else ''
        cover_css += ('\n@font-face{font-family:%s;font-weight:%s;font-display:swap;%s'
                      'src:url("%s") format("woff2")}' % (family,weight,glyphs,url))
    core = '\n'.join(source(f) for f in ('shared/viewport.js','shared/loading.js','shared/preload.js','cover/page.js'))
    html = ((shell+end).replace('/* STYLES */',cover_css)
            .replace('/* COVER IMAGES */',json.dumps(cover))
            .replace('/* SCRIPTS */',core)
            .replace('/* LOADING ART */',json.dumps(art)))

    # 仅授权后请求。样例数据独立于各场景的素材包。
    folder = ROOT / 'report'
    folder.mkdir(exist_ok=True)
    def write_script(name, payload):
        text = "'use strict';\ndocument.currentScript.payload=" + payload + ';\n'
        (folder / (name+'.js')).write_text(text,encoding='utf-8')
    sample = json.dumps(json.loads(source('shared/sample.json')))
    (folder / 'data.json').write_text(sample,encoding='utf-8')
    write_script('data',sample)  # 离线双击 HTML 时，浏览器一般会禁止 fetch 本地 JSON。

    styles = '\n'.join(source(path) for path in ('carbon/page.css','companion/page.css','total/page.css',
        'station/page.css','monthly/page.css','rhythm/page.css','highlight/page.css','member/page.css',
        'personality/page.css','personality/medals.css'))
    groups = {'fonts': []}
    for family,name,opts in (
        ('MiSans','MiSans-Normal',{'weight':'400'}),
        ('MiSans','MiSans-Semibold',{'weight':'600'})):
        groups['fonts'].append(('font',family,inline('fonts/'+name+'.woff2','font/woff2'),opts))
    for path in sorted((ASSETS / 'personality').iterdir()):
        if path.suffix in ('.webp','.svg'):
            images['p9-' + path.stem] = image('personality/'+path.name,
                'image/svg+xml' if path.suffix=='.svg' else 'image/webp')
    for key,(group,url) in images.items():
        groups.setdefault(group,[]).append(('image',key,url))
    for i,url in enumerate(dict.fromkeys(re.findall(r'url\("(data:image/svg\+xml,[^"]+)"\)',styles))):
        group = 'carbon' if url in source('carbon/page.css') else 'monthly'
        groups[group].append(('image','inline-svg-'+str(i),url))
    for name,items in groups.items():
        write_script(name,json.dumps(items))

    modules = ['shared/runtime','shared/digits','carbon/scenes','carbon/meadow','carbon/meadow-gl',
        'carbon/butterfly','carbon/animation','carbon/page',
        'companion/journey','companion/meadow','companion/river','companion/page',
        'total/page','station/page','monthly/page','rhythm/page',
        'highlight/fireworks','highlight/water','highlight/page','member/page',
        'personality/data','personality/medals','personality/page','shared/controls']
    # 加载器只会调用本次请求返回的初始化函数。旧请求超时后迟到也不会注册事件或重复插入模板。
    intro = ('document.head.appendChild(document.createElement("style")).textContent=' + json.dumps(styles)
             + ';\ndocument.body.insertAdjacentHTML("beforeend",' + json.dumps(templates) + ');\n')
    scripts = '\n'.join('// '+key+'\n'+source(key+'.js') for key in modules)
    sizes = {name:(folder / (name+'.js')).stat().st_size for name in groups}
    manifest = json.dumps(dict(groups=list(groups),sizes=sizes,total=sum(map(len,groups.values()))))
    api = 'return {...'+manifest+',start:()=>show(active),replay:()=>show(firstReport,1),resize:sizeReport};'
    write_script('entry','()=>{\n'+intro+scripts+'\n'+api+'\n}')
    assert html.count('data:image/webp;base64,') == sum(v.startswith('data:image/webp;') for v in cover.values()) + len(art)
    assert html.count('data:font/woff2;base64,')==4 and 'data:image/jpeg;' not in html
    (ROOT / 'index.html').write_text(html,encoding='utf-8')

if __name__ == '__main__':
    build()
