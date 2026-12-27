# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Check Folkex listing pages anonymously. This repository tool never submits a plugin."""
from argparse import ArgumentParser
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from urllib.error import URLError
from urllib.request import build_opener, HTTPRedirectHandler, Request

SOURCE = Path(__file__).resolve().parents[1] / "directory" / "openai.json"
BASE = "https://folkex.com"
PAGES = {
    "websiteURL": "/blender-studio",
    "privacyPolicyURL": "/blender-studio/privacy",
    "termsOfServiceURL": "/blender-studio/terms",
    "supportURL": "/contact",
}


class DirectOnly(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        # A login redirect or a catch-all redirect is not proof of a public page.
        return None


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text = []
        self.headings = []
        self.links = []
        self.heading = False
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "head", "template", "nav", "footer"):
            self.skip += 1
        if not self.skip:
            if tag == "h1":
                self.heading = True
            if tag == "a":
                self.links.append(dict(attrs).get("href") or "")

    def handle_endtag(self, tag):
        if tag in ("script", "style", "head", "template", "nav", "footer"):
            self.skip = max(0, self.skip - 1)
        if tag == "h1":
            self.heading = False

    def handle_data(self, data):
        if not self.skip:
            self.text.append(data)
            if self.heading:
                self.headings.append(data)


def check_html(key, html):
    """Match the agreed English pages. Flag copy or localization changes for inspection."""
    page = Page()
    page.feed(html)
    page.close()
    body = " ".join(" ".join(page.text).lower().split())
    heading = " ".join(" ".join(page.headings).lower().split())
    if not heading or re.search(r"\b(404|not found|sign in|log in)\b", heading):
        raise ValueError("Missing or unexpected page heading")
    if key == "supportURL":
        if not any(t in body for t in ("contact", "enquiry", "talk", "support")):
            raise ValueError("No visible support text")
        if not (any(link.startswith("mailto:") for link in page.links)
                or re.search(r"<form[\s>]", html, re.I)):
            raise ValueError("Check contact method")
        return
    if "folkex studio for blender" not in body:
        raise ValueError("Product name missing from page body")
    required = {
        "websiteURL": ("pip", "blender", "studies"),
        "privacyPolicyURL": ("privacy", "files", "support", "delete", "host"),
        "termsOfServiceURL": ("terms", "mit", "gpl", "license", "artwork"),
    }[key]
    missing = [term for term in required if term not in body]
    if missing:
        raise ValueError("Check visible content for " + ", ".join(missing))
    if key != "websiteURL" and not any(h in ("/contact", BASE + "/contact") for h in page.links):
        raise ValueError("Check link to Folkex support")


def fetch(url):
    req = Request(url, headers={"Accept": "text/html", "Accept-Language": "en",
                                "User-Agent": "Mozilla/5.0 (Folkex listing check)"})
    with build_opener(DirectOnly()).open(req, timeout=15) as response:
        if (response.status != 200 or response.url != url
                or response.headers.get_content_type() != "text/html"):
            raise ValueError("Expected a direct HTML response with HTTP 200")
        data = response.read(4_000_001)
        if len(data) > 4_000_000:
            raise ValueError("Review page size")
        return data.decode("utf-8")


def check_pages(reader=fetch):
    problems = []
    for key, path in PAGES.items():
        try:
            check_html(key, reader(BASE + path))
        except (ValueError, URLError, OSError) as exc:
            problems.append(f"{path} — {exc}")
    return problems


def prepare(path, apply=False, reader=fetch):
    problems = check_pages(reader)
    if problems or not apply:
        return problems
    if path.is_symlink() or path.resolve() != path:
        raise ValueError("Use the reviewed local source")
    original = path.read_bytes()
    meta = json.loads(original)
    ui = meta["interface"]
    for key, route in PAGES.items():
        if ui.get(key, BASE + route) != BASE + route:
            raise ValueError(f"Review the existing {key} before changing it")
        ui[key] = BASE + route
    with TemporaryDirectory(dir=path.parent) as temp:
        candidate = Path(temp) / path.name
        candidate.write_bytes((json.dumps(meta, indent=2) + "\n").encode())
        if path.read_bytes() != original:
            raise ValueError("Listing changed during verification")
        candidate.replace(path)
    return []


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true",
                        help="After a human review, write the verified URLs into the shared listing")
    args = parser.parse_args()
    issues = prepare(SOURCE, apply=args.apply)
    if issues:
        print("Listing unchanged. Check the following pages before release.")
        for issue in issues:
            print(issue)
        raise SystemExit(1)
    print("Page checks passed. Review the actual content and support channel before submission.")
    if args.apply:
        print("Listing updated. Rebuild both distributions and revalidate the Claude snapshot.")
