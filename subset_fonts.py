"""生成移动端中文字体。字符范围与具体页面、接口返回的电站名无关。"""
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DEST = ROOT / 'assets/fonts'

# GB 2312 一级和二级汉字共 6763 字，分别位于 16–55 区和 56–87 区。
def common_hanzi():
    text = ''.join(bytes((row, col)).decode('gb2312', errors='ignore')
                   for row in range(0xB0, 0xF8) for col in range(0xA1, 0xFF))
    assert len(set(text)) == 6763
    return set(text)


# 补入地名、路名、楼盘与园区名中可能出现的额外汉字。
EXTRA = '滘埗邨塱浐鄠塆堃埌塝塅墘堌洺碶甪玥珺璟祎昇喆垚褔赟瑄琇錦悅廣東門灣國際華龍業園區電車樁場廈臺號樓庫層長馬線鐵風開發銀環橋陽'
# 日期、站名等整段文字使用 MiSans 自带的数字，指标数字单独使用 Reddit Sans。
MARKS = (
    '　〇，。！？、：；“”‘’（）《》〈〉【】〔〕「」『』［］｛｝…—–－～·•／＼｜'
    '％＃＆＋＝＠＊＄￥¥€£°℃㎡㎞㎏²³×÷±≤≥≠≈∞→←↑↓↗↘①②③④⑤⑥⑦⑧⑨⑩'
    'ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ０１２３４５６７８９'
)
LATIN = ''.join(chr(c) for c in range(0x20, 0x7F))


def cover_fonts():
    """从常用字库中仅取封面与授权抽屉用字，不在封面加载报告字库。"""
    import re
    from fontTools import subset
    from fontTools.ttLib import TTFont
    template=(ROOT/'src/shell.html').read_text(encoding='utf-8').split('<template id="cover">',1)[1].split('</template>',1)[0]
    chars=set(re.sub(r'<[^>]*>','',template).replace('\n',''))|set('0123456789 ')
    for weight in ('Normal','Semibold'):
        with TTFont(DEST/('MiSans-'+weight+'.woff2'),recalcTimestamp=False) as font:
            opts=subset.Options()
            opts.hinting=False
            keep=subset.Subsetter(options=opts)
            keep.populate(text=''.join(sorted(chars)))
            keep.subset(font)
            assert set(map(ord,chars)) <= set(font.getBestCmap())
            font.flavor='woff2'
            font.save(DEST/('Cover-'+weight+'.woff2'))


def loading_font():
    """单独打包加载提示、百分号和重试文案，确认开启后再请求。"""
    from fontTools import subset
    from fontTools.ttLib import TTFont
    import re
    shell=(ROOT/'src/shell.html').read_text(encoding='utf-8')
    panel=shell.split('<section id="bill-loading"',1)[1].split('</section>',1)[0]
    chars=set(re.findall(r'[一-鿿，%]',panel))|set('报告加载失败，请重试')
    with TTFont(DEST/'MiSans-Semibold.woff2',recalcTimestamp=False) as font:
        opts=subset.Options()
        opts.hinting=False
        keep=subset.Subsetter(options=opts)
        keep.populate(text=''.join(sorted(chars)))
        keep.subset(font)
        assert set(map(ord,chars)) <= set(font.getBestCmap())
        font.flavor='woff2'
        font.save(DEST/'Loading-Semibold.woff2')


def main():
    from fontTools import subset
    from fontTools.ttLib import TTFont
    directory = Path(os.environ.get('MISANS_DIR', Path.home()/'Library/Fonts'))
    base = common_hanzi()
    additional = set(EXTRA + MARKS + LATIN)
    font_files = [directory / ('MiSans-' + w + '.otf') for w in ('Normal','Semibold')]
    available = set(map(ord, base | additional))
    for path in font_files:
        with TTFont(path) as font:
            available.intersection_update(font.getBestCmap())
    missing = base - set(map(chr, available))
    if missing:
        raise ValueError('MiSans 原字体缺少常用字 ' + ''.join(sorted(missing)))
    print('GB 2312:', len(base), 'Total:', len(available),
          'Other unsupported characters:', ''.join(sorted(additional-set(map(chr, available)))))
    for path in font_files:
        out = DEST / (path.stem + '.woff2')
        with TTFont(path, recalcTimestamp=False) as font:
            options = subset.Options()
            options.hinting = False
            options.layout_features = []
            options.drop_tables += ['VORG', 'vhea', 'vmtx', 'BASE']
            selector = subset.Subsetter(options=options)
            selector.populate(unicodes=available)
            selector.subset(font)
            font.flavor = 'woff2'
            font.save(out)
        with TTFont(out) as result:
            if set(result.getBestCmap()) != available or result.flavor != 'woff2':
                raise ValueError('字库校验失败 ' + out.name)
            print(out.name, path.stat().st_size, '->', out.stat().st_size, 'bytes')

    cover_fonts()
    loading_font()


if __name__ == '__main__':
    main()
