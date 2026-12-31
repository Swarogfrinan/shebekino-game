#!/usr/bin/env python3
"""Build a static site and a standalone file using only checked-in local resources."""

import base64
from pathlib import Path
import re
import tempfile

ROOT = Path(__file__).resolve().parents[1]
MEDIA_TYPES = {"jpg": "image/jpeg", "png": "image/png", "wav": "audio/wav", "m4a": "audio/mp4"}
ASSET_REF = re.compile(r'''(?<=["'])(assets/[a-z0-9-]+\.(?:jpg|png|wav|m4a))(?=["'])''')
INLINE_MEDIA = re.compile(r"data:[\w.+/-]+;base64,",re.I)
WEB_URL = re.compile(r'''https?://[^\s"'<>]+''')
CREDIT_URLS = {
    "https://www.openstreetmap.org/copyright",
    "https://opendatacommons.org/licenses/odbl/1-0/",
    "https://github.com/tilezen/joerd/blob/master/docs/attribution.md#srtm",
}
PANORAMA_URLS = {
    "https://www.google.com/maps/embed?pb=",
    "https://www.google.com/maps/@?api=1&map_action=pano&pano=",
}


def source(path):
    return path.read_text(encoding="utf-8")


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f"Expected one HTML entry point {old!r}")
    return text.replace(old, new, 1)


def build():
    src, vendor, output = ROOT / "src", ROOT / "vendor", ROOT / "build"
    template = source(src / "index.html")
    css = source(src / "game.css")
    scripts = {
        "three.min.js": source(vendor / "three.min.js"),
        "world-data.js": source(src / "world-data.js"),
        "city-data.js": source(src / "city-data.js"),
        "city-world.js": source(src / "city-world.js"),
        "city-streets.js": source(src / "city-streets.js"),
        "city-ground.js": source(src / "city-ground.js"),
        "city-art.js": source(src / "city-art.js"),
        "city-architecture.js": source(src / "city-architecture.js"),
        "city-pine-crossing.js": source(src / "city-pine-crossing.js"),
        "city-pine-lane.js": source(src / "city-pine-lane.js"),
        "city-pine-spur.js": source(src / "city-pine-spur.js"),
        "city-pine-loop.js": source(src / "city-pine-loop.js"),
        "city-pine-south.js": source(src / "city-pine-south.js"),
        "city-two-rivers.js": source(src / "city-two-rivers.js"),
        "city-shishkina.js": source(src / "city-shishkina.js"),
        "city-pine-trails.js": source(src / "city-pine-trails.js"),
        "city-pine-fork.js": source(src / "city-pine-fork.js"),
    "city-agrosnab.js": source(src / "city-agrosnab.js"),
    "city-overpass.js": source(src / "city-overpass.js"),
    "city-pine-bay.js": source(src / "city-pine-bay.js"),
    "city-dokuchaeva.js": source(src / "city-dokuchaeva.js"),
    "city-dokuchaeva-bend.js": source(src / "city-dokuchaeva-bend.js"),
    "city-dokuchaeva-bakery.js": source(src / "city-dokuchaeva-bakery.js"),
    "city-dokuchaeva-buses.js": source(src / "city-dokuchaeva-buses.js"),
    "city-dokuchaeva-kiosk.js": source(src / "city-dokuchaeva-kiosk.js"),
    "city-dokuchaeva-memorial.js": source(src / "city-dokuchaeva-memorial.js"),
        "city-lukoshko.js": source(src / "city-lukoshko.js"),
        "city-brickwork.js": source(src / "city-brickwork.js"),
        "city-titovka-gardens.js": source(src / "city-titovka-gardens.js"),
        "city-split-gables.js": source(src / "city-split-gables.js"),
        "city-nezhury-arch.js": source(src / "city-nezhury-arch.js"),
        "city-white-arches.js": source(src / "city-white-arches.js"),
        "city-arcade-shell.js": source(src / "city-arcade-shell.js"),
        "city-nezhury-link.js": source(src / "city-nezhury-link.js"),
        "city-vineyard.js": source(src / "city-vineyard.js"),
        "city-tyre-lane.js": source(src / "city-tyre-lane.js"),
        "city-stone-yard.js": source(src / "city-stone-yard.js"),
        "city-west-crossing.js": source(src / "city-west-crossing.js"),
        "city-iceberg.js": source(src / "city-iceberg.js"),
        "city-blue-gates.js": source(src / "city-blue-gates.js"),
        "city-palisades.js": source(src / "city-palisades.js"),
        "city-arches.js": source(src / "city-arches.js"),
        "city-prichal.js": source(src / "city-prichal.js"),
        "city-nezhury.js": source(src / "city-nezhury.js"),
        "city-titovka-west.js": source(src / "city-titovka-west.js"),
        "city-tikhvin.js": source(src / "city-tikhvin.js"),
        "city-carport.js": source(src / "city-carport.js"),
        "city-meadow.js": source(src / "city-meadow.js"),
        "city-titovka.js": source(src / "city-titovka.js"),
        "city-shop.js": source(src / "city-shop.js"),
        "city-grill.js": source(src / "city-grill.js"),
        "city-service.js": source(src / "city-service.js"),
        "city-resort.js": source(src / "city-resort.js"),
        "city-bor.js": source(src / "city-bor.js"),
        "city-mochalina.js": source(src / "city-mochalina.js"),
        "city-frunze-mill.js": source(src / "city-frunze-mill.js"),
        "city-frunze-east.js": source(src / "city-frunze-east.js"),
        "city-michurina-end.js": source(src / "city-michurina-end.js"),
        "city-orchard.js": source(src / "city-orchard.js"),
        "city-michurina.js": source(src / "city-michurina.js"),
        "city-stadium.js": source(src / "city-stadium.js"),
        "city-school.js": source(src / "city-school.js"),
        "city-yards.js": source(src / "city-yards.js"),
        "city-parkovaya.js": source(src / "city-parkovaya.js"),
        "city-crossing.js": source(src / "city-crossing.js"),
        "city-rail-north.js": source(src / "city-rail-north.js"),
        "city-rail.js": source(src / "city-rail.js"),
        "city-coop.js": source(src / "city-coop.js"),
        "city-lenina-south.js": source(src / "city-lenina-south.js"),
        "city-lenina-west.js": source(src / "city-lenina-west.js"),
        "city-museum.js": source(src / "city-museum.js"),
        "city-circle.js": source(src / "city-circle.js"),
        "city-ring.js": source(src / "city-ring.js"),
        "city-bhz.js": source(src / "city-bhz.js"),
        "city-junctions.js": source(src / "city-junctions.js"),
        "city-market.js": source(src / "city-market.js"),
        "city-frunze.js": source(src / "city-frunze.js"),
        "city-dairy.js": source(src / "city-dairy.js"),
        "city-nezhegol.js": source(src / "city-nezhegol.js"),
        "city-dolphin.js": source(src / "city-dolphin.js"),
        "city-lesnaya.js": source(src / "city-lesnaya.js"),
        "city-rabochiy.js": source(src / "city-rabochiy.js"),
        "city-trade.js": source(src / "city-trade.js"),
        "city-church.js": source(src / "city-church.js"),
        "city-square.js": source(src / "city-square.js"),
        "city-scene.js": source(src / "city-scene.js"),
        "city-map.js": source(src / "city-map.js"),
        "city.js": source(src / "city.js"),
        "game.js": source(src / "game.js"),
    }
    license_text = source(vendor / "LICENSE")
    data_license = source(vendor / "CDLA-Permissive-2.0.txt")
    editable = "\n".join([template, css] + [body for name, body in scripts.items() if name != "three.min.js"])
    if INLINE_MEDIA.search(editable):
        raise ValueError("Keep media as local files in src/assets.")
    external = set(WEB_URL.findall(editable)) - CREDIT_URLS - PANORAMA_URLS
    if external:
        raise ValueError(f"Unexpected external URLs in game sources: {sorted(external)}")
    refs = set(ASSET_REF.findall(editable))
    media = {name: (src / name).read_bytes() for name in sorted(refs)}
    if not media:
        raise ValueError("Missing game assets.")

    embedded = {
        name: f"data:{MEDIA_TYPES[name.rsplit('.',1)[1]]};base64,"
              + base64.b64encode(data).decode("ascii")
        for name, data in media.items()
    }

    def inline_media(text):
        return ASSET_REF.sub(lambda match: embedded[match[1]], text)

    site = replace_once(template, "</title>", (
        '</title>\n<link rel="preload" as="script" href="three.min.js">\n'
        '<link rel="preload" as="script" href="world-data.js">\n'
        '<link rel="preload" as="script" href="game.js">'
    ))
    site = site.replace('<img alt=', '<img loading="lazy" decoding="async" alt=', 5)

    # Native media backends without Web Audio can need a file URL for local playback.
    # Retain the embedded tracks, with the unpacked site's files as a fallback beside this HTML.
    concert_tracks = re.compile(r'data-(day|evening)-src="(assets/[^"]+)"')
    single = concert_tracks.sub(
        lambda m: f'{m[0]} data-{m[1]}-fallback="site/{m[2]}"', template)
    single = inline_media(single)
    single = replace_once(single, '<link rel="stylesheet" href="game.css">', "<style>\n" + css + "</style>")
    for name, body in scripts.items():
        if re.search(r"</script\b",body,re.I):
            raise ValueError(f"End-of-script tag needs escaping in {name}")
        code = inline_media(body)
        if name == "three.min.js":
            code = "/*\n" + license_text + "*/\n" + code
        if name == "city-data.js":
            code = "/* Microsoft building footprints\n" + data_license + "*/\n" + code
        single = replace_once(single, f'<script src="{name}"></script>', f"<script>\n{code}</script>")

    output.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".staging-", dir=output) as temp:
        staging = Path(temp)
        site_dir = staging / "site"
        assets = site_dir / "assets"
        assets.mkdir(parents=True)
        for name,data in media.items():
            (site_dir / name).write_bytes(data)
        for name,body in scripts.items():
            (site_dir / name).write_text(body,encoding="utf-8")
        (site_dir / "game.css").write_text(css,encoding="utf-8")
        (site_dir / "CDLA-Permissive-2.0.txt").write_text(data_license,encoding="utf-8")
        (site_dir / "THREE-LICENSE.txt").write_text(license_text,encoding="utf-8")
        (site_dir / "index.html").write_text(site,encoding="utf-8")
        (staging / "shebekino.html").write_text(single,encoding="utf-8")

        # Both outputs are generated. Publish the fresh site directory as a unit.
        destination = output / "site"
        previous = staging / "previous-site"
        if destination.exists():
            destination.rename(previous)
        try:
            site_dir.rename(destination)
        except OSError:
            if previous.exists():
                previous.rename(destination)
            raise
        (staging / "shebekino.html").replace(output / "shebekino.html")

    print(f"build/site/index.html · {len(media)} local media files")
    print(f"build/shebekino.html · {(output / 'shebekino.html').stat().st_size:,} bytes")


if __name__ == "__main__":
    build()
