"""Assemble the static site: src/pages/*.html + partials -> site/ (deploy the site/ folder as-is)."""
import re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC, OUT = ROOT / "src", ROOT / "site"
NAV = ["home", "work", "services", "about", "contact"]

def meta(page, key, default=""):
    m = re.search(r"<!--@" + key + r":\s*(.*?)-->", page)
    return m.group(1).strip() if m else default

def build():
    OUT.mkdir(exist_ok=True)
    head, header, footer = (SRC / "_head.html").read_text("utf8"), (SRC / "_header.html").read_text("utf8"), (SRC / "_footer.html").read_text("utf8")
    for p in sorted((SRC / "pages").glob("*.html")):
        page = p.read_text("utf8")
        nav = meta(page, "nav")
        h = header
        for n in NAV:
            h = h.replace("{{cur:%s}}" % n, ' aria-current="page"' if n == nav else "")
        path = "" if p.name == "index.html" else p.name
        hd = (head.replace("{{title}}", meta(page, "title")).replace("{{desc}}", meta(page, "desc"))
                  .replace("{{path}}", path).replace("{{body}}", meta(page, "body"))
                  .replace("{{extra_head}}", meta(page, "head")))
        body = re.sub(r"<!--@\w+:.*?-->\n?", "", page).replace("{{form}}", (SRC / "_form.html").read_text("utf8"))
        (OUT / p.name).write_text(hd + h + body + footer, "utf8")
        print("built", p.name)
    for f in ["site.css", "site.js", "machine.js"]:
        shutil.copy(SRC / f, OUT / f)
    shutil.copytree(SRC / "vendor", OUT / "vendor", dirs_exist_ok=True)
    if (ROOT / "assets").exists():
        shutil.copytree(ROOT / "assets", OUT / "assets", dirs_exist_ok=True)
    for f in ["robots.txt", "sitemap.xml"]:
        if (SRC / f).exists(): shutil.copy(SRC / f, OUT / f)

if __name__ == "__main__":
    build()
