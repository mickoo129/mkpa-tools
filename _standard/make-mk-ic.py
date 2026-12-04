# 產生 mkpa.css 入面嘅 .mk-ic-* 細 icon（Tabler Icons，MIT 授權）
# 用法：npm pack @tabler/icons@3 && tar xzf tabler-icons-*.tgz，喺同一個 folder 跑 python3 make-mk-ic.py > icons.css，
# 再將輸出貼入 mkpa.css「細 icon」一段（取代舊嘅 .mk-ic-* 行）。加 icon 就喺 NAMES 加 Tabler 名。
import re,urllib.parse,os,sys
NAMES="""first-aid-kit heartbeat users-group bandage cash pig-money trending-up trending-down ribbon-health circle-plus route shield-check search cloud-storm bucket triangle target trophy building-bank gift receipt scale world chart-bar circle-check coins home cake id wallet map-pin hourglass list-details bulb calculator chart-pie calendar building sort-descending table pin info-circle ambulance building-hospital stethoscope briefcase shopping-cart thumb-up chart-line""".split()
out=[]
for n in NAMES:
    p=f'package/icons/outline/{n}.svg'
    if not os.path.exists(p): print('MISSING',n,file=sys.stderr);continue
    s=open(p).read()
    paths=re.findall(r'<(path|circle|rect|line|polyline|ellipse)([^>]*)/>',s)
    body=''.join(f'<{t}{a.strip() and " "+re.sub(r"\s+"," ",a.strip())}/>' for t,a in paths if 'stroke="none"' not in a)
    svg=f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>{body.replace(chr(34),chr(39))}</svg>"
    uri="data:image/svg+xml,"+urllib.parse.quote(svg,safe="/:=' ,.-")
    out.append(f'.mk-ic-{n}{{--i:url("{uri}")}}')
print('\n'.join(out))
