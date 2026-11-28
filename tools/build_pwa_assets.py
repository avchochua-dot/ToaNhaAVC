"""Rebuild the small offline shell after changing entry-point asset URLs.
Usage: python tools/build_pwa_assets.py --version V21.4
Keep the release identifier new for every changed published shell.
"""
import argparse
import json
import re
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--version', required=True)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
html = (root / 'index.html').read_text()
assets = ['./index.html', './schedule/index.html', './manifest.webmanifest',
          './assets/brand/avc-logo.png', './assets/brand/evn-logo.png',
          './icons/icon-192.png', './icons/icon-512.png',
          './icons/icon-maskable-512.png', './icons/apple-touch-icon.png']
assets += re.findall(r'(?:src|href)="((?:\./)?(?:js|css)/[^"<>]+)"', html)
assets = list(dict.fromkeys(assets))
for asset in assets:
    if not (root / asset.split('?')[0]).is_file():
        raise SystemExit('Missing offline shell asset: ' + asset)
text = ('/* Offline app shell; reference drawings are cached only when opened. */\n'
        'self.AVC_PWA_VERSION=' + json.dumps(args.version) + ';\n'
        'self.AVC_PWA_ASSETS=' + json.dumps(assets, ensure_ascii=False, indent=2) + ';\n')
target = root / 'pwa-assets.js'
temp = target.with_suffix('.tmp')
temp.write_text(text)
temp.replace(target)
print(str(len(assets)) + ' shell assets; version ' + args.version)
