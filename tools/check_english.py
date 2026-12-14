from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import re
import sys

root = Path(__file__).resolve().parents[1]
pages = list((root / "en").rglob("*.html"))
issues = []
class Check(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key not in ("href", "src") or not value:
                continue
            url = urlsplit(value)
            if url.scheme or url.netloc or not url.path:
                continue
            target = (self.path.parent / unquote(url.path)).resolve()
            if not target.exists():
                issues.append(f"{self.path.relative_to(root)}: missing {value}")
for path in pages:
    raw = path.read_text(encoding="utf-8")
    if not re.search(r'<html[^>]+lang=["\']en["\']', raw, re.I):
        issues.append(f"{path}: missing English language")
    if re.search(r"[А-Яа-яЁё]", raw):
        issues.append(f"{path}: Cyrillic text remains")
    Check(path).feed(raw)
for slug in ("oakline", "northfield", "harbor"):
    for name in ("compose.yaml","seed.php","demo.php","setup.sh","theme/index.php","theme/style.css","theme/functions.php","README.md"):
        if not (root/"wordpress"/slug/name).is_file():
            issues.append(f"wordpress/{slug}/{name}: missing")
print(f"Checked {len(pages)} English HTML files and WordPress source file presence.")
for issue in issues:
    print(issue)
sys.exit(bool(issues))
