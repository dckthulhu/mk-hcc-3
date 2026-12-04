"""Validate the current NEW_MK_Harambee base without changing its files."""
from collections import Counter
from hashlib import sha256
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT / "index.html"] + [
    page for folder in ("about", "services", "team", "contact", "subscribe")
    for page in (ROOT / folder).glob("*.html")
]
VOID = set("area base br col embed hr img input link meta param source track wbr".split())
CSS_URL = re.compile(r"url\(\s*(?:'([^']*)'|\"([^\"]*)\"|([^)]*))\s*\)", re.I)


def local_target(value, referring_file):
    parsed = urlsplit(value)
    if not value or parsed.scheme or value.startswith("//"):
        return None
    target = referring_file.parent / unquote(parsed.path) if parsed.path else referring_file
    target = target.resolve()
    assert target.is_file(), f"{referring_file.relative_to(ROOT)}: missing {value}"
    return target


def css_targets(text, referring_file):
    return [
        local_target(next(part for part in match.groups() if part is not None).strip(), referring_file)
        for match in CSS_URL.finditer(text)
    ]


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.elements = []
        self.stack = []
        self.feed(text)
        assert not self.stack, f"Unclosed elements: {self.stack}"

    def handle_starttag(self, tag, attrs):
        assert len(attrs) == len(dict(attrs)), f"Duplicate attributes on {tag}"
        self.elements.append((tag, dict(attrs)))
        if tag not in VOID:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))

    def handle_endtag(self, tag):
        assert self.stack and self.stack[-1] == tag, f"Unexpected closing tag {tag}"
        self.stack.pop()


references = 0
for path in PAGES:
    source = path.read_text(encoding="utf-8")
    page = Page(source)
    ids = [a["id"] for _, a in page.elements if "id" in a]
    assert len(ids) == len(set(ids)), f"{path}: duplicate IDs"
    assert sum(t == "h1" for t, _ in page.elements) == 1, path
    assert "assets/css/site-updates.css" in source, path
    assert "The Collective Tapestry</span>" not in source, path
    for tag, attrs in page.elements:
        if tag == "img":
            assert "alt" in attrs, f"{path}: missing alternative"
            assert attrs["alt"] or attrs.get("loading") == "lazy", path
        references += sum(target is not None for target in css_targets(attrs.get("style", ""), path))
        for key in ("href", "src"):
            value = attrs.get(key, "")
            target = local_target(value, path)
            if target is None:
                continue
            parsed = urlsplit(value)
            if parsed.fragment:
                target_page = Page(target.read_text(encoding="utf-8"))
                assert parsed.fragment in [a.get("id") for _, a in target_page.elements], value
            references += 1

home_source = (ROOT / "index.html").read_text(encoding="utf-8")
home = Page(home_source)
team = Page((ROOT / "team/index.html").read_text(encoding="utf-8"))
expected_team = ["monica", "melanie", "michaela", "justin", "jo", "diren", "nancy", "vish"]
assert [a["data-member"] for _, a in home.elements if "data-member" in a] == expected_team
assert [a["data-team-member"] for _, a in team.elements if "data-team-member" in a] == expected_team[1:]

slots = re.findall(
    r'<div class="marquee-item[^"]*"([^>]*)>(.*?)</div>', home_source)
primary = [markup for attrs, markup in slots if 'aria-hidden="true"' not in attrs]
copies = [markup for attrs, markup in slots if 'aria-hidden="true"' in attrs]
assert len(primary) == len(copies) == 42
for content, duplicate in zip(primary, copies):
    assert re.sub(r' alt="[^"]*"', ' alt=""', content) == duplicate
assert sum("Gundaring" in slot and "Aboriginal Corporation" in slot
           and "ORIC Reg 9340" in slot for slot in primary) == 1

logos = [ROOT / attrs["src"] for tag, attrs in home.elements
         if tag == "img" and "assets/images/partners/dec-2026/" in attrs.get("src", "")
         and attrs.get("alt")]
assert len(logos) == len(set(logos)) == 41
logo_doc = ROOT / "tmp/updated-details_Dec-2026/Client Logos_08.2026.docx"
with zipfile.ZipFile(logo_doc) as archive:
    supplied = Counter(sha256(archive.read(n)).hexdigest() for n in archive.namelist()
                       if n.startswith("word/media/"))
assert supplied == Counter(sha256(path.read_bytes()).hexdigest() for path in logos)

script = ROOT / "script.js"
dynamic_images = re.findall(r'\bimage:\s*["\']([^"\']+)["\']', script.read_text(encoding="utf-8"))
assert len(dynamic_images) == 10
references += sum(local_target(value, script) is not None for value in dynamic_images)

for path in [ROOT / "style.css", ROOT / "assets/css/site-updates.css", ROOT / "assets/css/no-script.css"]:
    css = path.read_text(encoding="utf-8")
    references += sum(target is not None for target in css_targets(css, path))
    stripped = re.sub(r"/\*.*?\*/|'(?:\\.|[^'])*'|\"(?:\\.|[^\"])*\"", "", css, flags=re.S)
    stack = []
    for char in stripped:
        if char in "{([":
            stack.append(char)
        elif char in "})]":
            assert stack and stack.pop() == {"}": "{", ")": "(", "]": "["}[char], path
    assert not stack, f"{path}: unclosed CSS delimiter"

def normalize(text):
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]*>", " ", text))).strip().lower()

def main_headings(filename, level):
    page = (ROOT / filename).read_text(encoding="utf-8")
    main = page.split("<main", 1)[1].split("</main>", 1)[0]
    return [normalize(value) for value in re.findall(
        rf"<h{level}\b[^>]*>(.*?)</h{level}>", main, re.S)]

assert main_headings("index.html", 1) == [
    "where strategy, people and leadership come together"
]
expected_home_sections = [
    "our partnerships",
    "our focus",
    "our solutions",
    "why harambee",
    "who we work with",
    "social impact",
    "our people",
    "let\u2019s build capability that lasts",
    "connect with us",
]
home_sections = main_headings("index.html", 2)
assert [h for h in home_sections if h in expected_home_sections] == expected_home_sections
for filename in ("index.html", "services/index.html"):
    headings = main_headings(filename, 3)
    assert all(title in headings for title in (
        "strategic hr", "organisational development",
        "leadership & team development and facilitation", "coaching",
    )), f"{filename}: missing solution area heading"

protected_service_headings = {
    "services/leadership-development-coaching.html": ["Coaching", "Signature Offerings", "Team Coaching at Harambee"],
    "services/strategic-human-resources.html": ["From HR Function to Strategic Advantage", "HR That Humanises Work"],
    "services/organisational-development.html": ["Designing Organisations That Actually Work", "Signature Offerings"],
    "services/first-nations-entrepreneurs.html": ["Building Bridges to Success"],
}
for filename, expected in protected_service_headings.items():
    headings = main_headings(filename, 2) + main_headings(filename, 3)
    assert all(normalize(title) in headings for title in expected), filename

print(f"PASS: {len(PAGES)} pages, valid nesting/IDs, {references} local references.")
print("PASS: 41 supplied logos plus Gundaring, with matching decorative loop copies.")
print("PASS: eight team members in priority order and the expected service headings.")
print("PASS: restored homepage sections and four solution headings.")
print("PASS: shared CSS delimiter checks. Browser layout and real pointer checks remain separate.")
