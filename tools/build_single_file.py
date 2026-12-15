"""Make one self-contained HTML file (CSS and JS inside) from index.html.
Run from the project folder:  python3 tools/build_single_file.py
Output: Rizeup-prototype.html  (easy to download, share and double-click)."""
import re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")

def css(m):
    return "<style>\n" + (root / m.group(1)).read_text(encoding="utf-8") + "\n</style>"

def js(m):
    code = (root / m.group(1)).read_text(encoding="utf-8").replace("</script", "<\\/script")
    return "<script>\n" + code + "\n</script>"

html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
(root / "Rizeup-prototype.html").write_text(html, encoding="utf-8")
print("Wrote Rizeup-prototype.html", len(html), "bytes")
