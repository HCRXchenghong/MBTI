"""Generate the MBTI test QR code as SVG and PNG."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent / "pylibs"))

import segno

URL = "https://mbti.hcrx.ltd"
OUT = Path(__file__).resolve().parent.parent / "public" / "qr"
OUT.mkdir(parents=True, exist_ok=True)

qr = segno.make(URL, error="h")

qr.save(
    OUT / "mbti-qr.svg",
    scale=10,
    border=3,
    dark="#101828",
    light="#ffffff",
    title="MBTI 测试二维码",
    xmldecl=True,
)
qr.save(
    OUT / "mbti-qr.png",
    scale=24,
    border=3,
    dark="#101828",
    light="#ffffff",
)
print("URL:", URL)
print("SVG:", OUT / "mbti-qr.svg")
print("PNG:", OUT / "mbti-qr.png")
