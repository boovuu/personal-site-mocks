"""Keep the portfolio's full Person records in sync with the homepage."""
import argparse
import json
from pathlib import Path
import xml.etree.ElementTree as ET

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://bogdanvuckovic.com/'
PERSON = BASE + '#person'


def pages():
    for loc in ET.parse(ROOT / 'sitemap.xml').findall('.//{*}loc'):
        if not loc.text.startswith(BASE):
            raise ValueError(loc.text)
        rel = loc.text.removeprefix(BASE)
        if loc.text.endswith('/'):
            rel += 'index.html'
        path = (ROOT / rel).resolve()
        if not path.is_relative_to(ROOT) or path.suffix != '.html':
            raise ValueError(rel)
        yield path


def graphs(html):
    for tag in BeautifulSoup(html, 'html.parser').select('script[type="application/ld+json"]'):
        raw = tag.string.strip()
        doc = json.loads(raw)
        yield raw, doc, doc if isinstance(doc, list) else [doc]


def is_author(node):
    return node.get('@type') == 'Person' and node.get('@id') == PERSON


def sync(write):
    home = ROOT / 'index.html'
    author, = (node for _, _, nodes in graphs(home.read_text()) for node in nodes if is_author(node))
    fields = ('name', 'alternateName', 'url', 'description', 'sameAs', 'knowsAbout')
    changes = {}
    count = 0
    for path in pages():
        source = html = path.read_text()
        for raw, doc, nodes in graphs(html):
            for node in nodes:
                # Retain short author references on technical and utility pages.
                person = node.get('author', {}) if node.get('@type') == 'AboutPage' else node
                if is_author(person):
                    count += 1
                    person.update({key: author[key] for key in fields})
            if doc != json.loads(raw):
                if html.count(raw) != 1:
                    raise ValueError(f'Ambiguous JSON-LD in {path}')
                html = html.replace(raw, json.dumps(doc, ensure_ascii=False, indent=1))
        if html != source:
            changes[path] = html
    for path, html in changes.items():
        print(path.relative_to(ROOT))
        if write:
            path.write_text(html)
    print(f'Checked {count} full author records. {len(changes)} differences.')
    if changes and not write:
        raise SystemExit('Run python3 scripts/sync-author.py --write to sync from the homepage.')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--write', action='store_true', help='Update mismatched Person fields.')
    sync(cli.parse_args().write)
