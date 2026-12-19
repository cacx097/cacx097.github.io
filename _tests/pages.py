"""정적 문서를 읽어 링크, 검색 정보, 화면 문구를 검사에 넘긴다."""
import json
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.stack = []
        self.text = []
        self.title = ""
        self.schema = []
        self.css = ""

    def handle_starttag(self, tag, attrs):
        props = dict(attrs)
        assert len(props) == len(attrs), f"중복 속성 {tag}"
        self.tags.append([tag, props])
        if tag not in {"meta", "link", "img", "br", "hr", "input", "source"}:
            self.stack.append((tag, props))

    def handle_endtag(self, tag):
        assert self.stack.pop()[0] == tag, f"닫는 태그 {tag}"

    def handle_data(self, data):
        if not self.stack or not data.strip():
            return
        tag, props = self.stack[-1]
        if tag == "script":
            if props.get("type") == "application/ld+json":
                self.schema.append(json.loads(data))
        elif tag == "style":
            self.css += data
        elif tag == "title":
            self.title += data
        else:
            self.text.append(data.strip())


pages = {}
for file in Path(".").rglob("*.html"):
    if file.parts[0].startswith(("_", ".")):
        continue
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    page.close()
    assert not page.stack, file
    pages[file.as_posix()] = dict(tags=page.tags, text=page.text, title=page.title,
                                  schema=page.schema, css=page.css)

urls = ElementTree.parse("sitemap.xml").findall("{*}url/{*}loc")
print(json.dumps(dict(pages=pages, urls=[loc.text for loc in urls])))
