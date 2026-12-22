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


if __name__ == '__main__':
    main()
