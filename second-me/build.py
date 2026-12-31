# Puts the font inside the page, so it needs nothing from other sites.
import base64,pathlib,sys
here=pathlib.Path(__file__).parent
css=''.join("@font-face{font-family:Atk;font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(w,base64.b64encode((here/f'font-{w}.woff2').read_bytes()).decode()) for w in (400,700,800))
(here/'index.html').write_text((here/'src.html').read_text().replace('/*FONTS*/',css))
