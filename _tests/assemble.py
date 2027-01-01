"""Inline the calculator modules and pin their exact hashes. Run from Pages after source changes."""
from pathlib import Path
from hashlib import sha256
import re
from base64 import b64encode


def build(directory, core=None, entry=None):
    root = Path(directory)
    html = root / "index.html"
    page = html.read_text(encoding="utf8")
    if entry:
        library = Path(core).read_text(encoding="utf8").replace("export ", "")
        code = (root / entry).read_text(encoding="utf8")
        assert code.startswith("import ") and " from " in code.splitlines()[0]
        script = '<script type="module">\n' + library + '\n' + code.split('\n', 1)[1] + '</script>'
        page, n = re.subn(r'<script type="module"[^>]*>.*?</script>',lambda _:script,page,flags=re.S)
        assert n == 1
    tokens = ["'sha256-" + b64encode(sha256(code.encode()).digest()).decode() + "'"
              for code in re.findall(r'<script[^>]*>(.*?)</script>',page,re.S)]
    page = re.sub(r"script-src [^;]+;", "script-src " + " ".join(tokens) + ";", page)
    html.write_bytes(page.encode())


build(".")
build("paycheck","paycheck/pay.js","main.js")
build("photo","tools/math.js","photo.js")
build("quote","tools/math.js","quote.js")
