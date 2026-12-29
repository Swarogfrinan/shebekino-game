"""Build the offline survey of Shebekino. Optional maintainer tool, not used at build time.

See ASSETS.md for data sources. Run from the repository root with Shapely 2 and
NumPy, with the source snapshots in build/ (or supply a directory as argv[1]).
"""
import json
import gzip
import math
import sys
from pathlib import Path
from collections import Counter

import numpy as np
from shapely import STRtree
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import polygonize, unary_union

SOURCE = Path(sys.argv[1] if len(sys.argv) > 1 else 'build')
ROOT = Path(__file__).resolve().parents[1]
LAT, LON = 50.41267, 36.88955
# Tangent plane at Lenina, 9. East = +x, south = +z. One scene unit is one metre.
lat = math.radians(LAT)
e2 = 0.0066943799901413165
k = 1 - e2 * math.sin(lat) ** 2
dx = math.pi / 180 * 6378137 * math.cos(lat) / math.sqrt(k)
dz = math.pi / 180 * 6378137 * (1 - e2) / k ** 1.5


def xy(lon, lat):
    return round((lon - LON) * dx, 2), round((LAT - lat) * dz, 2)


def read(name):
    data = json.loads((SOURCE / (name + '.json')).read_bytes())
    if data.get('remark') or not data['elements']:
        raise ValueError(f'Incomplete Overpass response in {name}')
    return data['elements']


def points(o):
    return [xy(p['lon'], p['lat']) for p in o['geometry']]


def regions(item):
    if item['type'] == 'way':
        p = points(item)
        if p[0] == p[-1]:
            yield from split(Polygon(p).buffer(0))
    elif item['type'] == 'relation':
        rings = [LineString(points(m)) for m in item['members']
                 if 'geometry' in m and m['role'] == 'outer']
        yield from polygonize(rings)


def split(g):
    if g.is_empty:
        return
    if hasattr(g, 'geoms'):
        for part in g.geoms:
            yield from split(part)
    else:
        yield g


def compact(p, digits=1):
    out = []
    for x, z in p:
        q = [round(x, digits), round(z, digits)]
        q = [int(a) if a.is_integer() else a for a in q]
        if q != out[-2:]:
            out.extend(q)
    return out


town = unary_union(list(regions(next(o for o in read('town') if o['type'] == 'relation'))))
assert 15e6 < town.area < 80e6, town.area
extent = town.buffer(90)
bounds = box(*town.buffer(150).bounds)
roads, marks, plots, blocks, names = [], [], [], [], ['']
ways = []
road_surfaces = []
building_shapes = []
water = []
WIDTH = {'primary': 8, 'secondary': 8.4, 'tertiary': 7.3, 'tertiary_link': 4.7,
         'residential': 5.8, 'unclassified': 5.4, 'living_street': 4.5, 'service': 3.8,
         'track': 3, 'footway': 1.8, 'path': 1.3, 'steps': 1.8,
         'pedestrian': 3, 'rail': 2.4}
LEVEL = {'primary': 0, 'secondary': 0, 'tertiary': 0, 'tertiary_link': 1,
         'residential': 1, 'unclassified': 1, 'living_street': 1, 'service': 2,
         'track': 3, 'footway': 4, 'path': 5, 'steps': 4, 'pedestrian': 4, 'rail': 6}


def label(s):
    if not s:
        return 0
    if s not in names:
        names.append(s)
    return names.index(s)


def add_area(poly, kind):
    for g in split(poly.intersection(bounds)):
        if g.geom_type != 'Polygon' or g.area < 1:
            continue
        coords = compact(list(g.exterior.coords)[:-1])
        if len(coords) >= 6:
            plots.append([kind, coords])
            if kind == 'water':
                water.append(g)


for e in read('land'):
    tags = e['tags']
    if e['type'] == 'node':
        continue
    natural = tags.get('natural')
    use = tags.get('landuse')
    leisure = tags.get('leisure')
    if natural == 'water' or tags.get('waterway') == 'riverbank':
        kind = 'water'
    elif natural in ('wood', 'scrub') or use == 'forest':
        kind = 'wood'
    elif leisure in ('pitch', 'playground', 'stadium'):
        kind = 'pitch'
    elif natural in ('sand', 'beach'):
        kind = 'sand'
    else:
        kind = 'green'
    for polygon in regions(e):
        add_area(polygon, kind)

# The road graph retains each shared OSM vertex. Never simplify by fitting
# individual streets independently, which would detach minor junctions.
for e in read('streets'):
    tags = e['tags']
    kind = tags.get('highway', 'rail')
    name = tags.get('name', '')
    if e['type'] == 'node':
        marks.append([kind, *xy(e['lon'], e['lat']), name])
        continue
    if tags.get('area') == 'yes' or tags.get('amenity') == 'parking':
        for polygon in regions(e):
            add_area(polygon, 'parking' if tags.get('amenity') == 'parking' else 'square')
        continue
    path = LineString(points(e))
    width = WIDTH[kind]
    if tags.get('lanes') == '4':
        width = 14
    elif tags.get('lanes') == '1' or tags.get('oneway') == 'yes':
        width = min(width, 4.5)
    if name == 'улица Ленина' and e['id'] == 201483133:
        width = 9.4
    if name == 'улица Богдана Хмельницкого':
        width = 5.9
    if name == 'Московская улица' and width >= 8:
        width = 10
    level = LEVEL[kind]
    if tags.get('surface') in ('earth', 'ground', 'fine_gravel', 'unpaved'):
        level = 5 if level >= 4 else 3
    if kind == 'path' and tags.get('surface') in ('asphalt', 'paving_stones'):
        level = 4
    for part in split(path.intersection(extent) if not extent.covers(path) else path):
        if part.geom_type != 'LineString':
            continue
        pts = compact(part.coords, 2)
        if len(pts) < 4:
            continue
        flags = int('bridge' in tags) + 2 * int(tags.get('oneway') == 'yes')
        roads.append([e['id'], label(name), level, width, flags, pts])
        ways.append(part)
        if level < 4 or level == 6:
            road_surfaces.append(part.buffer(width * .46, cap_style='flat'))

# Keep surveyed outlines first, use satellite footprints only for unmapped buildings.
historical = {e['id']: e for e in read('core2018')}
# The cinema and old two-storey school wing were still present in Oct 2013.
# The historical way for the school now describes Lenina 10. Assign a unique
# negative key to its archival geometry to preserve both outlines in the game.
school_wing = dict(historical[406466363], id=-406466363, tags={
    'building': 'school', 'building:levels': '2', 'addr:street': 'улица Ленина',
    'addr:housenumber': '19'})
for e in [historical[60236649], school_wing, *read('buildings')]:
    if e['id'] == 876583438:  # Later commercial use of the school site
        continue
    tags = e['tags']
    if 'building' not in tags or tags['building'] in ('roof', 'ruins', 'construction'):
        continue
    for shape in regions(e):
        if shape.area < 6:
            continue
        n = tags.get('addr:housenumber', '')
        street = tags.get('addr:street', '')
        levels = float(tags.get('building:levels', '0'))
        cat = tags['building']
        typ = ('flat' if cat in ('apartments', 'residential') else
               'house' if cat in ('house', 'detached') else
               'shed' if cat in ('shed', 'garage', 'garages', 'service') else
               'hall' if cat in ('industrial', 'manufacture', 'storage_tank') else
               'shop' if cat in ('retail', 'commercial', 'supermarket', 'store') else 'other')
        outline = compact(list(shape.exterior.coords)[:-1])
        if len(outline) < 6:
            continue
        blocks.append([e['id'], label(street), n, int(round(levels)), typ, outline])
        building_shapes.append(shape)

known = len(blocks)
known_index, streets_index, hydro = [STRtree(a) for a in (building_shapes, road_surfaces, water)]
west, north, east, south = town.bounds
with gzip.open(SOURCE / 'ms-tile.csv.gz', 'rt', encoding='utf8') as f:
    for row in f:
        feature = json.loads(row)
        coords = feature['geometry']['coordinates'][0]
        x, z = xy(*coords[0][:2])
        if not (west <= x <= east and north <= z <= south):
            continue
        shape = Polygon([xy(*p[:2]) for p in coords]).buffer(0)
        if shape.geom_type != 'Polygon' or shape.area < 16 or not town.covers(shape.centroid):
            continue
        if any(len(index.query(shape, predicate='intersects'))
               for index in (known_index, hydro, streets_index)):
            continue
        outline = compact(list(shape.simplify(.35).exterior.coords)[:-1])
        if len(outline) < 6:
            continue
        measured = feature['properties'].get('height') or -1
        levels = max(0, min(12, round(measured / 3.15)))
        blocks.append([0, 0, '', levels, 'auto', outline])

# Resample the one arcsecond Skadi tile on the metric game grid. Smoothing
# suppresses tree tops and isolated roof spikes in the original radar DEM.
def elevation():
    with gzip.open(SOURCE / 'N50E036.hgt.gz') as f:
        dem = np.frombuffer(f.read(), dtype='>i2').reshape((3601, 3601))
    step = 32
    x0, z0 = (math.floor(v / step) * step - 256 for v in (west, north))
    xs, zs = (np.arange(a, b + 288, step) for a, b in ((x0, east), (z0, south)))
    u = np.clip((LON + xs / dx - 36) * 3600, 0, 3599.999)
    v = np.clip((51 - LAT + zs / dz) * 3600, 0, 3599.999)
    x, y = u.astype(int), v.astype(int)
    a, b = u - x, v - y
    def line(i):
        return dem[i[:, None], x] * (1 - a) + dem[i[:, None], x + 1] * a
    heights = line(y) * (1 - b[:, None]) + line(y + 1) * b[:, None]
    assert 60 < heights.min() < heights.max() < 300
    for _ in range(3):
        for axis in (0, 1):
            p = np.pad(heights, 1, mode='edge')
            heights = (2 * p + np.roll(p, 1, axis) + np.roll(p, -1, axis))[1:-1, 1:-1] / 4
    return dict(x=x0, z=z0, step=step, width=len(xs), height=len(zs),
                samples=np.rint((heights - 100) * 10).astype(int).ravel().tolist())


data = dict(names=names, limits=list(map(round, town.bounds)), roads=roads,
            areas=plots, marks=marks, houses=blocks, elevation=elevation())
out = ROOT / 'src' / 'city-data.js'
with out.open('w', encoding='utf8', newline='\n') as f:
    f.write('// Metric city. OSM contributors (ODbL), Microsoft (CDLA Permissive 2.0), Mapzen. See ASSETS.md.\n')
    f.write('const townSurvey = {\n')
    def encode(v):
        return json.dumps(v, ensure_ascii=False, separators=(',', ':'))
    for key, value in data.items():
        f.write('  ' + key + ': ')
        if key in ('roads', 'areas', 'marks', 'houses'):
            f.write('[\n' + ',\n'.join('    ' + encode(r) for r in value) + '\n  ],\n')
        else:
            f.write(encode(value) + ',\n')
    f.write('};\n')
print(f'{town.area/1e6:.2f} km², {len(roads)} ways, {len(plots)} areas, '
      f'{known} mapped + {len(blocks)-known} supplemental buildings')
print(Counter(a[2] for a in roads), len({r[1] for r in roads if r[1] and r[2] < 4}))
print(sum(l.length for l, r in zip(ways, roads) if r[2] < 4) / 1000, 'km including drives/tracks')
