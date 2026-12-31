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
from shapely.affinity import translate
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
        def rings(role):
            return list(polygonize(LineString(points(m)) for m in item['members']
                                   if 'geometry' in m and m['role'] == role))
        cutouts = unary_union(rings('inner'))
        for ring in rings('outer'):
            yield from split(ring.difference(cutouts))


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
# Named streets in the southwest are reached from a loop which briefly
# leaves the municipality. Keep its connecting roads, not a fictional chord
# across the fields. Other short connectors lie on or just outside the border.
connectors = {1046464190, 1004292885, 1004292886, 618716137, 992910162, 336665653}
unclipped = {463657306, 1004292894, 1046464190, 1004292885, 1004292886,
             618716137, 992910162, 242971639, 940944330}
# Both roads at the three-way fork beyond Titovka cross the
# survey boundary. Retain the joint, including its access to the track.
forest_fork = {231217073, 231217074, 255254162, 230625199, 230625198, 311490650,
               301248745, 301248709, 255254169, 867516432, 600561269, 866328553}
connectors.update(forest_fork)
unclipped.update(forest_fork)
bounds = box(*town.buffer(600).bounds)
# The old pine forest continues past the resort road at the west edge.
wood_bounds = box(bounds.bounds[0]-1480, *bounds.bounds[1:])
roads, marks, plots, blocks, names = [], [], [], [], ['']
ways = []
road_surfaces = []
building_shapes = []
water = []
courts = []
passages = []
passage_walls = {}
styles = {}
WIDTH = {'primary': 8, 'secondary': 8.4, 'tertiary': 7.3, 'tertiary_link': 4.7,
         'residential': 5.8, 'unclassified': 5.4, 'living_street': 4.5, 'service': 3.8,
         'track': 3, 'footway': 1.8, 'path': 1.3, 'steps': 1.8,
         'pedestrian': 3, 'rail': 2.4}
LEVEL = {'primary': 0, 'secondary': 0, 'tertiary': 0, 'tertiary_link': 1,
         'residential': 1, 'unclassified': 1, 'living_street': 1, 'service': 2,
         'track': 3, 'footway': 4, 'path': 5, 'steps': 4, 'pedestrian': 4, 'rail': 6}


def label(s):
    # Avoid detaching house numbers from the same road spelt the other way
    # round. Keep streets and their namesake lanes as separate destinations.
    s = {'9 Мая улица': 'улица 9 Мая',
         'улица Нежегольское шоссе': 'Нежегольское шоссе',
         'улица Ржевское шоссе': 'Ржевское шоссе'}.get(s, s)
    if not s:
        return 0
    if s not in names:
        names.append(s)
    return names.index(s)


def simple_pieces(poly):
    # The renderer uses simple contours. Split around fields inside a wood
    # and islands in the river. Do not silently fill interior rings.
    for area in split(poly):
        if area.geom_type != 'Polygon' or area.area < 1:
            continue
        x, y, X, Y = area.bounds
        if area.interiors:
            edge = Polygon(area.interiors[0]).representative_point().x
        elif len(area.exterior.coords) > 160 and X - x > 500:
            edge = (x + X) / 2
        else:
            yield area
            continue
        if x < edge < X:
            for a, b in ((x, edge), (edge, X)):
                yield from simple_pieces(area.intersection(box(a, y - 1, b, Y + 1)))


def add_area(poly, kind, *, finish=None, west=False):
    extent = wood_bounds if west or kind in ('bor', 'water') else bounds
    for g in simple_pieces(poly.intersection(extent)):
        coords = compact(list(g.exterior.coords)[:-1])
        if len(coords) >= 6:
            plots.append([kind, coords, finish] if finish else [kind, coords])
            if kind == 'water':
                water.append(g)


# --- Land cover
land = read('land')
parks = read('parks')
for e in land + parks:
    # Islands in the post-2019 parking aisles and in the courtyard cutout.
    if e['id'] in (1548824814, 1549283414, 1549283415):
        continue
    tags = e['tags']
    if e['type'] == 'node' or 'historic' in tags:
        continue
    natural = tags.get('natural')
    use = tags.get('landuse')
    leisure = tags.get('leisure')
    if natural == 'water' or tags.get('waterway') == 'riverbank':
        kind = 'water'
    elif e['type'] == 'relation' and e['id'] == 11933717:
        # Ekaterinovka, the mixed pine wood on either side of Mochalina.
        kind = 'bor'
    elif e['type'] == 'way' and e['id'] == 446901339:
        # Tall mixed skyline above the houses on Shishkina. Keep both
        # walking tracks in their own layer through the pine stand.
        kind = 'bor'
    elif e['type'] == 'relation' and e['id'] == 12238570:
        # Tall pines and low mixed growth on the left of the forest road.
        kind = 'bor'
    elif natural in ('wood', 'scrub') or use == 'forest':
        kind = 'pine' if tags.get('leaf_type') == 'needleleaved' else 'wood'
    elif e['id'] == 929165427:
        # Play equipment on worn grass above the river, no painted pitch.
        kind = 'green'
    elif leisure in ('pitch', 'playground', 'stadium'):
        kind = 'pitch'
    elif natural == 'wetland':
        kind = 'wetland'
    elif natural in ('sand', 'beach'):
        kind = 'sand'
    else:
        kind = 'green'
    for polygon in regions(e):
        add_area(polygon, kind)

# The two other stands do not intersect the current municipal boundary.
# Clip the small overlap at the inside of the bend. Retain the open strip
# between the side road and the embankment, and the gap around its spur.
left_wood = unary_union(list(regions(next(e for e in parks if e['id'] == 12238570))))
for e in read('pine2013'):
    if e['id'] in (163568106, 3102888):
        for polygon in regions(e):
            add_area(polygon.difference(left_wood), 'bor' if e['id'] == 163568106 else 'wood')

# Through the pines to the meadows at the Nezhegol bend. Use the
# October-era stand for the first two junctions and the more complete
# outline west of them. There are two small ponds behind the treeline.
west_wood = {e['id']: e for e in read('westwood')}
west_stand = unary_union(list(regions(west_wood[12163363])))
old_stand = unary_union(list(regions(next(e for e in read('pine2013') if e['id'] == 163568106))))
# Small standing waters appear later in the map history than the tracks.
# Keep the three separate boundaries. Use a horizontal waterline and blend
# back to the surrounding DEM outside the bank, independent of tile cuts.
west_ponds = {key: unary_union(list(regions(west_wood[key])))
              for key in (1098857474, 1098857475, 1098858578)}
west_strip = box(-6015, 2835, -4856, 4122)
old_west = old_stand.union(left_wood)
add_area(west_stand.intersection(west_strip).difference(old_west), 'bor')
far_bank = unary_union(list(regions(west_wood[4000610])))
add_area(far_bank.intersection(west_strip).difference(west_stand.union(old_west)), 'wood', west=True)
west_river = unary_union(list(regions(west_wood[3104686])))
add_area(west_river, 'water')
# Elevations are relative game metres. The 32 m cells on the eastern
# slopes straddle water and hillside, so the marks are estimates.
# Open water inside the wooded swamp. The wetland outline is surveyed,
# the smaller waterline and its irregular reed beds are estimates.
marsh = next(e for e in land if e['id'] == 866328547)
assert marsh['tags'].get('wetland') == 'swamp'
pool = Polygon(points(marsh)).buffer(-7.23).buffer(2.61, 4)
ponds = {**west_ponds, 866328547: pool}
for key, level, apron in ((1098857474, 3.557, 22), (1098857475, 4.097, 36),
                          (1098858578, 12.381, 48), (866328547, 27.079, 13)):
    pond = ponds[key]
    q = list(pond.minimum_rotated_rectangle.exterior.coords)
    width, length = math.dist(q[0], q[1]), math.dist(q[1], q[2])
    cx, cz = (round((a+b)*.5, 3) for a, b in zip(q[0], q[2]))
    ux, uz = (round((b-a)/width, 7) for a, b in zip(q[0], q[1]))
    seat = [cx, cz, ux, uz, round(width/2, 2), round(length/2, 2), level, apron]
    add_area(pond, 'water', finish={'pond': key, 'seat': seat})

# Hand drawn zones, in the system of the first 166 m of the west track.
# These describe the mix of trees, not a second set of road or river lines.
# Cut around the mapped woods, the river and the open part of the meadow.
def western_zone(*pts):
    return Polygon([(-4817.5-.98667543*t+.16270096*v, 3737.19-.16270096*t-.98667543*v)
                    for t, v in pts])


willows = [
    western_zone((825, -392), (1025, -368), (1205, -69), (861, 84),
                 (788, 34), (765, -15), (713, -66), (695, -116), (803, -165)),
    western_zone((652, 397), (849, 396), (829, 96), (802, 58), (761, 87),
                 (789, 155), (775, 231), (752, 292), (693, 363)),
    western_zone((308, 638), (516, 600), (784, 536), (698, 386), (623, 416), (563, 431),
                 (531, 431), (476, 474), (398, 538), (317, 565), (228, 469), (173, 506)),
    western_zone((235, 338), (251, 384), (275, 420), (332, 449), (379, 496),
                 (392, 472), (300, 382), (257, 341)),
    western_zone((580, 237), (596, 244), (615, 302), (604, 311), (582, 275)),
    western_zone((419, 291), (456, 279), (479, 316), (463, 343), (455, 345), (446, 319)),
    western_zone((392, 302), (367, 296), (333, 313), (353, 353), (377, 343), (364, 310)),
]
pines = [
    western_zone((404, 123), (509, 175), (527, 220), (502, 234), (474, 220),
                 (426, 194), (392, 176), (370, 182), (293, 95)),
    western_zone((516, 60), (501, 153), (484, 156), (467, 183), (417, 160), (350, 103),
                 (345, 45), (374, 11)),
    western_zone((298, 173), (333, 120), (465, 221), (435, 263), (369, 280),
                 (348, 305), (303, 343), (245, 296), (216, 245)),
    western_zone((442, 231), (468, 228), (492, 242), (519, 278), (534, 294),
                 (537, 320), (508, 330), (485, 315), (470, 285), (468, 265), (430, 259)),
    western_zone((545, 204), (523, 233), (564, 260), (581, 254), (576, 238)),
    western_zone((615, -30), (576, 45), (568, 8), (524, -60), (721, -111),
                 (804, -158), (805, -148), (759, -79), (705, -32), (667, -15)),
]
openings = [
    western_zone((378, 266), (397, 264), (433, 251), (437, 239), (409, 233), (381, 252)),
    western_zone((337, 153), (353, 187), (366, 193), (375, 181), (372, 168), (347, 152)),
    western_zone((704, -25), (777, -114), (829, -158), (835, -147),
                 (761, -48), (702, 22), (641, 45), (617, 8), (608, -18), (660, -2)),
]
west_mask = unary_union([*openings, old_west, far_bank, west_stand, west_river,
                         *[pond.buffer(1.7) for pond in west_ponds.values()]])
groves = unary_union(willows)
add_area(groves.difference(west_mask), 'wood', west=True)
add_area(unary_union(pines).difference(west_mask.union(groves)), 'bor')

# The road graph retains each shared OSM vertex. Never simplify by fitting
# individual streets independently, which would detach minor junctions.
street_items = read('streets')
extra_ids = connectors - {item['id'] for item in street_items if item['type'] == 'way'}
street_items.extend(e for e in read('links') if e['id'] in extra_ids)

# These continuations are outside both the municipal boundary and the
# central links excerpt. Include each way once, with its own node IDs.
rivers = {e['id']: e for e in read('rivers') if e['type'] == 'way'}
rivers_roads = {255265943, 378280094, 866328552, 589846123, 492286207}
unclipped.update(rivers_roads)
street_items.extend(rivers[j] for j in sorted(rivers_roads -
                    {e['id'] for e in street_items if e['type'] == 'way'}))

# Four narrow courtyards would otherwise paint the estimated 3.8 m wide
# service road through a wall (as little as 0.57 m from the centre line).
# Offsets in local metres respect the join on every incident way, including
# the side walk, without moving any building or the main street axes.
court_offsets = {
    # Svobody 21, corner on the east
    12480025204: (.66, -.44), 12480025202: (1.44, -.6),
    # Lenina 33, driveway to the west of the pedestrian crossing
    9271485290: (.35, -.4), 5351782597: (1, -1.15), 8158369023: (1.13, -1.27),
    14081709214: (.45, -.51),
    # Lenina 35 and the turnaround behind 37
    8158369027: (1.74, .05), 9271485331: (.66, -.75), 7782290538: (.66, -.75),
    9271485405: (.23, -.26), 7782290537: (.19, -.22),
}


# Minor bends in footways next to four porches / corners. All are interior
# vertices of a single walkway, never junctions or street intersections.
footway_offsets = {
    14091483806: (.18, -.9),  # Hairdresser's entrance
    7571154542: (1, -.12),
    9266832229: (.03, -.57), 14091483981: (.75, -.47), 9266832230: (.75, 0),
    14085104946: (0, -.68), 14085104947: (0, -.7),  # Kirova 4
}


def street_point(node, pos):
    a, b = court_offsets.get(node, footway_offsets.get(node, (0, 0)))
    return round(pos[0] + a, 2), round(pos[1] + b, 2)


# Match historic and modern ways by shared node IDs, including ways split
# at a more recent date. Use the 2013 branch name only where the nodes agree.
autumn = {e['id']: e for e in read('oldroads') if e['type'] == 'way'}
# The first vertex of the spur is just outside oldroads.ql's west edge.
forest_2013 = {e['id']: e for e in read('gates2013') if e['type'] == 'way'}
forest_2014 = {e['id']: e for e in read('pine2014') if e['type'] == 'way'}
chkalova = autumn[160468987]
shevchenko = autumn[201394135]
assert autumn[201972152]['nodes'][-2:] == [2119694120, 2119694116]
assert shevchenko['nodes'][:3] == [2113633451, 2113633454, 2113633447]
# Project both historical mouths onto the surveyed Lenina axis. The first
# two nodes of the side street and all uses of the same junction must agree.
for old, node in [(chkalova, 1725263398), (shevchenko, 2113633451)]:
    line = next(e for e in street_items if e['id'] == 201483133 and e['type'] == 'way')
    pos = points(line)[line['nodes'].index(node)]
    target = points(old)[old['nodes'].index(node)]
    a = -1.405
    along = (target[0] - pos[0])*math.cos(a) - (target[1] - pos[1])*math.sin(a)
    court_offsets[node] = (along * math.cos(a), -along * math.sin(a))
    if node == 1725263398:
        court_offsets[2752696818] = tuple(.73*k for k in court_offsets[node])

# Two footways cross the lived-in courtyard at different angles. The later
# survey has lost one and prolonged the other to a new north entrance.
by_way = {e['id']: e for e in street_items if e['type'] == 'way'}
court = by_way[201972159]
court_vertices = dict(zip(court['nodes'], points(court), strict=True))
leg = LineString([court_vertices[2119694146], court_vertices[14089242220]])
gates = {}
for path_id in [201972146, 201972144]:
    path = autumn[path_id]
    assert path['nodes'][-1] in autumn[201972159]['nodes']
    point = leg.interpolate(leg.project(Point(points(path)[-1])))
    gates[path_id] = (round(point.x, 2), round(point.y, 2))
if 201972146 not in by_way:
    street_items.append(autumn[201972146])

# The two present-day park circles and the diagonal ramps by the gate
# postdate the views at the dormitory. The 2014 walks still have their
# original through vertices. Align the entrance walk with the current
# survey of that same vertex. Project onto BOTH sides and Lenina, retaining
# one shared node per join even though the road is not perfectly straight.
lanes_2014 = {e['id']: e for e in read('lanes2014') if e['type'] == 'way'}
assert all(k in lanes_2014 for k in (270221517, 270221545))
assert 2752696771 in lanes_2014[270221545]['nodes']


def vertex(way, node):
    ref = by_way[way]
    return points(ref)[ref['nodes'].index(node)]


bhz_origin = vertex(270221545, 2752696771)
bhz_axis = LineString([vertex(201483133, node) for node in (1725263366, 1725263350)])
bhz_walk = LineString([vertex(270221517, node) for node in (2752696769, 2752696775)])


def at_entrance(line):
    pos = line.interpolate(line.project(Point(bhz_origin)))
    return round(pos.x, 2), round(pos.y, 2)


bhz_paint, bhz_end = at_entrance(bhz_axis), at_entrance(bhz_walk)

# Names missing on the ways but present at the frontages (GAR or address
# tags). Only match the named reach, not every continuation of an OSM way.
road_labels = {
    # A sign on Michurina and the address point inside the block agree
    # on the approach and the inner leg. Do not extend the name to the
    # courtyard bypass. This piece was the first part of 201972156 in 2013.
    823576264: 'улица Володарского',
    1549030969: shevchenko['tags']['name'],
    555025373: 'улица Маршала Жукова', 272006865: 'Ржевский переулок',
    272006882: 'Зелёная улица', 552895472: 'Восточный переулок'
}


def kooperativnaya(u, v):
    c, s = math.cos(.62681894937), math.sin(.62681894937)
    return (round(-721.65 + c * u + s * v, 2), round(2837.78 - s * u + c * v, 2))


def frunze(u, v):
    # Tangent to Lenina on the south side of the factory.
    c, s = math.cos(-1.405), math.sin(-1.405)
    return (round(-949.05 + c * u + s * v, 2), round(2060.45 - s * u + c * v, 2))


def boulevard(u, v):
    a = -1.7685
    return (round(-732.2 + u*math.cos(a) + v*math.sin(a), 2),
            round(809 - u*math.sin(a) + v*math.cos(a), 2))


# Survey frame for the continuation of Zheleznodorozhnaya. Supplement the
# 2013 road map only up to the visible end of each access / walking route.
# Each projection lives on the original guide. Share it on both lines.
def rail_north(u, v):
    c, s = math.cos(1.005), math.sin(1.005)
    return (round(-421.53 + c*u + s*v, 2), round(1867.77 - s*u + c*v, 2))


rail_stubs = {}


def rail_joint(key, start, u, v):
    a, b = points(by_way[key])[start], points(by_way[key])[start+1]
    edge = LineString([a, b])
    p = edge.interpolate(edge.project(Point(rail_north(u, v))))
    assert p.distance(Point(rail_north(u, v))) < 1
    joint = round(p.x, 2), round(p.y, 2)
    rail_stubs.setdefault(key, []).append((start if start >= 0 else len(by_way[key]['nodes'])+start,
                                          edge.project(p), joint))
    return joint


def rail_reach(key, grade, width, pts, flags=0):
    path = LineString(pts)
    roads.append([key, 0, grade, width, flags, compact(path.coords, 2)])
    ways.append(path)
    if grade < 4:
        road_surfaces.append(path.buffer(width * .46, cap_style='flat'))


# The access through the brick wall is independent of Parkovaya. The far
# end opens into a yard behind No. 03, not into the next public street.
station_drive = rail_joint(147248697, 6, 467.85, 10.63)
station_walk = rail_north(467.92, 4.77)
rail_reach(-82, 2, 4.02, [station_drive, station_walk, rail_north(468.3, -14.66),
                          rail_north(471.88, -20.9), rail_north(479.38, -22.12)], 64)
# A shallow, unpaved bay fronts No. 3 on the inside of Parkovaya's bend.
bay = rail_joint(147248700, 0, 452.0, -25.19)
rail_reach(-83, 3, 4.22, [bay, rail_north(438.31, -25.43), rail_north(435, -26.91),
                          rail_north(434.6, -34.42)])
# Inside the poplars there is a narrow path running past No. 3 to the
# corner, then rectangular slabs in the verge in front of the station.
corner = rail_joint(147248700, 0, 451.28, 4.03)
rail_reach(-84, 4, 1.49, [rail_joint(147248703, 0, 330.54, -10.73),
                          rail_north(342.16, -12.56), rail_north(410.6, -11.81),
                          rail_north(434.13, -10.29), corner])
rail_reach(-85, 4, 1.38, [corner, station_walk, rail_north(488.53, 5.08),
                          rail_north(532.05, 6.08), rail_joint(201776848, -2, 538.73, 6.23)])


# The track at the last left off the railway street runs nearly at right
# angles to it. In this frame u increases from the corner towards the pines.
def yard(u, v):
    return rail_north(539+v, 12.1875-u)


def yard_joint(index, u, v):
    return rail_joint(201776848, index, 539+v, 12.1875-u)


# Raised barrier by the blue garages. Beyond the booth only garage access
# is evident. There is no driveway through the station or the back of No.2.
booth = yard_joint(4, 120.74, -5.08)
rail_reach(-86, 2, 3.78, [booth, yard(120.69, -11.12), yard(120.51, -38.41),
                          yard(119.37, -49.63)], 64)
# A narrow path outside the industrial wall, separate from the asphalt.
rail_reach(-87, 5, .82, [yard(21.3, 1.99), yard(56.86, .86), yard(88.45, -.62),
                          yard(118.2, -2.05), points(by_way[537907246])[0]])
# At the far end of No.13 the two side lanes share one crossing. The
# driveways terminate at the last visible accesses, rather than taking an
# assumed shortcut across the grass between Nos.9 and 10 or into the pines.
yard_turn = yard_joint(2, 222.73, 10.55)
rail_reach(-88, 2, 4.12, [yard_turn, yard(225.37, -2.14), yard(231.31, -30.13),
                          yard(231.23, -35.41), yard(227.6, -38.79), yard(208.36, -42.54)])
rail_reach(-89, 2, 3.96, [yard_turn, yard(220.42, 21.64),
                          yard(212.61, 58.73), yard(211.04, 66.84)])
# Along the flowerbeds of No.13, then across the entrance to the yard.
bed = yard(143.51, -7.89)
rail_reach(-90, 4, 1.29, [yard(137.11, -42.64), yard(136.98, -19.09), bed,
                          yard(178.02, -1.26), yard(215.74, 6.01), yard_turn])
rail_reach(-91, 4, 1.26, [yard(146.17, .27), yard(156.08, 2.67),
                           yard(210.98, 13.47), yard_turn])
# The lane between the brick blocks leads into a parking apron. From
# there a footpath, not an extension of the lane, enters the wooded strip.
rail_reach(-92, 5, 1.62, [points(by_way[201776848])[2], yard(263.53, 18.45),
                           yard(282.39, 21.91), yard(305.64, 26.52), yard(322.65, 24.7)])


# Parkovaya between the playing field and the five-storey blocks. Distances
# along / across the 2013 through drive to the sports hall. The municipal
# site outlines fix the corners, not the height or the design of the fence.
def park_field(u, v):
    c, s = math.cos(-1.7533088809550643), math.sin(-1.7533088809550643)
    return (round(-390.26 + c*u + s*v, 2), round(1333.24 - s*u + c*v, 2))


field_sites = {e['id']: e for e in read('schoolfield') if e['type'] == 'way'}
# The asphalt running strip can be seen behind the rounded boards. Reuse
# its length and orientation, independently of the adjacent service road.
track = LineString(points(field_sites[1349805131]))
add_area(track.buffer(1.76, cap_style='flat'), 'running')

# The two lines visible in the grass run together near the corner.
# The path curves behind the three cars alongside the ice rink.
field_join = park_field(-34.81, 58.22)
field_north = park_field(3.14, 25.84)
field_ne = points(by_way[1547887448])[5]
field_nw = points(by_way[1547887448])[-1]
rail_reach(-93, 5, 1.21, [field_north, park_field(-2.01, 29.1), park_field(-9.57, 37.2),
                          park_field(-22.21, 50.97), park_field(-29.91, 58.99),
                          park_field(-33.58, 60.47), field_join])
rail_reach(-94, 5, 1.18, [field_join, park_field(-39.79, 67.52), park_field(-39.29, 82.96),
                          park_field(-36.36, 95.23), park_field(-34.53, 99.87),
                          park_field(-33.61, 110.08), park_field(-33.79, 119.37), park_field(-35.61, 127.85),
                          park_field(-33.16, 163.19), field_nw])
rail_reach(-95, 5, 1.13, [field_join, park_field(-28.37, 47.42), park_field(-10.56, 22.50),
                          park_field(-4.81, 19.74), park_field(2.94, 10.83),
                          park_field(4.82, 8.53),
                          park_field(22.53, 14.49), park_field(92.28, 9.23),
                          park_field(170.19, 3.63), field_ne])
rail_reach(-96, 5, .99, [park_field(-4.81, 19.74), field_north,
                         park_field(13.13, 19.78), park_field(22.53, 14.49)])
# The diagonal path on the other side continues into the existing walk
# across the drive between Nos.6 and 8. Keep that node on the original line.
def field_link(key, index, u, v):
    x, z = park_field(u, v)
    c, s = math.cos(1.005), math.sin(1.005)
    return rail_joint(key, index, (x+421.53)*c - (z-1867.77)*s, (x+421.53)*s + (z-1867.77)*c)


field_link_north = field_link(1548047994, 0, -50.26, 65.64)
field_out = field_link(1549283406, 0, -8.67, -5.13)
rail_reach(-97, 5, 1.23, [field_out, park_field(-12.72, 1.87),
                          park_field(-42.48, 47.04), park_field(-49.82, 57.87), field_link_north])
rail_reach(-98, 4, 1.48, [field_link_north, park_field(-52.15, 70.53), park_field(-50.22, 91.63),
                          park_field(-48.52, 110.69), park_field(-45.03, 157.47),
                          park_field(-44.11, 167.9), field_nw])
# The entrance to the kindergarten faces the nursery, not a second
# through street. The gates face the two asphalt sidewalks.
rail_reach(-99, 4, 1.26, [points(by_way[1547887448])[4], park_field(163.8, -2.22),
                          park_field(94.61, 2.71), park_field(43, 6.05),
                          park_field(23.23, 6.43), park_field(19.45, 2.64),
                          park_field(11.25, -1.32),
                          park_field(4.21, -4.52), points(by_way[147248700])[-2]])
# Pedestrian / non-motorised entries to the school. Continue the short path
# from the front gate onto the plaza around the classroom wings.
rail_reach(-100, 4, 2.29, [points(by_way[1548786229])[-1], park_field(84.52, 143.36),
                            park_field(84.26, 139.28), park_field(83.99, 135.63)], 8)
rail_reach(-101, 4, 2.12, [points(by_way[1548786217])[-1], park_field(84.26, 139.28),
                           park_field(117.87, 136.54), points(by_way[1548786228])[0]], 8)
# The foot of No.6 is linked to the walk along Michurina behind its last
# balcony. There is no vehicular connection to the north side of the block.
rail_reach(-102, 5, 1.05, [park_field(-69.58, 168.69), park_field(-55.45, 167.23),
                           park_field(-44.11, 167.9)])
# The kindergarten at 1A had two barred entrances. The public network
# contains the stubs at either end but no motor route through the grounds.
garden_drive = points(by_way[1549283401])
rail_reach(-103, 2, 3.8, garden_drive[:2], 64)

# The two walking gaps either side of the main gates join the same sidewalk
# and converge again on the paved forecourt. Keep the centre gates shut.
school_walk = points(by_way[1548786229])
school_left = park_field(83.06, 160.08)
school_right = park_field(88.62, 159.57)
rail_reach(-104, 4, 1.21, [school_right,
                            park_field(88.7, 157.82), park_field(88.24, 155.23),
                            school_walk[-1]], 8)

# Stadium. The centre of the Michurina vehicle gate is closed. Separate
# the stub on the public side from the service apron inside the fence.
# Retain a continuous path through the adjacent pedestrian wicket.
stadium_drive = points(by_way[1004345794])
stadium_walk = points(by_way[1548047979])
stadium_joint = park_field(239.10, 118.05)
rail_reach(-105, 2, 4.12, [stadium_drive[0], stadium_joint, park_field(240.01, 131.06)], 64)
rail_reach(-106, 4, 1.83, [stadium_joint, stadium_walk[18]], 8)
rail_reach(-107, 4, 1.54, [points(by_way[1549030974])[-1], park_field(243.32, 146.46),
                            stadium_walk[20]], 8)
# Entrance landing and the narrow forecourt alongside the hall.
hall_corner = park_field(184.57, 21.49)
rail_reach(-108, 4, 2.13, [field_link(1547887448, 5, 173.92, 22.38),
                            field_link(147248703, 8, 178.1, 21.97),
                            hall_corner, park_field(188.55, 21.17)], 8)
rail_reach(-109, 4, 1.72, [field_link(1004345795, 1, 183.12, 4.06),
                            hall_corner, park_field(186.76, 48.47),
                            park_field(193.54, 50.03), stadium_walk[0]], 8)

# At the end of the orange block, the formal sidewalk turns into the
# yard. A narrow, discontinuously worn line continues along front gardens
# to the first driveway. Its shape is approximate, not a second road.
house_walk = field_link(1549300479, 1, 267.76, 158.02)
rail_reach(-110, 5, .76, [house_walk, park_field(275.03, 157.48), park_field(288.73, 155.2),
                          park_field(297.56, 154.04), park_field(310.7, 152.29),
                          park_field(322.73, 151.08), park_field(335.53, 149.57),
                          park_field(350.73, 147.4), park_field(357.79, 146.28),
                          park_field(371.94, 144.55), park_field(383.61, 143.34),
                          park_field(395.65, 141.86), park_field(403.55, 140.94),
                          park_field(415.1, 140.05), park_field(423.76, 140.24),
                          park_field(434.62, 140.14), field_link(201776849, 6, 443, 140.81)])

# November 2013 and December 2014 agree about the two ways around No.7.
# The south-western fork was at a different vertex on this winding arm.
old_court = autumn[201972128]
assert old_court['nodes'][0] == autumn[201972156]['nodes'][3] == 2119694219
assert old_court['nodes'][-2] == autumn[201972140]['nodes'][0] == 2119694268
assert old_court['nodes'][-3] == by_way[823576265]['nodes'][0] == by_way[1135453433]['nodes'][0]
assert by_way[201972140]['nodes'][-1] == by_way[201972156]['nodes'][0] == by_way[823576264]['nodes'][-1]
court_2013 = points(old_court)

# The entrance to Kindergarten No.2 is south of the junction. The zebra
# connects to the sidewalk by the gate. The walkway to the east of the
# stadium still joins at the T. There is no drive through the playground.
nursery = next(e for e in read('nursery') if e['id'] == 201483139)
assert nursery['tags']['barrier'] == 'fence'
add_area(Polygon(points(nursery)), 'green')
assert by_way[60228845]['nodes'][-9:-7] == [2117905325, 2114787500]
garden_cross = field_link(60228845, -9, 447.83, 132.22)
marks.append(['crossing', *garden_cross, ''])
garden_corner = park_field(443.59, 128.72)
garden_walk = park_field(447.55, 128.52)
garden_gate = park_field(450.81, 128.13)
garden_end = park_field(532.15, 123.11)
garden_bend = park_field(456.98, 107.48)
garden_side = park_field(518.37, 101.73)
rail_reach(-111, 4, 1.53, [park_field(447.96, 134.31), garden_cross, garden_walk])
rail_reach(-112, 4, 1.17, [garden_gate, park_field(453.00, 123.27), garden_bend,
                           park_field(484.36, 104.49), garden_side,
                           park_field(527.58, 110.02), garden_end])
# The loop behind the building is approximate. Both branches at the ends
# of the H are open. Keep the two enclosed verandas on the west side.
rail_reach(-113, 4, 1.38, [garden_bend, park_field(456.91, 73.24), park_field(460.32, 52.43),
                           park_field(503.16, 48.47), park_field(512.81, 54.83), garden_side])

# The two outlets to Frunze are already visible in October 2013. The
# short one passes the tiled end of Zheleznodorozhnaya 13. The footway
# runs past the shop steps, across the mouth of No.6's rear yard and
# turns up that yard. It does not go along the separating grass island.
shop_six = field_link(201483111, -2, 560.35, 114.74)
house_end = field_link(201483118, 1, 622.98, 76.85)
shop_lane = points(by_way[1549030975])[-1]
rail_reach(-114, 4, 1.57, [shop_lane, park_field(544.84, 121.04), shop_six,
                            park_field(570.81, 110.36), park_field(574.51, 108.26),
                            park_field(615.6, 87.18), park_field(619.87, 80.92), house_end])
# Worn walk from the drive past the small red-roofed pavilion to the
# Frunze sidewalk. There is no vehicular connection across the corner.
kiosk_turn = field_link(154319942, -2, 622.51, 100.56)
rail_reach(-115, 4, 1.57, [kiosk_turn, park_field(625.92, 96.53),
                            park_field(636.72, 91.14), park_field(640.37, 89.91),
                            points(by_way[270221545])[-11]])
yard_path = field_link(201483110, 0, 587.88, 139.13)
yard_corner = field_link(154319942, -2, 633.68, 127.51)
rail_reach(-116, 5, 1.21, [yard_path, park_field(592.15, 137.77), park_field(604.24, 134.88),
                           park_field(619.28, 132.25), yard_corner])

# At the two arms of Rabochaya, the later shop and its parking aisles
# replaced the former municipal baths. Both old node IDs survive on the
# residential streets, including the eastern end of the rear connection.
bath_quarter = {e['id']: e for e in read('bathhouse') if e['type'] == 'way'}
assert bath_quarter[201483107]['nodes'] == autumn[201483107]['nodes'] == [2114787394, 2114787400]
assert 201483107 not in by_way
bath_west = vertex(160393868, 2114787394)
bath_east = vertex(154319945, 2114787400)


def bath_plot(u, v):
    c, s = math.cos(-2.930257572553484), math.sin(-2.930257572553484)
    return (round(-581.95 + c*u + s*v, 2), round(1964.31 - s*u + c*v, 2))


def bath_link(key, index, u, v):
    x, z = bath_plot(u, v)
    c, s = math.cos(1.005), math.sin(1.005)
    return rail_joint(key, index, (x+421.53)*c - (z-1867.77)*s, (x+421.53)*s + (z-1867.77)*c)


def rear_joint(u):
    fraction = (u-164.55) / (227.46-164.55)
    return tuple(round(a+(b-a)*fraction, 2) for a,b in zip(bath_east,bath_west))


rear_west, rear_east = rear_joint(214.72), rear_joint(170.91)
rail_reach(201483107, 2, 3.78, [bath_west, rear_west, rear_east, bath_east])
# At the front a walkway to the steps continues the zebra crossing.
# The lateral path meets the same walkway at its first landing.
spa_lawn = bath_plot(190.17, 7.24)
rail_reach(-117, 4, 3.01, [vertex(929170938, 2752696845), spa_lawn, bath_plot(190.49, 12.01)])
rail_reach(-118, 5, 1.01, [vertex(154319945, 14087190930), bath_plot(183.08, 6.37), spa_lawn])
# The visible ruts at the cottages stop behind a continuous kerb until
# the broken surface beside the parking apron. Do not add a second mouth.
assert Point(points(by_way[60228869])[10]).distance(Point(bath_plot(101.24, -7.45))) < .03
ruts = [points(by_way[60228869])[10], bath_plot(101.75, -16.78), bath_plot(101.68, -25.19),
        bath_plot(99.06, -30.62), bath_plot(73.66, -33.24), bath_plot(54.75, -32.85),
        bath_plot(46.43, -30.91), bath_plot(40.53, -25.03), bath_plot(39.16, -14.83),
        bath_plot(36.17, -11.54), bath_plot(27.27, -10.14), bath_plot(15.33, -8.97)]
rail_reach(-119, 3, 2.71, ruts)
rail_reach(-120, 3, 2.83, [ruts[5], bath_plot(55.94, -21.54), bath_plot(60.54, -15.36),
                           bath_plot(69.23, -13.69)])
# The public forecourt has two separate entrances, on either side of
# the pizzeria. Keep their original downstream connections intact.
annex_gate = bath_link(201972142, 3, 143.73, -23.64)
rail_reach(-121, 2, 4.12, [annex_gate, bath_plot(122.46, -23.04), bath_plot(113.32, -22.91)])
annex_walk = bath_link(201972142, 2, 143.93, -33.09)
rail_reach(-122, 4, 1.68, [annex_walk, bath_plot(126.47, -32.93), bath_plot(125.68, -36.48)])
pizza_walk = bath_link(929170941, -2, 162.37, -32.64)
rail_reach(-123, 4, 2.26, [pizza_walk, bath_plot(162.11, -38.69)])
# The walk with the fork at No.3 crosses the lower end of Rabochaya
# only on foot. It goes to the six stairwells at the rear of the house.
apron = bath_link(270221545, -15, 156.49, -2.72)
along = bath_link(154319942, 0, 156.92, 24.44)
rail_reach(-124, 4, 1.32, [apron, bath_plot(156.71, 6.14), bath_plot(156.89, 20.11), along])
rail_reach(-125, 5, 1.04, [bath_plot(156.71, 6.14), vertex(154319945, 14087190930)])

# On Frunze the two entrances to the paved pocket meet before the factory
# barrier. The older through street by the baths is separate. Don't draw a
# motor link from this apron through the works to Lenina or Rabochaya.
assert points(by_way[147248698])[0] == points(by_way[938767971])[-1] == points(by_way[938767970])[0]
aisle = bath_link(938767971, 1, 248.41, 1.14)
rail_reach(-126, 2, 3.64, [aisle, bath_plot(244.97, 3.55), bath_plot(241.42, 3.89),
                           bath_plot(234.36, 3.99)])
# Connect each small path to the pavement itself, so the two doors remain
# accessible on foot even where the car park ends.
toward_eight = bath_link(60228869, 2, 266.31, -17.73)
rail_reach(-127, 5, .82, [toward_eight, bath_plot(266.01, -23.46), bath_plot(267.91, -30.95),
                           points(by_way[929170941])[2]])
health = bath_link(929170941, 1, 287.08, -33.21)
registry = bath_link(929170941, 1, 303.68, -33.31)
rail_reach(-128, 4, 1.85, [health, bath_plot(287.14, -36.62)])
rail_reach(-129, 4, 3.46, [registry, bath_plot(303.69, -35.14)])
# Worn diagonal at the north end of Lenina 78. Its eastern tip meets the
# footway by the service drive, not the carriageway of the main street.
cut = bath_link(929170941, 0, 333.15, -33.34)
rail_reach(-130, 5, 1.03, [cut, bath_plot(336.32, -31.19), bath_plot(352.99, -25.87),
                           points(by_way[270221545])[43]])

# West arm of Frunze, measured from Lenina, before the first bend.
def mo_plot(u, v):
    c, s = math.cos(-2.972894656329236), math.sin(-2.972894656329236)
    return (round(-952.63 + c*u + s*v, 2), round(2043.49 - s*u + c*v, 2))


def mo_link(key, index, u, v):
    x, z = mo_plot(u, v)
    c, s = math.cos(1.005), math.sin(1.005)
    return rail_joint(key, index, (x+421.53)*c - (z-1867.77)*s, (x+421.53)*s + (z-1867.77)*c)


# The slab walkway starts at the signed crossing and clock kiosk. It ends
# on the unpaved shoulder just short of the turn towards Lesnaya. Leave
# the private parking pads separate from through roads and the map graph.
north_walk = [mo_link(992753203, 1, 26.66, 6.36)]
for u, v in [(32.12, 6.28), (48.5, 6.22), (57.9, 6.28), (73.05, 6.17),
             (78.01, 5.85), (86.74, 6.44), (93.64, 6.49), (113.29, 6.49),
             (126.6, 6.85), (135.74, 6.99), (146.12, 7.39), (154.33, 7.33),
             (174.24, 7.16), (189.94, 5.91), (195.17, 5.97), (202.45, 6.94), (215.13, 6.62),
             (218.43, 6.35), (231.72, 6.43), (254.56, 6.55), (278.26, 6.31),
             (291.39, 6.15), (302.13, 5.19)]:
    north_walk.append(mo_plot(u, v))
rail_reach(-131, 4, 1.31, north_walk)
# A few short gravel drives, clearly visible between adjacent properties.
# The lateral pavement crosses them continuously. Preserve their shared
# vertices, leave the verge intact elsewhere and stop before each gate.
for k, ix, u, width, end in [(-132, 4, 73.05, 2.92, 8.31),
                              (-133, 8, 113.29, 3.12, 8.44),
                              (-134, 12, 154.33, 2.86, 8.22),
                              (-135, 18, 218.43, 3.15, 7.19),
                              (-136, 20, 254.56, 3.29, 8.43)]:
    start = mo_link(60228853, 1, u, 0)
    rail_reach(k, 3, width, [start, north_walk[ix], mo_plot(u+.05, end)], 64)
for k, u, v, section, offset in [(-137, 95.43, -6.78, 0, -.44),
                                  (-138, 139.28, -6.94, 0, .18),
                                  (-139, 177.58, -7.46, 1, -.29),
                                  (-140, 197.52, -8.01, 1, -.29),
                                  (-141, 218.77, -8.55, 1, -.65),
                                  (-142, 261.38, -6.58, 3, -.29)]:
    road = mo_link(60228853, 1, u-offset, 0)
    walk = mo_link(992753204, section, u, v)
    rail_reach(k, 3, 2.67, [road, walk, mo_plot(u+offset, -9.23 if k in (-137, -142) else -9.7)], 64)

# Along Mochalina the paving is continuous across the last house apron.
# The sand opening behind the opposite property splits along the tree
# line. Stop both ruts inside that clearing (no known link to Lesnaya).
garage_turn = mo_link(867289121, 2, 377.78, -3.08)
garage_paving = mo_link(810112722, 1, 378.06, -8.54)
rail_reach(-143, 2, 3.18, [garage_turn, garage_paving, mo_plot(378.53, -15.44),
                            mo_plot(378.73, -21.31)], 64)
park_edge = mo_link(867289121, 3, 398.02, -12.02)
sand_fork = mo_plot(400.83, -1.32)
rail_reach(-144, 3, 3.64, [park_edge, mo_plot(398.84, -6.71), sand_fork, mo_plot(401.79, 10.77),
                            mo_plot(405.13, 23.03), mo_plot(407.36, 31.7)])
rail_reach(-145, 3, 2.77, [sand_fork, mo_plot(409.51, 2.39), mo_plot(420.27, 5.32),
                            mo_plot(431.31, 7.67)])
# Three distinct approaches on the inside of the wooded bend. Their
# rough ends lie outside the boundary of relation 11933716. The gaps
# between them are grass, without a continuous motor road along the wall.
grove_west = mo_link(867289121, 4, 498.7, -79.17)
grove_mid = mo_link(867289121, 6, 650.18, -102.22)
grove_east = mo_link(867289121, 6, 732.16, -96.88)
rail_reach(-146, 3, 3.78, [grove_west, mo_plot(504.08, -73.24), mo_plot(521.61, -61.71),
                            mo_plot(534.73, -55.01), mo_plot(544.43, -52.14), mo_plot(553.77, -49.67)])
rail_reach(-147, 3, 3.21, [grove_mid, mo_plot(650.31, -95.54), mo_plot(651.49, -84.92),
                            mo_plot(650.21, -71.48), mo_plot(648.1, -60.3)])
rail_reach(-148, 3, 3.23, [grove_east, mo_plot(732.07, -91.21), mo_plot(729.24, -77.4),
                            mo_plot(723.92, -65.83), mo_plot(713.52, -55.68), mo_plot(705.4, -47.41)])

# Two different crossings serve the sanatorium. The first is opposite
# the gates and touches the long footway. The signed path through the wood
# crosses the footway separately to the west of this short connector.
resort_entry = vertex(325356394, 9266831961)
resort_walk = mo_link(992753205, 8, 1152.15, 18.74)
resort_stop = mo_link(325356394, 10, 1266.4, 57.29)
resort_path = LineString(points(by_way[519137490])[:2])
resort_paving = LineString(points(by_way[992753205])[8:10])
intersection = resort_path.intersection(resort_paving)
assert intersection.geom_type == 'Point'
resort_corner = tuple(round(d, 2) for d in intersection.coords[0])
for way, edge, index in [(519137490, resort_path, 0), (992753205, resort_paving, 8)]:
    rail_stubs.setdefault(way, []).append((index, edge.project(intersection), resort_corner))
rail_reach(-149, 5, 1.24, [resort_walk, resort_entry])
marks.append(['crossing', *resort_entry, ''])

# The entrance shared by the workshops is a fork, not three separate
# streets. Preserve its three mapped junctions and the end by the gate.
def service_plot(w, t):
    c, s = math.cos(.221), math.sin(.221)
    return mo_plot(1259 + c*w + s*t, 129.1 - s*w + c*t)


service_walk = mo_link(1004345740, 0, 1307.12, 87.97)


# At the first row of cottages the houses and their front gardens make
# a smaller angle than the bend in the road. These measured extents are
# rounded, and several joined outlines are split at the change of roof.
def titov_plot(u, v):
    c, s = math.cos(.221), math.sin(.221)
    return mo_plot(1345.1 + c*u + s*v, 76.3 - s*u + c*v)


# The concrete path continues in front of the gardens. A gravel turn
# crosses it at grade, shared by a pair of houses in each case.
def titov_drive(key, index, u, v, mouth, width, end):
    edge = LineString(points(by_way[325356394])[index:index+2])
    end_on_main = edge.project(Point(titov_plot(u, v)))
    joint = tuple(round(d, 2) for d in edge.interpolate(end_on_main).coords[0])
    rail_stubs.setdefault(325356394, []).append((index, end_on_main, joint))
    step = titov_plot(*mouth)
    rail_reach(key, 3, width, [joint, step, *[titov_plot(*p) for p in end]], 64)
    return step


poplars_drive = titov_drive(-151, 16, 86.47, -7.64, (86.98, -.98), 3.04,
                            [(88.76, 8.29), (90.36, 18.37)])
green_drive = titov_drive(-152, 17, 108.99, -9.89, (109.54, -3.32), 3.21,
                          [(110.13, 5.29), (112.51, 18.59)])
ornate_drive = titov_drive(-153, 17, 135.94, -12.65, (136.48, -5.75), 3.44,
                           [(137.42, 1.07), (136.39, 5.25)])


def meadow_plot(u, v):
    c, s = math.cos(.269), math.sin(.269)
    return titov_plot(155.03 + c*u + s*v, -14.61 - s*u + c*v)


def meadow_node(way, index, u, v):
    edge = LineString(points(by_way[way])[index:index+2])
    station = edge.project(Point(meadow_plot(u, v)))
    foot = edge.interpolate(station)
    joint = round(foot.x, 2), round(foot.y, 2)
    rail_stubs.setdefault(way, []).append((index, station, joint))
    return joint


# The two gravel paths skirt opposite sides of the stop. The back
# approach meets Mochalina before Shishkina, at its own junction.
shop_exit = meadow_node(1004345731, len(by_way[1004345731]['nodes'])-2, 1678.63, 44.20)

# Two wheel tracks cross the paving and meet at the building site. They
# serve a private lot. The separate public descent is OSM way 446901341.
elm_in = meadow_node(325356394, 18, 19.2, .88)
elm_out = meadow_node(325356394, 18, 44.58, 2.05)
elm_path, clay_path = meadow_plot(19.77, 7.69), meadow_plot(45.26, 8.19)
clay_fork = meadow_plot(42.69, 16.91)
rail_reach(-154, 3, 3.04, [elm_in, elm_path, meadow_plot(20.31, 11.62),
                            meadow_plot(22.75, 14.15), meadow_plot(27.54, 15.92),
                            meadow_plot(36.75, 16.21), clay_fork, meadow_plot(45.91, 13.93),
                            clay_path, elm_out], 64)
rail_reach(-155, 3, 3.09, [clay_fork, meadow_plot(44.18, 21.76),
                            meadow_plot(48.93, 30.15), meadow_plot(52.14, 33.02)], 64)
bank_path = meadow_node(446901341, 0, 138.44, 7.16)
rail_reach(-150, 4, 1.44, [service_walk] + [mo_plot(u, v) for u, v in [
    (1313.4, 88.96), (1325.48, 88.66), (1332.38, 87.28), (1354.5, 80.4),
    (1377.7, 73.38), (1388.8, 69.86)]] + [
    titov_plot(58.62, 1.83), titov_plot(72.97, .44), poplars_drive, green_drive,
    titov_plot(120.29, -4.37), ornate_drive, titov_plot(148.34, -6.86),
    titov_plot(157.49, -8.13), titov_plot(166.41, -9.93), elm_path, clay_path,
    meadow_plot(55.45, 8.46), meadow_plot(85.32, 8.14), meadow_plot(111.43, 7.83),
    bank_path, meadow_plot(162.6, 4.96), meadow_plot(186.22, 2.95),
    meadow_plot(213.21, .29), meadow_plot(243.16, -2.52), meadow_plot(265.23, -4.65),
    meadow_plot(278.09, -5.97), meadow_plot(294.07, -7.86), meadow_plot(315.61, -10.16),
    meadow_plot(332.05, -11.77), meadow_plot(343.62, -13.27),
    meadow_plot(349.84, -13.72), meadow_plot(371.48, -14.52),
    meadow_plot(379.72, -14.94), meadow_plot(381.11, -20.51),
    meadow_plot(383.01, -20.74), meadow_plot(386.97, -18.97)])

# Gate through the flower beds, paved forecourt and rear lane. The paving
# continues up to the open doors in the iron fence. Keep it pedestrian.
parish_gate = meadow_plot(387.62, -13.51)
parish_corner = meadow_plot(387.36, 6.68)
rail_reach(-156, 4, 2.57, [meadow_plot(386.97, -18.97), parish_gate,
                             meadow_plot(387.46, -3.12), parish_corner,
                             meadow_plot(389.21, 14.52), meadow_plot(394.5, 18.41),
                             meadow_plot(394.61, 23.61), meadow_plot(394.74, 26.87)])
# Walk under the canopy between the two towers. The zebra meets the two
# verges separately rather than extending across the dirt road to Nezhury.
parish_zebra = meadow_node(325356394, 21, 431.73, -29.71)
marks.append(['crossing', *parish_zebra, ''])
rail_reach(-157, 4, 1.65, [meadow_plot(386.97, -18.97), meadow_plot(389.16, -19.61), meadow_plot(390.11, -20.72),
                            meadow_plot(393.91, -21.19), meadow_plot(399.8, -21.09), meadow_plot(405.78, -19.14),
                            meadow_plot(413.82, -19.21), meadow_plot(419.31, -20.89),
                            meadow_plot(432.38, -24.21), parish_zebra, meadow_plot(431.16, -34.51)])
rail_reach(-158, 4, 1.58, [parish_corner, meadow_plot(383.36, 3.91),
                            meadow_plot(376.49, .91), meadow_plot(367.79, -.81)])
rail_reach(-159, 4, 1.29, [meadow_plot(431.16, -34.51), meadow_plot(412.36, -32.17),
                            meadow_plot(391.23, -29.77), meadow_plot(370.23, -27.54),
                            meadow_plot(362.54, -26.68)])
# A narrow strip of paving on the river side, crossing the unsealed
# lane without a break. The track on the forest side has no paved walk.
orchard_lane = meadow_node(877936690, 3, 446.71, -24.21)
rail_reach(-160, 4, 1.18, [meadow_plot(432.38, -24.21), orchard_lane,
                            meadow_plot(451.35, -24.18), meadow_plot(463.17, -22.68),
                            meadow_plot(466.58, -22.71), meadow_plot(470.32, -21.87),
                            meadow_plot(480.24, -20.57), meadow_plot(491.79, -19.14),
                            meadow_plot(499.26, -18.61), meadow_plot(502.66, -18.32),
                            meadow_plot(509.71, -17.58), meadow_plot(515.98, -16.34),
                            meadow_plot(524.21, -14.77), meadow_plot(528.47, -14.36),
                            meadow_plot(536.31, -13.27), meadow_plot(546.48, -11.85),
                            meadow_plot(561.49, -9.61),
                            meadow_plot(566.87, -8.67), meadow_plot(578.39, -6.86),
                            meadow_plot(585.36, -5.40), meadow_plot(598.59, -3.72)])
rail_reach(-161, 4, 1.18, [meadow_plot(598.59, -3.72), meadow_plot(604.74, -2.69),
                            meadow_plot(612.93, -1.11), meadow_plot(618.11, -.22),
                            meadow_plot(627.49, 1.09), meadow_plot(634.58, 2.2),
                            meadow_plot(639.24, 3.04), meadow_plot(644.81, 3.84)])
rail_reach(-162, 4, 1.24, [meadow_plot(691.18, .64), meadow_plot(695.61, 1.37),
                            meadow_plot(701.02, 2.19), meadow_plot(705.42, 2.91),
                            meadow_plot(709.81, 3.49), meadow_plot(720.98, 5.34),
                            meadow_plot(724.98, 5.96), meadow_plot(733.1, 7.32),
                            meadow_plot(741.21, 8.53), meadow_plot(744.62, 9.02),
                            meadow_plot(750.4, 9.97), meadow_plot(760.02, 11.38),
                            meadow_plot(763.71, 11.94), meadow_plot(766.42, 11.81),
                            meadow_plot(770.96, 12.63), meadow_plot(780.12, 14.31),
                            meadow_plot(785.8, 15.18), meadow_plot(790.1, 15.79)])
rail_reach(-163, 5, .84, [meadow_plot(714.09, 21.83), meadow_plot(718.19, 22.33),
                          meadow_plot(724.61, 23.41), meadow_plot(730.13, 24.16),
                          meadow_plot(734.09, 24.41), meadow_plot(739.58, 25.49),
                          meadow_plot(743.64, 26.38), meadow_plot(747.02, 26.98),
                          meadow_plot(754.39, 28.19), meadow_plot(760.86, 29.11),
                          meadow_plot(762.98, 29.25)])
rail_reach(-164, 4, 1.24, [meadow_plot(790.1, 15.79), meadow_plot(795.55, 16.65),
                            meadow_plot(798.97, 17.21), meadow_plot(801.21, 17.03),
                            meadow_plot(805.81, 17.74), meadow_plot(810.56, 18.59),
                            meadow_plot(816.49, 19.51), meadow_plot(820.49, 20.14),
                            meadow_plot(822.33, 21.05), meadow_plot(827.74, 21.94),
                            meadow_plot(833.08, 22.97), meadow_plot(839.95, 23.88),
                            meadow_plot(846.2, 24.9)])
rail_reach(-165, 4, 1.22, [meadow_plot(846.2, 24.9), meadow_plot(849.161, 25.184),
                            meadow_plot(854.19, 25.639), meadow_plot(859.584, 26.22),
                            meadow_plot(860.941, 26.456), meadow_plot(868.316, 27.221),
                            meadow_plot(873.49, 27.785), meadow_plot(877.211, 28.76)])

# In November 2013 all four arms met at the same OSM node. The
# offset was within one open flare; the signal and the two separate
# joints from the later alignment would give two consecutive turns.
bypass_2013 = points(autumn[60228853])[autumn[60228853]['nodes'].index(748235750)]
marks.append(['crossing', *meadow_plot(673.43, 3.23), ''])

# The two zebras are perpendicular, one on each leg by the kindergarten.
# Use the actual sidewalk joints. The separate service lane mouths to
# the former dormitory were unpainted in 2013.
marks.extend([['crossing', *vertex(364460501, 3685052247), ''],
              ['crossing', *vertex(248990141, 4586496640), '']])
# At the edge of the survey the point layer misses this crossing.
# Use the common vertex of the road and railway, not an interpolated point.
assert vertex(866328551, 719097912) == vertex(474201707, 719097912)
marks.append(['rail_crossing', *vertex(866328551, 719097912), ''])
# Branch in the pine forest. Keep the nearly southward mapped lane and
# the uncharted approach to the parking lot separate. All coordinates
# below are in metres in the local frame of the poplar avenue.
def bor_plot(t, v):
    return round(-4471.51-.989521*t+.144319*v, 2), round(4294.48-.144319*t-.989521*v, 2)


hotel_fork = bor_plot(971.92, 83.41)
gravel_entry = bor_plot(1026.85, 69.55)
rail_reach(-166, 2, 2.98, [hotel_fork, bor_plot(988.4, 78.51), bor_plot(1007.05, 73.47),
                           bor_plot(1016.72, 70.99), gravel_entry, bor_plot(1032.07, 69.25),
                           bor_plot(1037.32, 69.53), bor_plot(1043.45, 70.25),
                           bor_plot(1048.19, 70.89), bor_plot(1054.29, 72.19),
                           bor_plot(1062.72, 74.67), bor_plot(1076.08, 79.49),
                           bor_plot(1098.31, 87.37), bor_plot(1125.96, 96.54),
                           bor_plot(1147.02, 102.96)])
# Narrow, open leaf in the wider metal gate. The drive to the right of
# it is independent and remains open under the cantilevered sign.
hotel_wicket = bor_plot(1045.67, 64.42)
rail_reach(-167, 4, 1.12, [gravel_entry, bor_plot(1037.46, 65.49), hotel_wicket,
                           bor_plot(1051.32, 63.53), bor_plot(1064.75, 58.86)])


def round_bends(guide):
    # Join survey points with the bisector tangent. Keep the original
    # centres at every junction and limit overshoot at unequal legs.
    legs = [complex(b[0]-a[0], b[1]-a[1]) for a, b in zip(guide, guide[1:])]
    route = [guide[0]]
    for k, leg in enumerate(legs):
        left = legs[k-1] if k else leg
        right = legs[k+1] if k+1 < len(legs) else leg
        start = left/abs(left) + leg/abs(leg)
        end = leg/abs(leg) + right/abs(right)
        if abs(start-end) > .073 or abs(start) < 1.99 or abs(end) < 1.99:
            a = start/abs(start)*min(abs(leg), abs(left), 16)/3
            b = leg - end/abs(end)*min(abs(leg), abs(right), 16)/3
            n = max(3, min(9, math.ceil(abs(leg)/3.2)))
            for j in range(1, n):
                t = j/n
                p = complex(*guide[k]) + 3*t*(1-t)*((1-t)*a+t*b) + t**3*leg
                route.append((round(p.real, 2), round(p.imag, 2)))
        route.append(guide[k+1])
    return route


# At the terminus the more recent paving of 810112729 crosses the
# 2013 parking fan. Use the clear strip behind it, keeping the nodes
# shared with the road into the forest and the walk towards Kooperativnaya.
dok_angle = 2.3769270305046627


def dok_location(b, t):
    c, s = math.cos(dok_angle), math.sin(dok_angle)
    return round(-1824.03427691 + b*c + t*s, 2), round(3633.51008139 - b*s + t*c, 2)


def dok_crossing(source):
    line = LineString(points(by_way[223729668])[1:3])
    station = line.project(Point(source))
    pt = line.interpolate(station)
    joint = round(pt.x, 2), round(pt.y, 2)
    rail_stubs.setdefault(223729668, []).append((1, station, joint))
    return joint


# Both contemporary surveys put the forest road at the same location by
# the lamps. Resolve the intersection on the modern carriageway and move
# the shared trail node on the same line. Do not disconnect the paths.
old_lane = LineString(points(autumn[201972147])[:2])
assert autumn[201972147]['nodes'][0] == lanes_2014[201972147]['nodes'][0] == 2119693959
forest_joint = old_lane.intersection(LineString(points(by_way[223729668])[3:6]))
tail0, tail1 = points(by_way[589776874])[-2:]
forest_trail = old_lane.intersection(LineString([tail0, tuple(2*y-x for x,y in zip(tail0, tail1))]))
assert old_lane.distance(Point(points(lanes_2014[201972147])[0])) < .4
for node, joint in [(2119693959, forest_joint), (5631880277, forest_trail)]:
    x, z = vertex(201972147, node)
    assert 7 < joint.distance(Point(x, z)) < 9
    court_offsets[node] = joint.x-x, joint.y-z


assert not {270221582, 270221550}.intersection(by_way)
memorial_path = points(lanes_2014[270221582])
turning_path = points(lanes_2014[270221550])
court_path = points(lanes_2014[270221534])[:7]
junctions = points(by_way[270221547])
assert turning_path[-1] == memorial_path[0] and court_path[5] == turning_path[0]
assert court_path[0] == junctions[2] and memorial_path[-2] == junctions[1]
dok_walk = dok_crossing(memorial_path[0])
yard_walk = dok_crossing(court_path[3])
# The first metres leave the modern axis slightly further north to
# pass the parked bus. Route round the visible gable instead of cutting
# through the building. Rejoin the surveyed path before the side drive.
rail_reach(270221582, 5, 1.53, [dok_walk, dok_location(-34.41, 606.89),
                                 dok_location(-38.91, 607.226), dok_location(-40.023, 604.67),
                                 memorial_path[1], dok_location(-42.11, 594.296),
                                 dok_location(-45.294, 592.133), dok_location(-55.257, 587.694),
                                 dok_location(-57.27, 587.484), *memorial_path[3:]])
# Restore the two crossings as walks, without assuming painted stripes.
rail_reach(270221550, 5, 1.28, [*turning_path[1:3], dok_walk])
rail_reach(-168, 4, 1.38, [court_path[0], dok_location(-65.262, 638.951),
                            dok_location(-45.276, 644.287), yard_walk,
                            court_path[4], court_path[5]])


for e in street_items:
    tags = e['tags']
    kind = tags.get('highway', 'rail')
    name = tags.get('name', '')
    if e['type'] == 'node':
        if e['id'] == 12486759526:
            marks.append([kind, *bhz_paint, name])
            continue
        # The side access behind the museum is unpainted in October 2013.
        # Keep the footway joint and the actual zebras on all three arms.
        if e['id'] in (9266832109, 9266832118, 9266832125, 9266832151, 9266832255):
            continue
        # The paired crossing tags at Parkovaya are seven metres apart.
        # Keep the older paint position and both walk graph connections.
        # At Michurina the older crossing runs across Michurina only.
        if e['id'] in (14068576875, 14078487474):
            continue
        # At the dairy the 2013 shelter was by the clock pavilion beyond
        # Lesnaya. The two signal heads at Frunze are later additions.
        # The 2013 stop faced the broad side of the supermarket.
        if e['id'] == 9266831940:
            # The open waiting bay on the forest side in 2013.
            marks.append([kind, *meadow_plot(929.86, -81.55), name])
            continue
        if e['id'] == 8617264538:
            marks.append([kind, *meadow_plot(893.68, 26.87), name])
            continue
        if e['id'] in (746628120, 748234996, 9266831937, 9266831936):
            continue
        if e['id'] == 9266832159:
            # At the dirt drive opposite the descent to Lesnaya the
            # paving gives way to ruts. No foot-crossing signs here.
            continue
        if e['id'] == 2752696821:
            # At the tin shelter the 2013 bars lie on the approach side
            # of the gravel bay. Do not shift the OSM road node with them.
            marks.append([kind, *resort_stop, name])
            continue
        if e['id'] == 5062679972:
            marks.append([kind, *boulevard(1221.14, 3.78), name])
            continue
        if e['id'] == 14081709161:
            # 2013 had two marked crossings, at the end of the northbound
            # stop and BETWEEN the offset drives to the club and No.74.
            # Keep the current crossing node in the graph for the footway.
            line = next(r for r in street_items if r['type'] == 'way' and r['id'] == 201483133)
            loc = dict(zip(line['nodes'], points(line), strict=True))
            before = LineString([loc[2117905414], loc[e['id']]])
            marks.append([kind, *(round(c, 2) for c in before.interpolate(-57.4).coords[0]), name])
            between = LineString([loc[4534903115], loc[2117905361]])
            centre = between.interpolate(.5, normalized=True)
            marks.append([kind, *(round(c, 2) for c in centre.coords[0]), name])
            continue
        marks.append([kind, *street_point(e['id'], xy(e['lon'], e['lat'])), name])
        continue
    # No shop or parking court stood on the bathhouse lawn in 2013.
    if e['id'] in (1548793276, 1548793277, 1548793278, 1548793279, 1548793280,
                   1548793281, 1548793282, 1549283421):
        continue
    if e['id'] in (1349805125, 1349805126, 1548824788, 929170950, 929170951):
        continue
    # The 2013 view across Lenina at No.96 shows grass and an undeveloped
    # plot. Keep the pavement and the residential loop behind 109 and 111.
    if e['id'] in (929165418, 929165419, 1548824791, 1548824792, 938797737):
        continue
    # The parking loop in front of No.71 belongs to the later arts centre.
    # A building site was fenced off here in October 2013. No public road
    # through the fence, nor a paved connection from the pool to that loop.
    if e['id'] in (457326477, 1548268746, 1548268747, 1548268748, 1549283395):
        continue
    name = road_labels.get(e['id'], name)
    # The lay-by in the October view begins at the stop, not at Lesnaya.
    # Its apron is set out against the pavilion in city-dairy.js.
    if e['id'] == 1549030966:
        continue
    if tags.get('area') == 'yes' or tags.get('amenity') == 'parking':
        for polygon in regions(e):
            if e['id'] == 364465984:
                # The earlier nose-in bays stopped at the side door of the
                # restaurant. Keep the footway behind and the corner lawn.
                polygon = polygon.intersection(Polygon([
                    boulevard(u, v) for u, v in [(995, -22), (1053, -22), (1053, 0), (995, 0)]
                ]))
            add_area(polygon, 'parking' if tags.get('amenity') == 'parking' else 'square')
        continue
    guide = [street_point(node, p) for node, p in zip(e['nodes'], points(e), strict=True)]
    for index, _, joint in sorted(rail_stubs.get(e['id'], []), reverse=True):
        guide.insert(index+1, joint)
    # The unsealed approach bends round the front steps of the shop.
    # Preserve the shared endpoints of both lanes on Mochalina.
    if e['id'] == 589793983:
        guide[1:1] = [meadow_plot(u, v) for u, v in [
            (668.16, -2.729), (668.478, -6.488), (669.413, -12.979),
            (670.231, -18.755), (672.933, -28.397), (673.784, -34.96),
        ]]
    # Keep every shared vertex, including the two paths into the woods.
    # Round off only the isolated corners. The inside of the main bend
    # sits clear of the separate paved walk beside it all the way around.
    if e['id'] == 867289121:
        start = guide.index(points(e)[5])
        guide[start:start+2] = [mo_plot(u, v) for u, v in [
            (521.3, -94.45), (526.4, -97.8), (531.42, -100.55), (536.72, -102.87),
            (541.92, -104.57), (547.25, -105.88), (552.72, -106.83), (558.47, -107.34),
            (564.56, -107.57), (571.28, -107.4)]]
        guide[-1:-1] = [mo_plot(848.48, -88.62), mo_plot(860.11, -87.99), mo_plot(867.34, -87.67)]
    if e['id'] == 867289120:
        guide[1:1] = [mo_plot(876.82, -85.34), mo_plot(880.96, -83.13),
                      mo_plot(884.77, -80.51), mo_plot(894.23, -72.37)]
    if e['id'] == 992753205:
        # Past the crossing the same paving runs around the OUTSIDE of
        # the turn, then follows the verge. Avoid cutting the fork corner.
        guide[1:1] = [mo_plot(881.54, -87.49), mo_plot(884.46, -86.41),
                      mo_plot(888.28, -83.86), mo_plot(898.17, -75.71)]
    if e['id'] == 325356394:
        # Keep the oblique path joint and the gravel mouth. Ease back
        # through two short arcs to the short straight beside the fence.
        start = guide.index(points(e)[2])
        guide[start:start+2] = [guide[start], mo_plot(1013.47, 18.21), mo_plot(1018.81, 19.65),
                                mo_plot(1024.11, 20.34), mo_plot(1039.46, 21.08)]
    # Retain the junction with Shishkina and the footway endpoint. Add
    # a shallow lead-in to the bend so the outside verge is continuous.
    if e['id'] == 325356394:
        start = guide.index(points(e)[8])
        guide[start:start+3] = [mo_plot(u, v) for u, v in [
            (1212.89, 32.01), (1220.28, 32.71), (1226.49, 33.67),
            (1232.97, 35.55)]] + [points(e)[9]] + [mo_plot(u, v) for u, v in [
                (1244.37, 40.55), (1249.12, 43.48), (1253.71, 47.09)]]
        start = guide.index(points(e)[13])
        guide[start+1:start+2] = [mo_plot(u, v) for u, v in [
            (1291.58, 75.58), (1298.5, 78.67), (1305.48, 80.81), (1312.41, 81.89)]]
        start = guide.index(points(e)[15])
        guide[start+1:start+1] = [mo_plot(u, v) for u, v in [
            (1325.93, 81.63), (1331.1, 80.55), (1345.1, 76.34), (1363.9, 70.53)]]
        guide[-1:] = [meadow_plot(u, v) for u, v in [
            (877.32, 35.5), (887.61, 35.82), (896.6, 34.87),
            (904.91, 32.544), (912.66, 29.3)]] + [bypass_2013]
    if e['id'] == 146623628:
        guide[-3:] = [bypass_2013]
    if e['id'] == 1004345735:
        guide[0] = bypass_2013
    if e['id'] == 1004345731:
        guide[:1] = [bypass_2013, meadow_plot(929.48, 21.58), meadow_plot(939.616, 18.16)]
    if e['id'] == 866328549:
        # Keep the eastern fork of the forest path on the same road node.
        # The short street crosses the grass at a different angle from
        # the gravel corner at the back of the shop.
        assert e['nodes'] == [2396250715, 4441209711, 4441209708, 8074923174, 4441209707]
        assert e['nodes'][0] == by_way[866328551]['nodes'][0]
        assert e['nodes'][-1] == by_way[446901350]['nodes'][0] == by_way[589776873]['nodes'][-1]
        a, b, c, d, bend = guide
        guide = [a, meadow_plot(1685.464, 33.485), meadow_plot(1684.675, 28.065),
                 meadow_plot(1683.847, 21.621), meadow_plot(1682.627, 10.281), b,
                 meadow_plot(1680.139, -13.511), meadow_plot(1679.301, -19.509),
                 meadow_plot(1678.631, -23.263), meadow_plot(1677.935, -26.205), c,
                 meadow_plot(1675.798, -31.881), d, meadow_plot(1672.469, -36.651), bend]
    if e['id'] == 589776873:
        # Keep *all* survey nodes, especially the six path crossings.
        # Between consecutive points on the bends, ease into the tangent
        # of the next segment. Cap handles on long asymmetric corners.
        assert guide[0] in points(by_way[1004345736])
        assert guide[-1] == points(by_way[446901350])[0]
        for branch in (589793970, 589776872, 804410716, 804410709, 804410717, 804410718):
            assert len(set(points(by_way[branch])).intersection(guide)) == 1
        guide = round_bends(guide)
    if e['id'] == 136993562:
        # The unbroken chord across the split would run through the
        # foot of the fifth trestle. Keep both common nodes with
        # Nezhegolskoye Shosse and the southbound ramp, and retain the
        # crossing on the bridge centreline. Ease in and out of a short
        # straight parallel to the raised divider, in the LOWER plane.
        assert guide[0] in points(by_way[325356744])
        assert guide[1] == points(by_way[44948990])[-1]
        a, b = points(by_way[44948981])
        vx, vz = ((b[0]-a[0])/math.dist(a, b), (b[1]-a[1])/math.dist(a, b))

        def throat(offset):
            t = 79.68 + .193 * offset
            return (round(a[0]+t*vx+offset*vz, 2), round(a[1]+t*vz-offset*vx, 2))

        def cubic(start, end, p, q):
            for i in range(1, 7):
                t = i/6
                yield tuple(round((1-t)**3*x + 3*t*(1-t)*((1-t)*u+t*v) + t**3*y, 2)
                            for x, u, v, y in zip(start, p, q, end))

        first, last = throat(-6.19), throat(5.99)
        approach = list(cubic(guide[0], first, (-2212.32, 3830.69), throat(-9.85)))
        out = list(cubic(last, guide[1], throat(9.43), (-2188.4, 3832.78)))
        guide = [guide[0], *approach, last, *out[:-1], *round_bends(guide[1:])]
    if e['id'] in (44948989, 44948990, 258500485, 258500486, 136993560):
        # The turns around the two planted islands have no sharp corner.
        # Preserve the shared points of every spur.
        if e['id'] == 44948990:
            # Stay tangent at the fourth road crossing under the bridge.
            p, q = guide[-3:-1]
            guide[-2:-2] = [tuple(round(x+(y-x)*t, 2) for x, y in zip(p, q))
                            for t in (.56, .82, .937)]
        guide = round_bends(guide)
    if e['id'] == 44948984:
        # Keep the railway-side tangent, the two forecourt exits and
        # both woodland paths. Short shoulders localise the curvature
        # to the approach and departure of the bend.
        for other in (1004292898, 1004292899, 589846116, 849575409, 223729668):
            count = len(set(guide).intersection(points(by_way[other])))
            assert count == (2 if other == 1004292899 else 1)
        p0, p1 = guide[2:4]
        q0, q1 = guide[12:14]
        def lead(start, end):
            t = 17.5 / math.dist(start, end)
            return tuple(round(u+(v-u)*t, 2) for u, v in zip(start, end))
        guide.insert(13, lead(q0, q1))
        guide.insert(3, lead(p1, p0))
        guide = round_bends(guide)
    if e['id'] == 223729668:
        # The last 135 m of the approach adjoin a gentle left bend.
        # Cubic segments with one shared tangent at each survey point
        # remove the two angular changes in the opposite lane. A shorter
        # control leg on the long side keeps the start nearly straight.
        assert guide[-1] == points(by_way[44948984])[-1]
        p, q = guide[-1], guide[-2]
        ux, uz = ((q[0]-p[0])/math.dist(p, q), (q[1]-p[1])/math.dist(p, q))
        def approach(t, side):
            return round(p[0]+t*ux+side*uz, 2), round(p[1]+t*uz-side*ux, 2)
        a, b = guide[-5:-3]
        t = 25 / math.dist(a, b)
        tail = tuple(round(v+(u-v)*t, 2) for u, v in zip(a, b))
        # A leading straight followed by a constant increase in heading.
        axis = [p, approach(63, -1.935), approach(97, -2.265),
                q, guide[-3], b, tail]
        curve = [p]
        slopes = [-.042, -.019, .025, .132, .367, .523, .547]
        for j, (first, last) in enumerate(zip(axis, axis[1:])):
            d = math.dist(first, last)
            n = 1 if j == 0 else math.ceil(d/4.5)
            controls = []
            for pt, angle, step in [(first, slopes[j], d/3), (last, slopes[j+1], -d/3)]:
                c, s = math.cos(angle), math.sin(angle)
                controls.append(complex(*pt) + complex(ux*c+uz*s, uz*c-ux*s)*step)
            for i in range(1, n):
                f = i/n
                k = 1-f
                pos = (complex(*first)*k**3 + 3*f*k*(k*controls[0]+f*controls[1])
                       + complex(*last)*f**3)
                curve.append((round(pos.real, 2), round(pos.imag, 2)))
            curve.append(last)
        guide = [*guide[:-4], *reversed(curve)]
        west = points(by_way[1004345754])
        first = points(by_way[1004345752])
        assert first[0] in guide and west[0] in guide and west[-1] in guide
        # The forest edge changes direction by six degrees beyond the bins.
        ix = guide.index(west[0])
        arc = guide[ix-2:ix+1]
        assert len(arc) == 3
        guide[ix-2:ix+1] = round_bends(arc)
        # Keep the long straight a single alignment, but make the change
        # of shoulder treatment independent of the next junction.
        assert guide[1] == points(by_way[270221543])[0]
        a, b = guide[:2]
        t = 1 - 84 / math.dist(a, b)
        guide.insert(1, tuple(round(v+(u-v)*t, 2) for v, u in zip(a, b)))
    if e['id'] == 810112729:
        assert guide[0] == street_point(5631880277, points(by_way[201972147])[1])
        assert guide[-1] == points(by_way[270221534])[0]
        guide = [*guide[:3], dok_location(-5.347, 575.449), dok_location(-4.493, 585.323),
                 dok_location(-4.544, 597.261), dok_location(-6.846, 604.149),
                 turning_path[1], turning_path[0], *guide[-2:]]
    if e['id'] == 1004345754:
        # Keep the three original junctions. A short bend after the garage
        # connects the patched lane to the second of the two dirt tracks.
        assert guide[0] in points(by_way[223729668])
        assert guide[2] == points(by_way[1004345753])[-1]
        assert guide[-1] in points(by_way[223729668])
        guide = round_bends(guide)
    if e['id'] == 589846116:
        # Retain the single forest junction on either side of the path.
        assert guide[0] in points(by_way[589776874])
        assert guide[-1] in points(by_way[44948984])
        guide = round_bends(guide)
    if e['id'] == 1004292899:
        assert guide[2] == points(by_way[1004292900])[0]
        # Keep the approach clear of the kiosk. Leave a straight
        # through the bay and turn by the trees behind it.
        p, q = guide[0:2]
        ux, uz = ((q[0]-p[0])/math.dist(p, q), (q[1]-p[1])/math.dist(p, q))
        def bay(t, b):
            return round(p[0]+t*ux+b*uz, 2), round(p[1]+t*uz-b*ux, 2)
        guide[1:1] = [bay(9, .88), bay(17, 1.16), bay(29, 1.16)]
        guide = round_bends(guide)
    if e['id'] == 136993565:
        # Pale, two-lane turn-off. Only the painted triangle separates
        # the two lanes at the fork in the September and October views.
        assert guide[0] in points(by_way[1004345736])
        assert guide[-2] == points(by_way[182828132])[-1]
        assert guide[-1] == points(by_way[44948983])[0] == points(by_way[44948984])[0]
        guide = round_bends(guide)
    if e['id'] == 182828132:
        # The pale apron ends at a single track among the pine trunks.
        # Put a control point on the straight to round only its last bend.
        a, b = guide[:2]
        t = 21 / math.dist(a, b)
        guide.insert(1, tuple(round(v + (u - v) * t, 2) for u, v in zip(a, b)))
        guide = round_bends(guide)
    if e['id'] == 44948983:
        assert guide[-1] in points(by_way[1004345736])
        guide = round_bends(guide)
    if e['id'] == 446901350:
        # Both arcs are tangent at the mouth, with the original through
        # node at the junction. Preserve the two other forest accesses.
        a, b, c = guide[:3]
        guide[:3] = [a, meadow_plot(1667.551, -40.527), b, meadow_plot(1661.576, -43.085), c,
                     meadow_plot(1642.839, -46.367), meadow_plot(1609.824, -50.636)]
    if e['id'] == 866328546:
        guide[:1] = [shop_exit] + [meadow_plot(u, v) for u, v in [
            (1682.07, 46.29), (1685.42, 49.94), (1688.58, 54.058), (1690.63, 58.138),
            (1694.7, 66.782), (1696.75, 76.4), (1698.74, 86.05)]]
    if e['id'] == 866328550:
        # The 2013 alignment of 231218936 still shared this node with the
        # through road. Retain the current junction behind the brick wall.
        main = by_way[1004345731]
        guide[:2] = [points(main)[main['nodes'].index(2396250721)]] + [
            meadow_plot(u, v) for u, v in [
                (1643.22, 71.637), (1650.041, 72.691), (1659.717, 74.582), (1667.315, 76.281),
                (1674.634, 78.639), (1681.987, 81.278), (1691.66, 85.686)]]
    if e['id'] == 1004345733:
        # Circulate on the outer side of the unloading bays, preserving
        # both driveways on the bypass.
        guide[1:-1] = [meadow_plot(u, v) for u, v in [
            (915.35, -26.18), (913.07, -25.11), (912.281, -23.17), (912.618, -2.332),
            (913.281, -.25), (915.302, 1.011)]]
    if e['id'] == 1004345740:
        # Keep the circulating path on the gravel behind the articulated
        # lorry. The last approach is within the yard, clear of the bays.
        guide[-1:-1] = [service_plot(u, v) for u, v in [
            (28.54, -27.13), (22.89, -29.95), (17.06, -32.31), (11.62, -32.56),
            (8.95, -31.19), (7.17, -28.42), (7.13, -25.21)]]
    if e['id'] == 537907199:
        guide[-1:-1] = [mo_plot(908.08, -48.33), mo_plot(905.89, -55.47),
                        mo_plot(904.3, -60.03)]
    if e['id'] == 1004345741:
        guide[1:1] = [mo_plot(1059.33, 27.01), mo_plot(1058.26, 34.58),
                      mo_plot(1054.73, 52.43), mo_plot(1053.39, 61.29)]
    if e['id'] == 810112722:
        start = guide.index(points(e)[10])
        guide[start:start+4] = [mo_plot(u, v) for u, v in [
            (537.4, -107.72), (545.1, -110.03), (552.12, -111.32), (560.61, -111.86),
            (572.92, -111.54), (583.04, -111.02), (592.59, -111.78), (604.36, -113.84),
            (617.32, -114.85)]]
        guide[-2:-1] = [mo_plot(870.24, -95.57), mo_plot(874.23, -92.98)]
    if e['id'] == 1349805124:
        guide = [bhz_end, bhz_paint, bhz_origin]
    # The waiting area in 2013 was on the road side of the plant fence.
    # Trace the long pedestrian approach on the tiles, not through the
    # shelter. Retain the common junction and both marked road crossings.
    if e['id'] in (270221519, 270221545):
        index = e['nodes'].index(2752696835)
        guide[index] = frunze(-10.68, -11.48)
        if e['id'] == 270221519:
            guide[e['nodes'].index(7869912412)] = boulevard(1060.56, -10.53)
            guide[index+1:index+1] = [frunze(-13.25, -8.13), frunze(-24.6, -8.08)]
        else:
            guide[index+1:index+1] = [frunze(-11.33, -17.32), frunze(-12.27, -43.89),
                                     frunze(-14.97, -109.75)]
    if e['id'] == 270221517:
        for node, extra in sorted([(e['nodes'].index(2752696831),
                                    [frunze(-11.57, 10.77), frunze(-11.94, 24.9)]),
                                   (e['nodes'].index(2752696775), [bhz_end])], reverse=True):
            guide[node:node] = extra
    if e['id'] in (929170948, 929170947):
        # Original straight approaches at the two ends of the flower bed.
        guide = [guide[0], vertex(929170949, 8617305291 if e['id'] == 929170948 else 8617305281)]
    if e['id'] == 201483133:
        guide[e['nodes'].index(12486759526)] = bhz_paint
        # Model only the visible side entry to No.76. Interpolate the mouth
        # on the existing axis so a second parallel street is never created.
        i = e['nodes'].index(748235256)
        entry = LineString(guide[i-1:i+1]).interpolate(.546, normalized=True)
        end = [round(entry.x, 2), round(entry.y, 2)]
        guide.insert(i, tuple(end))
        side = [tuple(end), boulevard(1055.65, -12.06), boulevard(1055.6, -15.0),
                boulevard(1055.4, -26.96), boulevard(1053.18, -33.2)]
        # Use the actual sidewalk vertex at the crossing.
        path_row = next(a for a in street_items if a['id'] == 270221519 and a['type'] == 'way')
        side[2] = points(path_row)[path_row['nodes'].index(3685101153)]
        street = LineString(side)
        roads.append([-76, 0, 2, 4.12, 0, compact(street.coords, 2)])
        ways.append(street)
        road_surfaces.append(street.buffer(1.93, cap_style='flat'))
    if e['id'] == 201972159:
        i = e['nodes'].index(2119694146) + 1
        guide[i:i] = [gates[201972146], gates[201972144]]
    if e['id'] in gates:
        key = e['id']
        # Retain detailed bends around the existing shed on the east path.
        if key == 201972144:
            guide = guide[e['nodes'].index(2119694120):]
        other = by_way[201972152]
        guide[0] = points(other)[other['nodes'].index(autumn[key]['nodes'][0])]
        guide[-1] = gates[key]
    if e['id'] == 201972152:
        # The second 2013 courtyard drive ran all the way to Chkalova,
        # not just to the start of the diagonal footpath as in the modern map.
        other = next(s for s in street_items if s['type'] == 'way' and s['id'] == 201394134)
        guide.append(points(other)[other['nodes'].index(2119694116)])
    if e['id'] == 992753203:
        # Keep the older path on the street side of the low brick fence.
        k = e['nodes'].index(5207843488)
        guide[k:k+1] = [boulevard(1214.18, 2.67), boulevard(1204.61, 2.36),
                        boulevard(1184.77, 5.38)]
    if e['id'] == 1548268756:
        # A gravel continuation beside the picket fence joins the same
        # Lesnaya vertex as the side lane. No extra mouth onto Lenina.
        corner = next(a for a in street_items if a['id'] == 160393867 and a['type'] == 'way')
        join = points(corner)[corner['nodes'].index(2117905265)]
        driveway = LineString([guide[-1], boulevard(1154.35, 14.56),
                               boulevard(1169.19, 11.56), join])
        roads.append([-81, 0, 3, 3.36, 0, compact(driveway.coords, 2)])
        ways.append(driveway)
        road_surfaces.append(driveway.buffer(1.52, cap_style='flat'))
    if e['id'] == 1548786228:
        # The oblique approach and the main path share a gate opposite
        # Rabochiy. Turn inside the fence, keeping their shared vertex.
        guide.insert(e['nodes'].index(14087137713), boulevard(598.53, -292.99))
    if e['id'] == 332373008:
        # The path goes behind the last marked stall, between the porch
        # of the snack bar and the low wall on the next plot.
        k = e['nodes'].index(3394917794)
        guide[k:k] = [kooperativnaya(u, v) for u, v in [
            (30.4, 5.38), (32.91, 5.8), (34.17, 7.94),
            (36.87, 7.91), (37.6, 6.81), (37.97, 4.91)]]
    if e['id'] == 1547887448:
        k = e['nodes'].index(14087130768)
        guide[k:k+1] = [school_right, guide[k], school_left]
    if e['id'] == 1548786229:
        guide = [school_left, park_field(82.91, 158.27),
                 park_field(82.77, 155.83), guide[-1]]
    if e['id'] == 1549283401:
        guide = guide[2:]
    if e['id'] == 1004345794:
        assert e['nodes'][1] == 12480360577
        guide = guide[2:]
    if e['id'] == 201972128:
        # Keep the more detailed radii by Rabochaya and at the parking
        # entrance. Rejoin the side access in front of No.1, Rabochiy lane.
        assert e['nodes'][4:7] == [2119694219, 2119694223, 2119694231]
        guide[5:6] = [*court_2013[:2]]
        guide.extend([*court_2013[6:8], points(by_way[823576265])[0]])
    if e['id'] == 201972156:
        assert e['nodes'][-1] == 2119694219
        guide[-1] = court_2013[0]
    if e['id'] == 1548793283:
        # Keep the approach from the supermarket, across the old rear drive.
        assert e['nodes'][5:8] == [14087190943, 14087190944, 14091483975]
        guide = [rear_west, *guide[6:]]
    if e['id'] == 1549283416:
        assert e['nodes'][2:4] == [14091483971, 14091483972]
        guide = [rear_east, *guide[3:]]
    if e['id'] == 1548268784:
        assert e['nodes'][1] == 14089242232
        guide[1] = garden_corner
    if e['id'] == 1549030975:
        assert e['nodes'][-3:] == [14089242232, 14089242233, 14089242234]
        # At both gates the walkway runs in between the kerb and the
        # wire fence. The mapped chord cut through both in its middle.
        guide[-3:] = [garden_corner, garden_walk, garden_gate, park_field(488.21, 125.86),
                      park_field(517.04, 124.01), garden_end, guide[-1]]
    if e['id'] == 1548047979:
        # Keep the inside edge of each walk clear of the grandstand legs.
        guide[7:10] = [park_field(276.19, 26.55), park_field(332.79, 21.75),
                       park_field(350.3, 19.85)]
        guide[17:18] = [park_field(352.7, 107.3), park_field(278.72, 113.72)]
    if e['id'] == 255254162:
        # Keep the hard-surface spur tied to the original junction on 60228853.
        assert 2391097506 in autumn[60228853]['nodes'] and 2391097506 in e['nodes']
        # An isolated shape vertex on a long, shallow left sweep in
        # October 2013. Do not straighten or move either junction.
        i = e['nodes'].index(748235311)
        a, b, c = guide[i-1:i+2]
        lo = LineString([b, a]).interpolate(37.8).coords[0]
        hi = LineString([b, c]).interpolate(37.8).coords[0]
        guide[i:i+1] = [
            tuple(round((1-t)**2 * u + 2*t*(1-t)*v + t*t*w, 2)
                  for u, v, w in zip(lo, b, hi))
            for t in (j / 12 for j in range(13))
        ]
        # The trees on the inside of the S are visible past the curve.
        # Ease the steering through the unshared bends, in ground metres.
        # The pair of junctions at the end must remain 6.58 m apart.
        for node, radius in ((8074923381, 23), (748234942, 33)):
            i = guide.index(points(e)[e['nodes'].index(node)])
            a, b, c = guide[i-1:i+2]
            lo = LineString([b, a]).interpolate(radius).coords[0]
            hi = LineString([b, c]).interpolate(radius).coords[0]
            guide[i:i+1] = [
                tuple((1-t)**2*u + 2*t*(1-t)*v + t*t*w for u, v, w in zip(lo, b, hi))
                for t in (j/6 for j in range(7))
            ]
        assert e['nodes'][-2:] == [748234806, 2609644093]
        a, b, c = guide[-3:]
        # Approach from the northeast, on a shallow sweep between the
        # ploughed verges. The final arc is tangent to the cross road.
        u, v = LineString([b, a]).interpolate(17.5).coords[0]
        guide[-2:-2] = [(u, v), (b[0]+5.99, b[1]-9.52),
                       (b[0]+3.14, b[1]-4.74), (b[0]+1.66, b[1]-2.12)]
        guide[-1:-1] = [(b[0]-1.74, b[1]+1.31), (c[0]+2.27, c[1]-.12)]
    if e['id'] == 255254169:
        # Drawn from the far end. The tip by the two twisted pines is
        # shared with the straight sandy track and the oncoming asphalt.
        assert e['nodes'][-1] == forest_2014[255254169]['nodes'][-1]
        # A shallow dip between two staggered pools, then an S over
        # the crest. Only interpolate the inside of these two chords.
        # The lane is traversed east to west, opposite to OSM order.
        i = e['nodes'].index(2609648354)
        a, b, c = guide[i-1:i+2]
        ux, uz = ((x-y)/math.dist(b, c) for x, y in zip(b, c))
        def curve_site(t, offset):
            return b[0]+t*ux-uz*offset, b[1]+t*uz+ux*offset
        p = curve_site(-61, 1.28)
        q = curve_site(0, -.99)
        def bezier(s, l, r, f, n):
            return [tuple((1-t)**3*w + 3*t*(1-t)**2*x + 3*t*t*(1-t)*y + t**3*z
                          for w, x, y, z in zip(s, l, r, f))
                    for t in (j/n for j in range(1, n+1))]
        curve = bezier(c, curve_site(-84, .17), curve_site(-75, 1.28), p, 5)
        curve += bezier(p, curve_site(-38, 1.28), curve_site(-18, -2.52), q, 8)
        curve += bezier(q, curve_site(21, .795), curve_site(41, 13.95), a, 8)
        guide[i:i+1] = reversed(curve[:-1])
        # The north-facing side trail and the transverse cut must meet
        # the same vertex. Fair the approach through the two inside bends.
        assert e['nodes'][:7] == [2609648366, 2609648364, 5632427790, 2609648362,
                                   2609648360, 2609648358, 5632427789]
        end, south, sweep, junction, west, knot, start = guide[:7]
        arc = bezier(start, bor_plot(730.16, 25.13), bor_plot(754.38, 28.87), knot, 8)
        arc += bezier(knot, bor_plot(805.26, 53.09), bor_plot(814.73, 52.56),
                      bor_plot(847.46, 70.8), 9)
        arc += bezier(arc[-1], bor_plot(864.05, 80.04), bor_plot(876.82, 87.98), west, 6)
        arc += bezier(west, bor_plot(901.55, 98.52), bor_plot(910.79, 99.87), junction, 6)
        arc += bezier(junction, bor_plot(931.7, 96.49), bor_plot(942.97, 93.35), sweep, 5)
        arc += bezier(sweep, bor_plot(961.7, 87.22), bor_plot(966.07, 85.49), hotel_fork, 4)
        arc += bezier(hotel_fork, bor_plot(978.71, 80.99), bor_plot(980.34, 75.99), south, 6)
        guide[:6] = [end] + arc[::-1]
        a, b = guide[-2:]
        guide[-1:-1] = [LineString([b, a]).interpolate(10.23).coords[0],
                        (b[0]-4.39, b[1]-.46)]
    if e['id'] == 867516432:
        # The mouth of the transverse firebreak is offset to the north
        # of the west approach. Keep the loop as far as the second cut.
        assert forest_2013[163568104]['nodes'][-1] == e['nodes'][-1]
        guide = guide[e['nodes'].index(5632427785):]
    if e['id'] == 866328553:
        assert e['nodes'][0] == 5632427785
        assert 1752436204 in e['nodes']
    if e['id'] == 255265943:
        assert e['nodes'][0] == by_way[255254169]['nodes'][0]
        assert e['nodes'][-1] == by_way[866328553]['nodes'][-1]
    if e['id'] == 378280094:
        assert e['nodes'][0] in by_way[311490650]['nodes']
        assert e['nodes'][-1] == by_way[866328552]['nodes'][0]
        # Single mouth on sand, then the path turns north into the pines.
        guide[-1:-1] = [bor_plot(949.48, 147.23), bor_plot(938.08, 132.44),
                        bor_plot(930.82, 118.36), bor_plot(927.74, 105.11), bor_plot(925.01, 101.09)]
    if e['id'] == 866328552:
        assert e['nodes'][-1] == by_way[492286207]['nodes'][0]
        guide[1:1] = [bor_plot(925.22, 99.69), bor_plot(932.87, 104.94), bor_plot(944.92, 109.62)]
    if e['id'] == 492286207:
        assert e['nodes'][-1] == by_way[311490650]['nodes'][-1]
    if e['id'] == 589846123:
        assert e['nodes'][0] in by_way[255265943]['nodes']
    if e['id'] == 600561269:
        assert e['nodes'] == [2609644093, 1752436204]
        assert e['nodes'][-1] in autumn[60228853]['nodes']
        # Taper from the broad muddy clearing to the southbound ruts.
        a, b = guide
        guide[1:1] = [(a[0]-2.12, a[1]+6.78), (a[0]-11.09, a[1]+15.47),
                      LineString([a, b]).interpolate(42.89).coords[0]]
    if e['id'] == 231217073:
        # The last bend and end of the asphalt differed in 2013. Join
        # at a vertex common to both surveys, after the track has split.
        old = autumn[231217073]
        pivot = e['nodes'].index(2396231961)
        assert guide[pivot] == points(old)[old['nodes'].index(2396231961)]
        guide[pivot:] = points(old)[old['nodes'].index(2396231961):]
    if e['id'] == 311490650:
        # The westbound part of the 2013 road received its own ID later.
        assert [e['nodes'][0], e['nodes'][2]] == forest_2013[230625199]['nodes'][1:3]
        assert e['nodes'][1] == forest_2014[301248745]['nodes'][-1]
        # A shallow bend before the Y. Both OSM junctions stay fixed.
        origin, joint = guide[:2]
        ux, uz = ((j-i) / math.dist(origin, joint) for i, j in zip(origin, joint))
        guide[1:1] = [(round(origin[0]+t*ux-v*uz, 2), round(origin[1]+t*uz+v*ux, 2))
                      for t, v in ((87.2, 0), (103.52, -.24), (119.81, -.91),
                                   (126.26, -1.04), (136.22, -.82), (154.33, -.07))]
    if e['id'] == 301248745:
        # The fork was drawn nearly 160 m too far east on the first
        # survey. Use the later position, visible in the October view.
        assert (e['nodes'][0], e['nodes'][-1]) == (3049898101, 3049897912)
    if e['id'] == 301248709:
        # Loop back to the same sliding gate via the left side of the
        # paved court. Allow for the end of the left row of parked cars.
        assert e['nodes'][-1] == forest_2014[301248709]['nodes'][-1] == 2391097517
        assert e['nodes'][-3] == 3053377165
        a, b = points(by_way[230625198])
        ux, uz = ((j-i) / math.dist(a, b) for i, j in zip(a, b))
        guide[-2:-1] = [(round(a[0]+t*ux-v*uz, 2), round(a[1]+t*uz+v*ux, 2))
                         for t, v in ((327.14, -47.18), (320.76, -25.42), (317.19, -13.74),
                                      (314.85, -8.09), (311.94, -4.62), (307.88, -2.02),
                                      (303.45, -.57), (298.18, -.07))]
    if e['id'] == 231217074:
        # Stored in reverse order. Stop at the historic end of the track.
        guide = guide[e['nodes'].index(autumn[231217074]['nodes'][0]):]
    if e['id'] == 1549283394:
        guide = guide[:2]
    if e['id'] == 1548268754:
        guide = guide[e['nodes'].index(14081709101):]
    if e['id'] == 876546168 and e['nodes'][-2:] == [12480025202, 8158076864]:
        # Clear the second corner without shifting the junction on Svobody.
        guide.insert(-1, (217.83, 142.45))
    path = LineString(guide)
    width = WIDTH[kind]
    ring = tags.get('junction') == 'roundabout'
    one_way = tags.get('oneway') in ('yes', '1', 'true', '-1') or (ring and tags.get('oneway') != 'no')
    if tags.get('oneway') == '-1':
        path = LineString(list(path.coords)[::-1])
    if tags.get('lanes') == '4':
        width = 14
    elif ring:
        width = 5.2 if tags.get('lanes') == '1' else 7
    elif one_way and tags.get('lanes') == '2':
        width = 7
    elif tags.get('lanes') == '1' or one_way:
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
    if e['id'] == 810112729:
        width, level = 1.41, 5
    if e['id'] == 1004345755:
        assert guide[0] in points(by_way[1004345754])
        width, level = 3.34, 3
    if e['id'] == 1004345756:
        # The surface breaks up into two wheel tracks between garages.
        assert guide[0] in points(by_way[223729668])
        assert guide[-1] in points(by_way[1004345754])
        width, level = 3.42, 3
    if e['id'] == 1004345754:
        width = 3.92  # Single asphalt strip beside the birches.
    if e['id'] == 60228865:
        width = 6.85
    if e['id'] == 201776848:
        width = 4.49  # Narrow access to the west beside the workshops.
    if e['id'] == 201483118:
        width = 4.12
    if e['id'] == 201972142:
        width = 3.31
    if e['id'] == 201972159:
        width = 4.93
    if e['id'] == 1549030973:
        width = 3.97
    if e['id'] == 201483110:
        width = 4.24
    if e['id'] == 154319938:
        # Past the merge the wider road meets the ends of the parking bays.
        width = 9.4
    if e['id'] == 364460501:
        width = 5.84
    if e['id'] == 201394133:
        width = 3.13
    if e['id'] == 201394114:
        width = 4.25
    if e['id'] == 326185106:
        # The 2013 map traced a drive all the way through. Field survey
        # 28583193 explicitly identifies that connection as a mapping
        # error. Only a footpath connects the two ends of the drive.
        corridor = autumn[201394115]
        assert corridor['nodes'][6:10] == [2119694111, 2113633434, 2113633445, 2113633456]
        former = LineString(points(corridor)[7:9])
        assert all(former.distance(Point(p)) < .5 for p in guide)
        level, width = 4, 1.24
    if e['id'] == 258499185:
        level, width = 2, 3.87
    if e['id'] == 843682443:
        width = 4.26
    if e['id'] == 201972170:
        width = 4.26
    if e['id'] == 1004345748:
        width = 3.24
    if e['id'] == 1349805124:
        width = 3.2
    if e['id'] == 44948983:
        # Two lanes between white edge markings in October 2013.
        # The later OSM lanes=1 attribute does not describe that view.
        width = 7.04
    if e['id'] == 182828132:
        level, width = 3, 3.26
    if e['id'] == 1548268756:
        level, width = 3, 3.44
    if e['id'] == 231218933:
        # Second access lane, between the kitchen garden and the brick arch.
        level, width = 3, 3.42
    if e['id'] == 231218932:
        # Single gravel track to Nezhury, narrower than a two-lane road.
        level, width = 3, 3.14
    if e['id'] == 160393867:
        width = 4.65
    if e['id'] == 1549030969:
        level, width = 1, 5.34
    if e['id'] == 1549030970:
        level, width = 1, 4.98
    if e['id'] == 1548786229:
        width = 1.21
    if e['id'] == 1549283405:
        width = 4.34
    if e['id'] == 201483112:
        level, width = 1, 4.53
    if e['id'] == 147248703:
        width = 5.41
    if e['id'] == 201972137:
        width = 5.81
    if e['id'] == 992753204:
        width = 1.24
    if e['id'] == 457326478:
        width = 4.31
    if e['id'] in (867289121, 867289120):
        width = 5.61
    if e['id'] in (810112722, 992753205):
        width = 1.43
    if e['id'] in (992753206, 270221503):
        width = 3.27
    # The first arm through the trees has old narrow asphalt. Only the
    # eastern end of the other arm has a car-width track in the 2013 view.
    if e['id'] == 537907199:
        level, width = 2, 3.82
    if e['id'] == 537907200:
        width = 3.82
    if e['id'] == 325356394:
        width = 5.61
    if e['id'] in (589793983, 589793980, 446901343):
        level, width = 3, 3.94
    if e['id'] in (1004345740, 1004345739):
        level, width = 3, 3.8
    # The minor arms at the bend beside the parish remain connected
    # to the same node. Both are a single car wide in the 2013 view.
    if e['id'] in (519137516, 877936690):
        level, width = 3, 3.45
    if e['id'] == 519137488:
        level, width = 3, 3.21
    if e['id'] == 1004345741:
        level, width = 3, 3.31
    if e['id'] == 519137507:
        level, width = 3, 3.17
    if e['id'] in (866328546, 866328550):
        level, width = 3, 3.94
    if e['id'] == 866328549:
        width = 3.56
    if e['id'] == 866328551:
        width = 5.43
    if e['id'] == 231217073:
        level, width = 1, 3.68
    if e['id'] == 255254162:
        # The wide wheel tracks are on sand, outside the pavement.
        level, width = 1, 4.24
    if e['id'] == 255254169:
        level, width = 1, 3.28
    if e['id'] == 255265943:
        level, width = 3, 3.08
    if e['id'] == 492286207:
        level, width = 3, 2.92
    if e['id'] in (378280094, 866328552, 589846123):
        level, width = 5, 1.48 if e['id'] != 589846123 else 1.16
    if e['id'] == 600561269:
        level, width = 3, 3.54
    if e['id'] == 867516432:
        level, width = 3, 3.12
    if e['id'] == 866328553:
        level, width = 3, 2.92
    if e['id'] == 230625199:
        # The 2013 map called this a track. The October view shows pavement.
        assert e['nodes'] == forest_2013[230625199]['nodes'][:2]
        level, width = 1, 3.04
    if e['id'] == 230625198:
        assert e['nodes'] == forest_2013[230625198]['nodes']
        level, width = 1, 3.17
    if e['id'] == 311490650:
        level, width = 3, 3.37
    if e['id'] == 301248745:
        level, width = 3, 2.83
    if e['id'] == 301248709:
        level, width = 2, 3.23
    if e['id'] == 231217074:
        level, width = 3, 2.92
    if e['id'] == 938767957:
        width = 5.19
    if e['id'] == 1004345794:
        width = 4.12
    if kind == 'path' and tags.get('surface') in ('asphalt', 'paving_stones'):
        level = 4
    if e['id'] in (201972140, 201972156):
        level, width = 2, 3.38
    if e['id'] == 1135453431:
        # Access to the entrances is retained. A third *motor* route
        # parallel to No.7 is only documented by the later mapping.
        level, width = 4, 1.87
    if e['id'] == 201776849:
        width = 3.53
    if e['id'] == 44948980:
        # Keep the south-eastern bypass up to its junction with the track.
        # The municipal line temporarily runs parallel to the carriageway.
        junction = next(way for way in street_items if way['id'] == 940944330)
        pivot = e['nodes'].index(junction['nodes'][0])
        end = next(i for i, p in enumerate(path.coords) if i > pivot and extent.covers(Point(p)))
        extra = LineString(list(path.coords)[pivot:end + 1])
        edge = extent.union(extra.buffer(1))
    else:
        edge = extent
    pieces = path if e['id'] in unclipped or edge.covers(path) else path.intersection(edge)
    for part in split(pieces):
        if part.geom_type != 'LineString':
            continue
        pts = compact(part.coords, 2)
        if len(pts) < 4:
            continue
        flags = int(tags.get('bridge', 'no') != 'no') + 2 * int(one_way)
        if ring:
            flags |= 32
        if tags.get('access') in ('no', 'private') or e['id'] in (519137526, 519137525, 1549283401, 1004345794, 1548786219, 938767970):
            flags |= 64
        if tags.get('lanes') == '2' and one_way:
            flags |= 128
        if tags.get('tunnel') == 'building_passage':
            flags |= 4
            passages.append((e['id'], part, width))
        if tags.get('surface') == 'paving_stones':
            flags |= 8
        if tags.get('highway') == 'steps':
            flags |= 16
        if e['id'] == 201972157:
            # Both ends of the street have a dirt surface on the October
            # panoramas. Split only at existing vertices, retaining all
            # connecting nodes and the way ID for the street search.
            ends = [0, e['nodes'].index(2119693995),
                    e['nodes'].index(2119693964), len(e['nodes']) - 1]
            assert len(pts) == len(e['nodes']) * 2
            for i, (start, end) in enumerate(zip(ends, ends[1:])):
                roads.append([e['id'], label(name), level if i == 1 else 3,
                              width, flags, pts[start * 2:end * 2 + 2]])
        elif e['id'] == 806174172:
            # Beyond the turn the track continues as a footpath, ending
            # at the shared nodes of 537907198 and 537907199. A through
            # motor connection here isn't established by either source.
            assert len(pts) == 14 and guide[5] == points(by_way[537907198])[0]
            roads.append([e['id'], 0, 3, 3.66, flags, pts[:8]])
            roads.append([e['id'], 0, 5, 1.33, flags, pts[6:]])
            road_surfaces.append(LineString(guide[:4]).buffer(1.83, cap_style='flat'))
        elif e['id'] == 201776849:
            assert by_way[823576264]['nodes'] == autumn[201972156]['nodes'][:2]
            pivot = 2 * e['nodes'].index(2119694214)
            assert tuple(pts[pivot:pivot+2]) == tuple(points(by_way[823576264])[0])
            roads.append([e['id'], label(name), level, width, flags, pts[:pivot+2]])
            roads.append([e['id'], label(road_labels[823576264]), level, width, flags, pts[pivot:]])
        elif e['id'] == 272006852:
            # From the east: a cul-de-sac, then the main street as far as
            # Vostochny. The remaining piece has no confirmed name.
            left, right = [2 * e['nodes'].index(node) for node in (2769362541, 5337576799)]
            assert len(pts) == len(e['nodes']) * 2 and left < right
            for key, reach in [('Зелёный переулок', pts[:left+2]), ('Зелёная улица', pts[left:right+2]),
                               (name, pts[right:])]:
                if len(reach) >= 4:
                    roads.append([e['id'], label(key), level, width, flags, reach])
        else:
            roads.append([e['id'], label(name), level, width, flags, pts])
        ways.append(part)
        if level < 4 or level == 6:
            road_surfaces.append(part.buffer(width * .46, cap_style='flat'))

# Junctions are identified by their actual shared node, never by plain
# intersection of two lines (for example above and below an overpass).
turns, barriers = [], []
traffic = read('traffic')
for e in traffic:
    tags = e['tags']
    if e['type'] == 'relation' and 'restriction' in tags:
        members = {m['role']: m for m in e['members']}
        via = members.get('via', {})
        if via.get('type') == 'node':
            # Restrictions must join the same network vertex as their
            # incident roads after restoring the old four-arm junction.
            joint = bypass_2013 if via['ref'] == 8074923189 else xy(via['lon'], via['lat'])
            turns.append([members['from']['ref'], *joint,
                          members['to']['ref'], tags['restriction']])
    if e['type'] == 'way':
        kind = tags.get('barrier', tags.get('natural'))
        if kind in ('hedge', 'wall', 'fence', 'tree_row', 'guard_rail'):
            for line in split(LineString(points(e)).intersection(bounds)):
                if line.geom_type == 'LineString' and line.length > .25:
                    barriers.append([kind, compact(line.coords)])
    if e['type'] != 'node':
        continue
    x, z = xy(e['lon'], e['lat'])
    if tags.get('railway') in ('level_crossing', 'crossing'):
        marks.append(['rail_crossing' if tags.get('railway') == 'level_crossing' else 'foot_rail', x, z, ''])
    if tags.get('traffic_calming') in ('hump', 'table'):
        marks.append(['hump', x, z, tags['traffic_calming']])
    if tags.get('natural') == 'tree':
        marks.append(['tree', x, z, ''])
for e in parks:
    if 'historic' not in e['tags']:
        continue
    if e['type'] == 'way':
        p = Polygon(points(e)).representative_point()
        x, z = round(p.x, 2), round(p.y, 2)
    elif e['type'] == 'node':
        x, z = xy(e['lon'], e['lat'])
    else:
        continue
    marks.append(['memorial', x, z, e['tags'].get('name', '')])

# A through-driveway is open at street height, while the upper floors and
# the roof cross the road. Cut only the ground-storey collision footprint.
def undercroft(shape):
    for key, lane, width in passages:
        if lane.intersection(shape).length < lane.length * .6:
            continue
        a, b = np.asarray(lane.coords)[[0, -1]]
        u = (b - a) / np.linalg.norm(b - a)
        v = np.array([-u[1], u[0]])
        # At Michurina 2 use the surveyed inner ring and the mapped arch
        # endpoint on it. Do not cut an extra rectangular yard out of it.
        if key == 1549077488:
            assert len(shape.interiors) == 1
        cut = LineString([a - u * 2.8, b + u * 2.8]).buffer(width / 2 + .12, cap_style='flat')
        parts = list(split(shape.difference(cut)))
        if any(g.interiors for g in parts):
            raise ValueError(f'Passage did not open the ground floor at {key}')
        passage_walls[key] = dict(
            walls=[compact(list(g.exterior.coords)[:-1]) for g in parts],
            holes=[compact(list(g.coords)[:-1]) for g in shape.interiors])
        return key
    return 0


def record_block(key, street, number, levels, typ, shape, style=None):
    outline = compact(list(shape.exterior.coords)[:-1])
    if len(outline) < 6:
        return
    gate = undercroft(shape)
    row = [key, label(street), number, levels, typ, outline]
    if gate:
        row[3] = levels or 3
        row.append(gate)
    blocks.append(row)
    if style:
        styles[key] = style


# Keep surveyed outlines first, use satellite footprints only for unmapped buildings.
historical = {e['id']: e for e in read('core2018')}
# The cinema and old two-storey school wing were still present in Oct 2013.
# The historical way for the school now describes Lenina 10. Assign a unique
# negative key to its archival geometry to preserve both outlines in the game.
school_wing = dict(historical[406466363], id=-406466363, tags={
    'building': 'school', 'building:levels': '2', 'addr:street': 'улица Ленина',
    'addr:housenumber': '19'})
# Retain the old outline and aspect ratio of the two-storey residence.
# The 2013 survey and the recent survey are offset by several metres.
# Anchor the translation to the two neighbouring blocks present in both.
buildings = read('buildings')
# A relation can carry the only building tag. Its members then have no
# building tags and are absent from the way-only import. Where both parts
# of a complex are mapped, give each wing its own eaves instead of drawing
# a second roof over their union. Keep the address on one main entrance.
block_relations = {e['id']: e for e in read('blockrelations') if e['type'] == 'relation'}
wings = {6089995: (6089999, 6090003), 20207159: (20207158, 20207160)}
for key, item in block_relations.items():
    if 'building' not in item['tags']:
        continue
    for part in wings.get(key, (key,)):
        wing = block_relations[part]
        tags = {**item['tags'], **wing['tags']}
        if key in wings and part != wings[key][0]:
            tags.pop('addr:street', None)
            tags.pop('addr:housenumber', None)
        if key == 13498889:
            # Front block on Zheleznodorozhnaya is still present in Oct
            # 2013 (201394085). The relation now has only its courtyard
            # wing. Address the street-facing roof just once, below.
            tags.pop('addr:street', None)
            tags.pop('addr:housenumber', None)
        buildings.append(dict(wing, tags=tags))
neighbours = (201394092, 201394095)
old_blocks = {e['id']: e for e in read('town2013')
              if e['type'] == 'way' and e['id'] in (*neighbours, 201394094, 201483091)}
new_blocks = {e['id']: e for e in buildings if e['id'] in neighbours}


def centre(o):
    return np.array(Polygon(points(o)).centroid.coords[0])


offset4 = np.mean([centre(new_blocks[k]) - centre(old_blocks[k]) for k in neighbours], axis=0)
dorm = dict(old_blocks[201394094], tags={
    'building': 'apartments', 'building:levels': '2', 'addr:street': 'Кооперативная улица',
    'addr:housenumber': '4'})
# 154319943 carried a name but no building tag on 1 November. Transfer
# the old footprint using the mean shift of its two surviving neighbours
# on the same side of the road. The front entrance looks across the zebra.
spa = dict(bath_quarter[154319943], tags={'building': 'public', 'building:levels': '2'})
spa_neighbours = [154319941, 201483097]
current_spa = {e['id']: e for e in buildings if e['id'] in spa_neighbours}
spa_offset = np.mean([centre(current_spa[k])-centre(bath_quarter[k]) for k in spa_neighbours], axis=0)
assert np.linalg.norm(spa_offset) < 3.0
for e in [historical[60236649], school_wing, dorm, spa, *buildings]:
    if e['id'] == 876583438:  # Later commercial use of the school site
        continue
    tags = e['tags']
    if 'building' not in tags or tags['building'] in ('roof', 'ruins', 'construction'):
        continue
    for shape in regions(e):
        if shape.area < 6:
            continue
        if e['id'] == 326184735:
            # One area tag covers the whole garage cooperative, including
            # 150 m of Berezina St. Use individual rows from satellite outlines.
            courts.append(shape)
            add_area(shape, 'parking')
            continue
        if e['id'] == 201394094:
            shape = translate(shape, *offset4)
        if e['id'] == 154319943:
            shape = translate(shape, *spa_offset)
        if e['id'] in (938797739, 1239282315):
            # Exclude the replacement roof from the satellite layer as well.
            building_shapes.append(shape)
            continue
        if e['id'] == 929165420:
            # Suppress the post-2013 roof in both building layers.
            building_shapes.append(shape)
            continue
        if e['id'] == 1546758068:
            # Empty pine grove behind the bus shelter in October 2013.
            building_shapes.append(shape)
            continue
        if e['id'] == 201776884:
            # At the florist the last 5.4 m of roof cover an open bench.
            # Only the enclosed footprint excludes the player.
            a, b, c, d, f, g = (np.array(p) for p in list(shape.exterior.coords)[:-1])
            shape = Polygon([a, b, b + (c - b) * .629, f, g])
        if e['id'] == 641342145:
            # At the bus stop the 2013 pavilion was a shallow row, with the
            # projecting waiting canopy open to the street. Preserve its face.
            a, b, c, d = (np.array(p) for p in list(shape.exterior.coords)[:-1])
            shape = Polygon([b + .265 * (a - b), b, c, c + .265 * (d - c)])
        n = tags.get('addr:housenumber', '')
        street = tags.get('addr:street', '')
        if e['id'] == 1442790175:
            # The blue plate under the eaves reads «ул. Мочалина 120».
            street, n = 'улица Мочалина', '120'
        if e['id'] == 201776756 and not street:
            street = 'Парковая улица'
        if e['id'] == 201483091:
            # No.11 is the next building round the corner. The 2013
            # address of the shop block facing the crossing is No.12.
            n = old_blocks[e['id']]['tags']['addr:housenumber']
        if e['id'] == 60236648:
            # Community centre on the corner, postal address per Bel.CultReg.
            street = 'Московская улица'
        if e['id'] == 1178097842:
            street, n = 'улица Фрунзе', '56'
            tags = {**tags, 'building:levels': '1'}
        if e['id'] == 201972167:
            street, n = 'улица Фрунзе', '4А'
        if e['id'] == 154319941:
            street, n = 'Рабочая улица', '10'
        if e['id'] == 160393856:
            # One-storey registration hall adjoining Frunze 8.
            street, n = 'улица Фрунзе', '8'
            tags = {**tags, 'building:levels': '1'}
        if e['id'] == 1349553053:
            # Regional directory. The perimeter, not the building way,
            # carries the name of the kindergarten in the map source.
            street, n = 'улица Мичурина', '2А'
        if e['id'] == 160393854:
            # Parish directory and BelPressa's September 2014 city guide.
            street, n = 'улица Ленина', '60а'
        levels = float(tags.get('building:levels', '0'))
        cat = tags['building']
        typ = ('flat' if cat in ('apartments', 'residential') else
               'house' if cat in ('house', 'detached') else
               'shed' if cat in ('shed', 'garage', 'garages', 'service') else
               'hall' if cat in ('industrial', 'manufacture', 'storage_tank') else
               'shop' if cat in ('retail', 'commercial', 'supermarket', 'store') else 'other')
        style = {key: tags[tag] for tag, key in (
            ('building:colour', 'color'), ('roof:colour', 'roof'),
            ('roof:shape', 'shape'), ('building:material', 'fabric')) if tags.get(tag)}
        record_block(e['id'], street, n, int(round(levels)), typ, shape, style)
        building_shapes.append(shape)

# The two single-storey stands are open structures, drawn on metal
# trusses. Keep the satellite rectangles from filling the space below them.
stand_zones = [Polygon(points(field_sites[k])).buffer(.82) for k in (938767960, 938767962)]

# The gatehouse in the October view faces the northbound driver.
# Derive its offset from the entrance apron, leaving the full lane free.
bay_ne = points(field_sites[1549283413])[3]
shed = Polygon([park_field(205.13, 126.61), park_field(205.43, 131.07),
                bay_ne, park_field(210.04, 126.34)])
record_block(-267, '', '', 2, 'office', shed)
building_shapes.append(shed)

# The long blue metal garage row and gatehouse were visible in October
# 2013. Model only the enclosed areas. Leave the canopy open for walking.
for key, extent in [(-264, (65.81, -18.84, 117.81, -12.64)),
                    (-265, (123.61, -14.89, 126.82, -10.38))]:
    lo, near, hi, far = extent
    footprint = Polygon([yard(lo, far), yard(hi, far), yard(hi, near), yard(lo, near)])
    record_block(key, '', '', 1, 'shed', footprint)
    building_shapes.append(footprint)

# The two brick cottages in front of No.4 are not in the more recent
# footprints. The two gables, shutters and outbuilding are visible in
# October 2013. Their lot depths and building widths are estimated.
for key, typ, outline in [
    (-298, 'house', [(22.62, -16.88), (34.13, -17.91), (33.09, -28.35), (21.71, -27.13)]),
    (-299, 'shed', [(17.22, -18.36), (22.45, -18.86), (21.89, -25.72), (16.71, -25.23)]),
    (-300, 'house', [(70.76, -18.82), (79.24, -19.03), (78.96, -29.42), (70.46, -29.14)]),
    (-301, 'shed', [(87.18, -19.39), (94.62, -19.74), (94.25, -25.04), (86.92, -24.68)])
]:
    footprint = Polygon([bath_plot(u, v) for u, v in outline])
    record_block(key, '', '', 1, typ, footprint)
    building_shapes.append(footprint)

# Missing 2013 wings and outbuildings. Each is an estimated footprint
# anchored to the adjoining parcel. Negative keys are local to the game.
def mo_block(key, outline, typ='house', floors=1):
    g = Polygon([mo_plot(u, v) for u, v in outline])
    assert g.is_valid
    record_block(key, '', '', floors, typ, g)
    return g


for key, u, v, length, depth, typ in [
    (-333, 49.31, -12.06, 10.77, -8.67, 'house'),
    (-334, 257.18, -13.27, 16.97, -9.32, 'house'),
    (-335, 274.24, -14.06, 5.84, -7.11, 'shed'),
    (-336, 252.13, 11.46, 5.69, 6.46, 'shed'),
    (-337, 109.41, 12.21, 6.84, 6.07, 'shed'),
    (-338, 193.91, -13.46, 7.19, -6.45, 'shed'),
    (-339, 91.25, 12.32, 5.29, 6.28, 'shed'),
    (-340, 149.73, 22.09, 6.53, 4.23, 'shed'),
    (-341, 170.92, 12.31, 5.01, 7.09, 'shed'),
    (-342, 349.74, 34.99, 5.57, 6.48, 'shed')
]:
    building_shapes.append(mo_block(key, [(u, v), (u+length, v), (u+length, v+depth), (u, v+depth)], typ))

# The long footprint of the 1 May sanatorium includes several different
# roof heights. Use its main axis to set out two rectangular wings, their
# lower link, a glazed gallery, and the hall beyond the western gable.
def resort_plot(w, t):
    c, s = math.cos(.148), math.sin(.148)
    return 1177.87 + c*w - s*t, 48.26 + s*w + c*t


def resort_block(key, left, front, right, back, floors, kind='office'):
    local = [(left, front), (left, back), (right, back), (right, front)]
    outline = [resort_plot(*corner) for corner in local]
    polygon = Polygon([mo_plot(*p) for p in outline])
    if key == -358:
        record_block(key, 'улица Мочалина', '7', floors, kind, polygon)
    else:
        record_block(key, '', '', floors, kind, polygon)
    building_shapes.append(polygon)


resort_block(-358, 0, 0, 18.67, 27.64, 2)
resort_block(-359, 54.74, 0, 74.48, 27.64, 2)
resort_block(-360, 18.67, 12.21, 54.74, 24.91, 1)
resort_block(-361, 29.05, 2.71, 43.03, 12.21, 1)
resort_block(-362, 55.59, 27.64, 72.62, 33.83, 1)
resort_block(-363, 53.41, 33.83, 74.47, 57.87, 1, 'hall')

# Two contiguous wings at different heights share the long stepped roof
# outline. Local axes parallel the brickwork, independent of the road bend.
def service_block(key, left, front, right, back, floors, kind='house'):
    corners = [(left, front), (left, back), (right, back), (right, front)]
    polygon = Polygon([service_plot(*corner) for corner in corners])
    record_block(key, '', '', floors, kind, polygon)
    building_shapes.append(polygon)


service_block(-367, 0, 0, 13.24, 12.73, 2, 'office')
service_block(-368, 13.24, .78, 21.91, 12.81, 2, 'office')
service_block(-370, 48.91, -7.52, 56.44, 3.2, 1, 'shed')
service_block(-371, 66.71, -4.01, 80.6, 3.41, 1)
service_block(-372, 43.53, -74.98, 58.19, -63.85, 2)
service_block(-373, 47.15, -63.85, 52.38, -60.31, 1)

def titov_block(key, left, low, right, high, floors=1, kind='house'):
    corners = [(left, low), (left, high), (right, high), (right, low)]
    polygon = Polygon([titov_plot(*corner) for corner in corners])
    record_block(key, '', '', floors, kind, polygon)
    building_shapes.append(polygon)


titov_block(-374, -28.42, -34.71, -14.77, -21.01)
titov_block(-375, -6.31, -22.61, 6.37, -13.27)
titov_block(-376, 6.37, -21.03, 9.82, -14.18)
titov_block(-377, 10.37, -21.82, 15.03, -13.51, 1, 'shed')
titov_block(-378, 17.87, -22.91, 24.97, -14.86)
titov_block(-379, 22.06, -28.03, 28.09, -22.91, 1, 'shed')
titov_block(-380, 30.65, -31.21, 40.94, -19.01)
titov_block(-381, 27.86, -34.31, 33.48, -31.21)
titov_block(-382, -4.69, 28.37, .98, 34.68, 1, 'shed')
titov_block(-383, 1.99, 27.64, 9.14, 37.38)
titov_block(-384, 10.28, 29.33, 23.83, 42.78, 2)
titov_block(-385, 11.13, 26.95, 15.81, 29.33)
titov_block(-386, 24.84, 25.73, 35.55, 37.34)
titov_block(-387, 36.11, 28.05, 42.67, 35.61, 1, 'shed')

titov_block(-388, 52.13, -24.66, 57.96, -17.63)
titov_block(-389, 57.96, -24.6, 60.73, -20.12, 1, 'shed')
titov_block(-390, 65.39, -26.71, 73.47, -17.49)
titov_block(-391, 99.87, -28.42, 110.52, -18.82)
titov_block(-392, 110.52, -26.45, 114.47, -18.84, 1, 'shed')
titov_block(-393, 114.47, -31.94, 125.8, -20.11)
titov_block(-394, 128.31, -27.54, 132.81, -20.71, 1, 'shed')
titov_block(-395, 134.41, -32.51, 142.37, -23.19)
titov_block(-396, 150.63, -34.04, 159.52, -24.02)
titov_block(-397, 43.96, 25.22, 54.34, 33.26)
titov_block(-398, 56.9, 23.89, 66.91, 34.58)
titov_block(-399, 80.53, 23.98, 88.27, 35.14)
titov_block(-400, 94.24, 23.04, 105.74, 32.39)
titov_block(-401, 109.74, 22.27, 115.61, 33.58, 1, 'shed')
titov_block(-402, 116.06, 20.79, 129.85, 34.04)
titov_block(-403, 148.24, 13.87, 160.39, 28.77, 2)
titov_block(-404, 168.81, 16.08, 178.71, 27.72, 2)


# The street turns more sharply than the house fronts. Use the actual
# rotation of each property, especially the fan of yards from 36 to 42.
# Coordinates here are centres, outer dimensions and yaw in local metres.
def meadow_block(key, u, v, width, depth, angle=0, floors=1, number='', kind='house'):
    c, s = math.cos(angle), math.sin(angle)
    corners = [(-1, -1), (-1, 1), (1, 1), (1, -1)]
    polygon = Polygon([meadow_plot(u + (c * dx * width + s * dz * depth)/2,
                                     v + (c * dz * depth - s * dx * width)/2)
                       for dx, dz in corners])
    record_block(key, 'улица Мочалина' if number else '', number, floors, kind, polygon)
    building_shapes.append(polygon)


meadow_block(-405, 25.69, -17.92, 8.03, 10.67, -.128)
meadow_block(-406, 33.64, -29., 4.48, 9.33, -.142, kind='shed')
meadow_block(-407, 40.12, -17.8, 8.56, 9.46, -.153)
meadow_block(-408, 47.092, -16.718, 5.38, 6.72, -.153)
meadow_block(-409, 60.03, -18.75, 8.63, 11.53, .102)
meadow_block(-410, 66.766, -20.133, 4.95, 6.72, .102, kind='shed')
meadow_block(-411, 75.47, -24.64, 8.21, 13.18, .094)
meadow_block(-412, 84.61, -33.21, 8.71, 13.3, .151, floors=2)
meadow_block(-413, 96.88, -24.44, 11.02, 7.38, .481)
meadow_block(-414, 95.48, -9.05, 4.61, 2.55, .058, kind='shop')
meadow_block(-415, 116.16, -25.42, 8.77, 10.13, .057, number='36')
meadow_block(-416, 126.38, -25.71, 4.02, 8.99, -.05, kind='shed')
meadow_block(-417, 136.12, -26.05, 8.67, 6.59, .078)
meadow_block(-418, 141.952, -27.118, 3.12, 4.73, .078, kind='shed')
meadow_block(-419, 151.56, -22.84, 9.77, 11.44, .101)
meadow_block(-420, 158.335, -23.617, 3.65, 9.5, .101, kind='shed')
meadow_block(-421, 171.04, -25.37, 13.67, 10.42, -.052, number='42')
meadow_block(-422, 172.6, -40.71, 14.88, 19.64, -.052, kind='shed')
meadow_block(-423, 189.22, -26.25, 7.56, 7.4, .001)
meadow_block(-424, 197.31, -26.3, 4.18, 8.16, .197, kind='shed')

# Lower row along the bend to the parish yard. Separate the street-front
# gables from the much deeper outbuildings. The three-panel gate is an
# open carport rather than another footprint under the long garage roof.
meadow_block(-425, 206.27, -34.72, 10.02, 14.27, .071)
meadow_block(-426, 214.85, -25.45, 4.65, 10.14, .077, kind='shed')
meadow_block(-427, 220.97, -25.36, 5.86, 8.53, .087)
meadow_block(-428, 220.41, -33.12, 6.42, 6.42, .087, kind='shed')
meadow_block(-429, 243.56, -34.12, 9.34, 11.07, -.012)
meadow_block(-430, 244.91, -44.62, 8.29, 9.82, -.012, kind='shed')
meadow_block(-431, 250.89, -31.08, 4.76, 5.12, .043, kind='shed')
meadow_block(-432, 259.36, -32.96, 8.68, 8.75, .021)
meadow_block(-433, 271.9, -34.38, 7.18, 9.75, -.026)
meadow_block(-434, 276.79, -33.67, 2.46, 9.12, -.026)
meadow_block(-435, 272.47, -49.51, 10.18, 20.25, -.026, kind='shed')
meadow_block(-436, 285.22, -39.27, 11.05, 12.21, -.047)
meadow_block(-437, 295.92, -33.84, 8.24, 8.23, .072)
meadow_block(-438, 296.49, -42.65, 6.71, 8.83, .129, kind='shed')
meadow_block(-439, 302.11, -33.02, 3.91, 6.89, .072)
meadow_block(-440, 326.39, -65.32, 11.41, 18.59, -.218, floors=2)

# Tikhvin parish in Titovka. The apse projects on the SE side. Keep the
# terrace OUT of the solid footprint so the entrance is reached on foot.
def tikhvin_plot(u, v):
    c, s = math.cos(-.205), math.sin(-.205)
    return meadow_plot(371.84 + c*u + s*v, 13.91 - s*u + c*v)


corner = [(-3.52, -7.09), (3.52, -7.09), (3.52, -6.31),
          (5.02, -6.31), (6.31, -5.02), (6.31, -3.52)]
cross = []
for k in range(4):
    face = corner
    if k == 3:
        face = [face[0]] + [(2.8 * math.sin(i*math.pi/12), -7.09 - 2.8*math.cos(i*math.pi/12))
                            for i in range(-6, 7)] + face[1:]
    angle = k * math.pi/2
    cross.extend(tikhvin_plot(math.cos(angle)*u-math.sin(angle)*v,
                              math.sin(angle)*u+math.cos(angle)*v) for u, v in face)
temple = Polygon(cross)
record_block(-441, 'улица Мочалина', '33', 1, 'church', temple)
building_shapes.append(temple)
# One-storey parish house with a little blue turret, on the far side of the court.
meadow_block(-442, 415.59, 42.72, 18.73, 29.87, -.286, kind='other')
meadow_block(-443, 388.22, 51.47, 5.29, 5.52, -.268, kind='shed')
# Small low roof in the corner of the walled precinct east of the apse.
meadow_block(-444, 342.44, .42, 4.93, 16.23, .102, kind='other')
# Plots opposite the church, beginning at the pair of wrought-iron gates.
meadow_block(-445, 336.33, -42.5, 7.07, 17.14, -.047, kind='shed')
meadow_block(-446, 348.77, -40.54, 10.58, 14.56, .035)
meadow_block(-447, 370.57, -42.3, 10.24, 9.7, .071, number='64')
meadow_block(-448, 389.25, -45.04, 9.97, 13.16, .105)
meadow_block(-449, 409.15, -44.99, 10.35, 10.16, .136)
meadow_block(-450, 417.5, -44.78, 5.06, 6.92, .001, kind='shed')
meadow_block(-451, 429.42, -52.05, 10.46, 21.85, .013)
meadow_block(-452, 444.02, -44.03, 3.32, 5.88, -.101, kind='shed')
meadow_block(-453, 441.44, -68.72, 8.85, 8.87, -.104, kind='shed')
meadow_block(-454, 460.58, -49.46, 7.16, 12.3, -.221)
meadow_block(-455, 315.89, -37.18, 5.31, 7.72, .081, kind='shed')
# Beyond the church. Small timber gables here are not separate dwellings.
# Split the annex and attached garage from the hipped section of a roof.
meadow_block(-456, 458.58, -10.94, 9.66, 8.86, -.165)
meadow_block(-457, 467.41, -.61, 6.42, 9.15, -.17)
meadow_block(-458, 479.75, 12.95, 11.55, 9.35, -.152)
meadow_block(-459, 471.63, -49.91, 4.12, 6.91, -.254, kind='shed')
meadow_block(-460, 478.59, -46.85, 8.48, 9.9, -.264)
meadow_block(-461, 485.49, -44.62, 5.32, 7.07, -.25, kind='shed')
meadow_block(-462, 493.93, -45.65, 7.17, 10.77, -.244)
meadow_block(-463, 494.23, -3.76, 8.61, 9.46, -.177)
meadow_block(-464, 501.59, -1.54, 5.91, 6.01, -.177)
meadow_block(-465, 509.57, -42.98, 8.59, 9.86, -.263)
meadow_block(-466, 513.94, -2.71, 8.06, 8.88, -.264)
meadow_block(-467, 520.37, -.97, 5.12, 8.84, -.264)
# Left: two dark lintels, then the lighter roof over its narrower wing.
# Right: hipped dwelling, a separate brick loft and a house being finished.
meadow_block(-468, 528.18, -45.18, 7.72, 19.42, -.184)
meadow_block(-469, 535.57, -37.13, 9.40, 6.05, -.184)
meadow_block(-470, 546.21, -36.41, 7.18, 9.09, -.074)
meadow_block(-471, 561.54, -32.70, 8.01, 7.30, -.671)
meadow_block(-472, 534.27, 3.45, 10.23, 13.95, -.192)
meadow_block(-473, 545.02, 3.12, 5.24, 8.92, -.192, kind='shed')
meadow_block(-474, 557.96, 7.51, 18.39, 15.58, -.20)
meadow_block(-475, 537.30, 13.97, 5.31, 5.53, -.192, kind='shed')
meadow_block(-476, 561.25, 20.17, 5.04, 7.59, -.20, kind='shed')
meadow_block(-477, 572.01, -30.86, 6.65, 5.26, -.289)
meadow_block(-478, 580.02, -32.22, 7.96, 10.60, -.220)
meadow_block(-479, 574.17, 7.02, 10.55, 9.14, -.256)
meadow_block(-480, 581.39, 8.53, 4.12, 8.82, -.256)
meadow_block(-481, 595.49, 10.37, 10.39, 9.70, -.192, number='49')
# At number 49 the pitched side porch, wicket and garage entrance are
# separate structures. There is no living space across the side drive.
meadow_block(-482, 589.59, -30.58, 8.67, 10.68, -.165)
meadow_block(-483, 604.07, -28.15, 9.83, 10.67, -.153)
meadow_block(-484, 613.86, -24.91, 4.12, 6.65, -.164, kind='shed')
meadow_block(-485, 622.38, -25.97, 8.97, 10.72, -.182)
meadow_block(-486, 630.33, -24.98, 6.48, 8.13, -.182, kind='shed')
meadow_block(-487, 613.41, 13.79, 10.36, 11.19, -.224)
meadow_block(-488, 632.65, 16.23, 9.55, 10.50, -.227)
meadow_block(-489, 643.09, 16.91, 4.62, 8.49, -.192, kind='shed')
meadow_block(-490, 616.41, 29.23, 6.34, 6.87, -.16, kind='shed')
meadow_block(-491, 650.128, -14.879, 9.31, 9.86, -.165)
meadow_block(-492, 657.51, 20.72, 13.42, 11.344, -.147)
meadow_block(-493, 668.35, 22.56, 6.05, 8.19, -.147)
meadow_block(-494, 658.691, -14.644, 6.33, 6.84, -.157, kind='shed')

# Three wings at the unroofed corner, followed by separate yards and garages.
meadow_block(-495, 674.010, 23.531, 4.07, 6.543, -.15, kind='shed')
meadow_block(-496, 696.817, 35.322, 9.524, 8.18, .712, floors=2)
meadow_block(-497, 701.023, 29.260, 4.523, 4.5, .712)
meadow_block(-498, 704.626, 36.831, 5.381, 4.102, .712, kind='shed')
meadow_block(-499, 699.921, -6.882, 7.754, 8.705, -.146)
meadow_block(-500, 703.420, -14.005, 8.057, 6.102, -.146)
meadow_block(-501, 711.190, -4.095, 4.057, 6.531, -.14, kind='shed')
meadow_block(-502, 717.782, -5.710, 7.101, 11.301, -.14)
meadow_block(-503, 737.342, -2.613, 8.302, 8.511, -.149)
meadow_block(-504, 742.691, -12.290, 6.293, 6.071, -.149)
meadow_block(-505, 724.057, -4.331, 3.54, 8.211, -.151)
meadow_block(-506, 756.564, 0.275, 7.927, 9.107, -.148)
meadow_block(-507, 775.185, 2.417, 7.944, 10.629, -.154)
meadow_block(-508, 728.745, 35.516, 7.813, 11.277, -.124, number='59')
meadow_block(-509, 733.881, 34.836, 2.067, 8.633, -.124)
meadow_block(-510, 736.098, 34.361, 1.937, 6.828, -.124, kind='shed')
meadow_block(-511, 723.254, 32.573, 3.474, 6.651, -.124, kind='shed')
meadow_block(-512, 752.351, 38.957, 9.736, 11.002, -.176, number='61')
meadow_block(-513, 759.027, 37.999, 2.773, 6.803, -.176)
meadow_block(-514, 764.230, 43.208, 4.945, 6.362, -.176, kind='shed')
meadow_block(-515, 772.681, 42.432, 8.998, 11.27, -.183, number='63')
meadow_block(-516, 784.184, 43.537, 4.023, 8.904, -.185, kind='shed')
meadow_block(-517, 766.054, 36.821, 3.394, 2.147, -.163, kind='shed')

# Split the large outline into its separate wings, garages and dwellings.
meadow_block(-518, 794.215, 8.000, 6.389, 9.127, -.144, number='134')
meadow_block(-519, 804.337, 10.580, 3.98, 6.875, -.154, kind='shed')
meadow_block(-520, 811.584, 9.405, 7.17, 10.156, -.149)
meadow_block(-521, 816.369, 11.081, 2.526, 8.118, -.149)
meadow_block(-522, 822.074, 12.625, 4.137, 6.917, -.158, kind='shed')
meadow_block(-523, 828.119, 12.754, 6.35, 8.848, -.16, number='138')
meadow_block(-524, 832.505, 13.925, 2.55, 7.789, -.16)
meadow_block(-525, 799.039, 7.496, 2.869, 5.812, -.144)
meadow_block(-526, 837.134, 9.287, 4.267, 5.612, -.211, kind='shed')
meadow_block(-527, 792.261, 44.595, 9.014, 9.884, -.177, number='65')
meadow_block(-528, 798.331, 45.075, 2.958, 8.563, -.177)
meadow_block(-529, 813.121, 47.426, 8.082, 9.262, -.143)
meadow_block(-530, 818.688, 47.997, 2.967, 8.622, -.143)
meadow_block(-531, 826.566, 47.990, 3.693, 6.559, -.151, kind='shed')
meadow_block(-532, 834.155, 51.179, 10.117, 12.16, -.164)
meadow_block(-533, 846.738, 13.266, 9.066, 11.027, -.144, number='140')
meadow_block(-534, 857.912, 13.152, 9.22, 13.97, -.158)
meadow_block(-535, 866.460, 19.507, 7.54, 9.35, -.145)
meadow_block(-536, 871.610, 19.094, 2.38, 7.274, -.145)
meadow_block(-537, 845.652, 51.887, 4.383, 9.176, -.165, kind='shed')
meadow_block(-538, 844.720, 62.150, 4.438, 4.27, -.147, kind='shed')
meadow_block(-539, 857.549, 56.580, 3.814, 10.476, -.157)
meadow_block(-540, 861.358, 57.183, 3.829, 10.476, -.157)
meadow_block(-541, 867.049, 58.084, 7.648, 10.476, -.157, floors=2)
meadow_block(-542, 872.740, 58.985, 3.829, 10.476, -.157)
meadow_block(-543, 876.549, 59.588, 3.814, 10.476, -.157)

# First properties beyond the wide west mouth of the bypass.
meadow_block(-544, 948.583, -6.267, 11.343, 10.014, .166)
meadow_block(-545, 941.174, -3.195, 3.98, 5.697, .166, kind='shed')
meadow_block(-546, 963.097, -8.340, 10.096, 10.121, .158)
meadow_block(-547, 969.994, -9.054, 3.506, 8.489, .158, kind='shed')
meadow_block(-548, 977.501, -3.247, 9.361, 9.095, .099)
meadow_block(-549, 961.027, 41.089, 9.357, 10.497, -.154)
meadow_block(-550, 959.760, 62.930, 12.142, 5.742, -.164, kind='shed')
meadow_block(-551, 981.280, 42.010, 10.39, 9.488, -.242)
meadow_block(-552, 992.855, -4.036, 8.24, 9.331, .157)
meadow_block(-553, 999.165, -4.732, 4.118, 8.482, .157, kind='shed')
meadow_block(-554, 1009.697, -6.424, 10.567, 8.737, .113)
meadow_block(-555, 1010.359, -13.749, 5.095, 5.429, .113)
meadow_block(-556, 1025.909, -6.956, 8.036, 9.082, .031)
meadow_block(-557, 1027.160, -14.062, 4.738, 4.834, .031)
meadow_block(-558, 1042.268, -7.958, 8.405, 8.921, .025)
meadow_block(-559, 1034.607, -6.800, 5.764, 6.189, -.049, kind='shed')
meadow_block(-560, 989.391, 41.594, 4.687, 7.44, -.164, kind='shed')
meadow_block(-561, 1000.964, 43.715, 10.522, 9.12, -.221)
meadow_block(-562, 1024.159, 47.693, 9.876, 13.964, -.207)
meadow_block(-563, 1030.608, 48.351, 2.822, 12.77, -.207)
meadow_block(-564, 1035.126, 46.505, 4.587, 9.396, -.168, kind='shed')
meadow_block(-565, 1013.870, 45.662, 4.69, 12.095, -.121, kind='shed')
meadow_block(-566, 1046.072, 45.140, 10.42, 11.551, -.085, floors=2)
meadow_block(-567, 1020.117, 56.258, 6.225, 3.98, -.207)
meadow_block(-568, 935.506, -9.332, 7.994, 4.437, -1.512, kind='shed')
# Steep rooflines behind the 14K-3 shelter.
meadow_block(-569, 961.031, -71.135, 6.678, 12.213, -1.682, kind='shed')
meadow_block(-570, 962.101, -86.338, 11.46, 13.551, -1.574)
meadow_block(-571, 962.341, -98.527, 10.829, 13.276, -1.643)
meadow_block(-572, 985.556, -84.951, 11.285, 14.735, -1.597)
meadow_block(-573, 982.701, -70.065, 6.311, 8.666, -1.567, kind='shed')

# Three frontages with different setbacks. Keep the two open front yards
# separate from the garages and the main houses behind them.
meadow_block(-574, 1056.688, -11.045, 8.955, 9.277, .037)
meadow_block(-575, 1062.682, -8.099, 2.669, 5.057, .037, kind='shed')
meadow_block(-576, 1071.860, -10.239, 8.308, 8.776, .039)
meadow_block(-577, 1078.609, -10.900, 4.929, 11.38, .039, kind='shed')
meadow_block(-578, 1086.547, -7.732, 8.054, 10.44, .064)
meadow_block(-579, 1091.073, -15.493, 6.671, 4.035, .064)
meadow_block(-580, 1105.082, -6.350, 7.834, 9.068, -.074)
meadow_block(-581, 1112.104, -6.233, 4.793, 8.018, -.074, kind='shed')
meadow_block(-582, 1119.385, -6.083, 8.741, 9.539, .012)
meadow_block(-583, 1130.517, -3.538, 8.268, 9.711, -.053)
meadow_block(-584, 1132.354, -15.839, 5.438, 8.07, .028, kind='shed')
meadow_block(-585, 1055.187, 45.305, 4.302, 11.01, -.124, kind='shed')
meadow_block(-586, 1062.799, 47.116, 10.843, 12.76, -.124, number='81')
meadow_block(-587, 1071.853, 48.633, 6.852, 11.749, -.124, kind='shed')
meadow_block(-588, 1082.270, 48.382, 9.863, 12.904, -.094, floors=2)
meadow_block(-589, 1093.466, 49.008, 5.684, 13.725, -.094, floors=2, kind='shed')
meadow_block(-590, 1105.967, 51.597, 12.22, 13.424, -.05)
meadow_block(-591, 1098.064, 51.936, 3.112, 10.781, -.05, kind='shed')
meadow_block(-592, 1114.370, 52.947, 3.875, 10.692, -.05, kind='shed')
meadow_block(-593, 1124.460, 58.170, 12.673, 11.141, -.126)
meadow_block(-594, 1063.607, 67.349, 7.885, 7.358, -.15, kind='shed')
meadow_block(-595, 1082.103, 65.748, 8.812, 12.449, -.222)
meadow_block(-596, 1097.522, 69.099, 17.872, 8.657, -.24, kind='shed')

# Cottage 172, the tyre-lined drive, shared access and garage wings opposite.
meadow_block(-597, 1141.587, -2.663, 9.033, 11.311, -.155)
meadow_block(-598, 1157.603, -3.579, 8.243, 14.61, -.045, number='172')
meadow_block(-599, 1172.115, 1.973, 7.65, 9.063, -.078)
meadow_block(-600, 1188.724, 3.309, 7.193, 8.302, -.223)
meadow_block(-601, 1209.631, 4.951, 9.723, 11.311, .008, floors=2)
meadow_block(-602, 1222.824, 1.602, 4.104, 8.468, -.212, kind='shed')
meadow_block(-603, 1220.910, 10.571, 6.52, 7.511, -.134)
meadow_block(-604, 1144.879, 59.198, 13.245, 11.173, -.095)
meadow_block(-605, 1166.305, 56.656, 14.436, 13.799, -.15)
meadow_block(-606, 1187.579, 56.936, 10.338, 11.734, -.097)
meadow_block(-607, 1200.713, 58.724, 3.23, 11.345, -.25, kind='shed')
meadow_block(-608, 1208.205, 59.961, 10.991, 13.475, -.223)
meadow_block(-609, 1180.314, 56.136, 3.995, 11.508, -.097, kind='shed')
meadow_block(-610, 1185.634, 49.368, 5.055, 2.734, -.097)
meadow_block(-611, 1194.205, 57.220, 2.734, 10.577, -.097, kind='shed')
meadow_block(-612, 1159.963, 66.999, 4.333, 7.838, -.15, kind='shed')
meadow_block(-613, 1145.117, 73.701, 10.387, 6.783, -.238, kind='shed')
meadow_block(-614, 1150.332, -22.173, 8.59, 12.453, -.044)
meadow_block(-615, 1162.730, -23.621, 12.238, 10.374, .072, kind='shed')
meadow_block(-616, 1188.290, -6.686, 6.496, 4.094, -.003, kind='shed')
meadow_block(-617, 1214.906, -11.505, 5.939, 5.525, .008, kind='shed')
meadow_block(-618, 1171.759, -6.301, 8.703, 5.799, -.076, kind='shed')
meadow_block(-619, 1167.804, -12.825, 5.153, 4.193, -.082, kind='shed')
meadow_block(-620, 1194.737, 71.197, 3.834, 6.618, -.128, kind='shed')
meadow_block(-621, 1225.767, 12.029, 3.164, 5.922, -.134)
meadow_block(-622, 1232.669, 4.186, 9.765, 10.438, -.153)
meadow_block(-623, 1236.178, 14.607, 5.992, 6.91, -.153)
meadow_block(-624, 1248.160, 19.070, 4.134, 7.045, -.226, kind='shed')
meadow_block(-625, 1251.521, 29.973, 3.719, 9.972, -.135, kind='shed')
meadow_block(-626, 1257.869, 31.190, 9.057, 9.27, -.135)
meadow_block(-627, 1258.040, 22.851, 7.016, 7.127, -.135, kind='shed')
meadow_block(-628, 1266.651, 15.657, 7.165, 9.208, -.111, number='184')
meadow_block(-629, 1270.977, 17.863, 1.75, 5.471, -.111, kind='shed')
meadow_block(-630, 1278.255, 17.300, 10.91, 15.262, -.224)
meadow_block(-631, 1293.610, 21.640, 9.09, 8.96, -.239)
meadow_block(-632, 1238.384, 60.028, 6.281, 10.721, -.131, kind='shed')
meadow_block(-633, 1225.137, 66.012, 10.587, 10.742, -.131, number='97')
meadow_block(-634, 1220.906, 56.350, 3.346, 6.915, -.101, kind='shed')
meadow_block(-635, 1232.469, 57.971, 2.629, 6.938, -.131, kind='shed')
meadow_block(-636, 1226.784, 80.169, 19.676, 8.343, -.131, kind='shed')
meadow_block(-637, 1217.311, 68.960, 2.488, 10.897, -.131, kind='shed')
meadow_block(-638, 1239.770, 81.110, 5.419, 9.98, -.065, kind='shed')
meadow_block(-639, 1249.890, 91.070, 5.92, 8.26, -.125, kind='shed')
meadow_block(-640, 1251.290, 79.950, 3.22, 7.41, -.135, kind='shed')
meadow_block(-641, 1258.497, 68.503, 13.119, 11.622, -.195)
meadow_block(-642, 1266.790, 70.068, 3.239, 11.622, -.195, kind='shed')
meadow_block(-643, 1279.920, 65.920, 13.945, 12.808, .016)
meadow_block(-644, 1211.550, -25.980, 14.61, 12.61, -.078, floors=2)
meadow_block(-645, 1263.180, -8.210, 7.43, 7.47, -.243, kind='shed')
meadow_block(-646, 1287.290, 7.993, 3.812, 6.293, -.097, kind='shed')
meadow_block(-647, 1287.910, -0.770, 4.58, 4.72, -.041, kind='shed')
meadow_block(-648, 1294.840, 0.270, 7.94, 4.43, -.325, kind='shed')
meadow_block(-649, 1300.960, 1.740, 3.62, 5.62, -.211, kind='shed')
# At the gravel link. Types and elevations behind the first yards are estimates.
meadow_block(-650, 1299.589, 67.570, 9.842, 13.191, -.145, number='103')
meadow_block(-651, 1292.808, 67.162, 3.588, 13.092, -.145, kind='shed')
meadow_block(-652, 1306.185, 68.059, 3.146, 12.266, -.145, kind='shed')
meadow_block(-653, 1288.936, 72.045, 2.008, 4.997, -.145, kind='shed')
meadow_block(-654, 1294.029, 79.982, 5.344, 11.632, -.145, kind='shed')
meadow_block(-655, 1285.581, 55.377, 2.663, 3.336, -.139, kind='shed')
meadow_block(-656, 1302.422, 19.139, 6.604, 8.448, -.253)
meadow_block(-657, 1311.376, 23.483, 7.931, 11.279, -.253)
meadow_block(-658, 1318.175, 17.920, 2.173, 6.247, -.253, kind='shed')
meadow_block(-659, 1311.370, 3.730, 7.09, 6.34, -.087, kind='shed')
meadow_block(-660, 1326.294, 24.133, 9.751, 13.12, -.143)
meadow_block(-661, 1332.897, 19.079, 1.627, 7.88, -.143, kind='shed')
meadow_block(-662, 1339.200, 25.660, 10.1, 12.18, -.066)
meadow_block(-663, 1340.190, 12.070, 9.36, 6.49, -.229, kind='shed')
meadow_block(-664, 1315.180, 90.210, 10.75, 6.41, -.073, kind='shed')
meadow_block(-665, 1320.646, 64.442, 9.882, 12.297, -.13)
meadow_block(-666, 1313.759, 63.025, 3.991, 10.352, -.13, kind='shed')
meadow_block(-667, 1327.340, 64.323, 3.114, 10.313, -.13, kind='shed')
meadow_block(-668, 1330.350, 64.283, 2.216, 7.11, -.13, kind='shed')
meadow_block(-669, 1319.083, 25.588, 3.65, 7.891, -.11, kind='shed')
meadow_block(-670, 1347.160, 70.830, 10.071, 16.144, -.118)
meadow_block(-671, 1354.638, 69.733, 3.55, 9.789, -.113, kind='shed')
meadow_block(-672, 1346.480, 92.260, 7.42, 5.14, -.195, kind='shed')
meadow_block(-673, 1354.440, 114.000, 4.03, 13.16, -.151, kind='shed')
meadow_block(-674, 1338.090, 145.050, 13.2, 10.38, -.229)
meadow_block(-675, 1311.940, 140.870, 12.57, 10.06, -.177)
meadow_block(-676, 1314.820, 124.350, 9.27, 8.1, -.239, kind='shed')
meadow_block(-677, 1304.870, 120.030, 6.59, 8.31, -.125, kind='shed')
meadow_block(-678, 1326.960, 179.560, 8.35, 15.05, -.261)
meadow_block(-679, 1312.340, 176.620, 14.59, 14.76, -.21)
meadow_block(-680, 1293.860, 135.480, 9.44, 14.97, -.231)
meadow_block(-681, 1343.160, 179.420, 8.57, 9.55, -.317)
# At the two consecutive brick houses, one with an unfinished upper arcade.
meadow_block(-682, 1359.215, 67.011, 4.192, 10.07, -.095, kind='shed')
meadow_block(-683, 1369.458, 80.719, 13.027, 23.628, -.122, number='109')
meadow_block(-684, 1358.079, 90.880, 6.413, 11.316, -.142, kind='shed')
meadow_block(-685, 1382.520, 85.291, 5.51, 15.915, -.148, kind='shed')
meadow_block(-686, 1384.617, 69.472, 10.796, 13.984, -.117)
meadow_block(-687, 1392.115, 74.884, 4.77, 17.465, -.124, kind='shed')
meadow_block(-688, 1402.233, 73.837, 14.279, 18.126, -.094)
meadow_block(-689, 1405.215, 91.083, 13.352, 12.535, -.198, kind='shed')
meadow_block(-690, 1409.230, 105.890, 7.79, 9.21, -.098, kind='shed')
meadow_block(-691, 1355.460, 28.250, 9.26, 9.66, -.195)
meadow_block(-692, 1360.690, 9.300, 14.73, 6.07, -.076, kind='shed')
meadow_block(-693, 1371.200, 30.270, 8.225, 8.664, -.324)
meadow_block(-694, 1378.030, 12.290, 5.19, 4.77, -.082, kind='shed')
meadow_block(-695, 1383.364, 32.830, 6.372, 8.456, -.211)
meadow_block(-696, 1388.891, 33.420, 4.415, 9.714, -.213, kind='shed')
meadow_block(-697, 1397.936, 34.374, 8.773, 10.498, -.128, number='202')
meadow_block(-698, 1403.900, 34.188, 2.747, 9.91, -.128, kind='shed')
meadow_block(-699, 1409.528, 34.602, 4.249, 7.642, -.111, kind='shed')
meadow_block(-700, 1389.168, 22.706, 11.687, 9.42, -.224, kind='shed')
meadow_block(-701, 1402.409, 23.867, 8.309, 8.31, -.217, kind='shed')

# White brick gables, side garages and orchard beyond the second arcade.
meadow_block(-702, 1426.555, 76.685, 16.913, 12.819, -.145, floors=2)
meadow_block(-703, 1449.894, 79.316, 9.313, 13.589, -.097)
meadow_block(-704, 1466.385, 87.258, 10.074, 11.816, -.134)
meadow_block(-705, 1489.135, 87.482, 11.79, 11.419, -.144, floors=2)
meadow_block(-706, 1443.302, 75.771, 4.157, 7.867, -.097, kind='shed')
meadow_block(-707, 1473.401, 87.736, 3.719, 9.845, -.134, kind='shed')
meadow_block(-708, 1442.713, 82.677, 3.095, 4.519, -.115, kind='shed')
meadow_block(-709, 1444.435, 91.642, 4.768, 10.224, -.24, kind='shed')
meadow_block(-710, 1496.846, 102.874, 15.683, 10.291, -.149, kind='shed')
meadow_block(-711, 1420.703, 33.712, 8.848, 10.147, -.088)
meadow_block(-712, 1422.599, 20.584, 8.018, 12.788, -.172, kind='shed')
meadow_block(-713, 1434.664, 35.347, 6.531, 9.301, -.18)
meadow_block(-714, 1444.784, 38.170, 5.291, 6.971, -.384)
meadow_block(-715, 1455.244, 38.873, 5.81, 6.835, -.184)
meadow_block(-716, 1463.624, 38.464, 3.69, 6.703, -.088, kind='shed')
meadow_block(-717, 1469.667, 39.501, 8.269, 8.353, -.087)
meadow_block(-718, 1486.309, 41.125, 9.897, 11.432, -.076)
meadow_block(-719, 1430.491, 18.082, 3.969, 4.482, -.05, kind='shed')
meadow_block(-720, 1430.725, 11.068, 4.305, 4.162, -.14, kind='shed')
meadow_block(-721, 1454.830, 22.129, 4.823, 7.594, -.12, kind='shed')
meadow_block(-722, 1465.012, 24.614, 3.858, 11.443, -.097, kind='shed')
meadow_block(-723, 1465.681, 13.305, 3.949, 6.957, .021, kind='shed')
meadow_block(-724, 1474.295, 18.213, 10.813, 5.263, -.082, kind='shed')
meadow_block(-725, 1490.421, 15.455, 11.21, 6.298, -.194, kind='shed')

# Brick-and-white corner and covered veranda on the second lane to Nezhury.
meadow_block(-726, 1570.589, 90.162, 19.914, 14.921, -.152, floors=2, number='127')
meadow_block(-727, 1576.009, 114.294, 7.143, 3.015, -.283, kind='shed')
meadow_block(-728, 1559.429, 103.300, 5.128, 8.35, -.207, kind='shed')

# The two gables, the red house with five windows and the swing on Mochalina.
meadow_block(-729, 1511.802, 91.378, 12.436, 15.872, -.181, floors=2)
meadow_block(-730, 1532.927, 87.539, 16.186, 12.926, -.159)
meadow_block(-731, 1504.358, 87.456, 3.54, 10.549, -.181)
meadow_block(-732, 1543.869, 84.936, 4.492, 4.887, -.159)
meadow_block(-733, 1528.449, 95.925, 7.387, 4.932, -.159, kind='shed')
meadow_block(-734, 1510.799, 103.882, 4.848, 4.638, -.076, kind='shed')
meadow_block(-735, 1521.030, 106.300, 4.61, 7.85, -.11, kind='shed')
meadow_block(-736, 1530.650, 102.070, 6.02, 4.79, -.247, kind='shed')
meadow_block(-737, 1519.350, 40.601, 10.503, 10.687, -.102)
meadow_block(-738, 1506.403, 39.402, 5.721, 10.387, -.093)
meadow_block(-739, 1538.123, 40.070, 8.474, 9.102, -.084, number='218')
meadow_block(-740, 1528.328, 42.538, 4.114, 7.144, -.088, kind='shed')
meadow_block(-741, 1554.688, 42.454, 6.486, 10.491, -.093)
meadow_block(-742, 1560.707, 42.884, 5.251, 10.698, -.099, floors=2, number='222')
meadow_block(-743, 1577.690, 47.225, 7.383, 9.131, -.19)
meadow_block(-744, 1527.190, 21.880, 9.22, 5.32, -.229, kind='shed')
meadow_block(-745, 1527.980, 28.580, 4.82, 3.64, -.297, kind='shed')
meadow_block(-746, 1541.220, 15.790, 4.63, 5.28, -.428, kind='shed')
meadow_block(-747, 1544.240, 30.630, 6.48, 9.81, -.313, kind='shed')
meadow_block(-748, 1558.820, 24.660, 11.09, 8.41, -.171, kind='shed')
meadow_block(-749, 1571.720, 35.040, 6.68, 4.68, .063, kind='shed')
meadow_block(-750, 1578.940, 26.360, 3.34, 5.14, -.003, kind='shed')
meadow_block(-751, 1569.603, 45.045, 5.964, 8.934, -.113)
meadow_block(-752, 1544.518, 40.973, 3.892, 8.666, -.093, kind='shed')
meadow_block(-753, 1499.175, 42.446, 7.031, 4.402, -.122, kind='shed')
meadow_block(-754, 1561.205, 33.997, 12.611, 5.142, -.099, kind='shed')

# The white gable, No. 131, and the low houses before the Titovka bend.
meadow_block(-755, 1590.170, 99.868, 9.362, 13.542, -.185)
meadow_block(-756, 1584.030, 96.010, 3.951, 8.059, -.185, kind='shed')
meadow_block(-757, 1608.666, 101.813, 9.846, 13.241, -.158, number='131')
meadow_block(-758, 1593.570, 115.050, 10.48, 7.212, -.316, kind='shed')
meadow_block(-759, 1623.440, 109.780, 4.62, 12.37, -.286, kind='shed')
meadow_block(-760, 1589.931, 49.464, 8.509, 8.415, -.129)
meadow_block(-761, 1592.410, 36.630, 5.96, 13.31, -.052, kind='shed')
meadow_block(-762, 1603.593, 49.194, 8.412, 11.754, -.133)
meadow_block(-763, 1616.890, 52.080, 9.35, 9.57, -.097)
meadow_block(-764, 1630.257, 52.610, 8.862, 9.61, -.181)
meadow_block(-765, 1594.400, 25.970, 4.28, 3.67, -.205, kind='shed')
meadow_block(-766, 1599.290, 35.790, 5.31, 7.95, -.262, kind='shed')
meadow_block(-767, 1600.130, 29.840, 5.48, 3.15, -.187, kind='shed')
meadow_block(-768, 1609.946, 50.601, 4.071, 5.307, -.097)
meadow_block(-769, 1625.510, 41.880, 4.51, 6.89, -.435, kind='shed')
meadow_block(-770, 1634.790, 35.490, 4.74, 11.07, -.219, kind='shed')
meadow_block(-771, 1597.168, 46.569, 4.274, 10.067, -.129, kind='shed')
meadow_block(-772, 1600.016, 99.431, 5.462, 7.681, -.18, kind='shed')

# Gardens on the bend opposite the Titovka stop.
meadow_block(-773, 1643.830, 54.082, 7.757, 9.061, -.19)
meadow_block(-774, 1640.370, 43.810, 4.031, 6.661, -.274, kind='shed')
meadow_block(-775, 1649.320, 43.312, 5.052, 11.534, -.191, kind='shed')
meadow_block(-776, 1663.036, 35.689, 11.78, 11.497, -.256, floors=2)
meadow_block(-777, 1668.625, 22.657, 6.3, 11.536, 1.394)
meadow_block(-778, 1677.269, 34.186, 4.37, 6.919, -.079, kind='shed')
meadow_block(-779, 1633.402, 102.723, 7.832, 12.181, -.471, floors=2)
meadow_block(-780, 1639.306, 105.618, 5.033, 11.981, -.471)
meadow_block(-781, 1651.802, 117.918, 10.392, 10.42, -.305, floors=2)
meadow_block(-782, 1656.254, 100.918, 3.728, 12.292, -.321, kind='shed')
meadow_block(-783, 1656.560, 133.094, 6.307, 9.218, -.451, kind='shed')
meadow_block(-784, 1673.17, 125.19, 9.82, 11.72, -0.458, floors=2)
meadow_block(-785, 1693.240, 108.144, 6.36, 4.471, -.237, kind='shed')
# Chamfered grocery by the fork. The covered bench alongside is open
# to pedestrians and therefore not part of this obstacle.
shop_slope = -1.968
shop_c, shop_s = math.cos(shop_slope), math.sin(shop_slope)
lukoshko = Polygon([meadow_plot(1678.941 + shop_c*x + shop_s*z,
                                54.527 - shop_s*x + shop_c*z)
                    for x, z in [(0, 0), (4.086, 0), (4.086, -.217), (9.753, -.217),
                                 (12.388, -2.698), (12.388, -5.536), (14.534, -7.64),
                                 (14.534, -11.2), (1.041, -8.623), (1.041, -7.785),
                                 (.08, -7.785), (.08, -4.285), (0, -4.285)]])
record_block(-786, '', '', 1, 'shop', lukoshko)
building_shapes.append(lukoshko)

# West end of Shishkina. Split two merged groups of low buildings at
# the first bend. Their adjoining gables run across the parcel and then
# along it. Reserve the visible gap between the houses for the gardens.
meadow_block(-787, 1660.55, -8.002, 6.845, 14.53, 1.406, kind='shed')
meadow_block(-788, 1651.107, -12.843, 4.267, 10.384, -0.148, kind='shed')
meadow_block(-789, 1666.35, -15.474, 6.4, 5.225, 1.397, kind='shed')
meadow_block(-790, 1658.398, -17.302, 3.54, 8.249, 1.42, kind='shed')
meadow_block(-791, 1642.208, -18.302, 9.801, 12.142, -0.237, floors=2)
meadow_block(-792, 1644.98, -8.156, 4.34, 4.812, -0.237, kind='shed')
meadow_block(-793, 1630.749, -16.606, 3.69, 11.062, -0.265, kind='shed')
meadow_block(-794, 1635.226, -18.715, 2.218, 10.556, -0.271, kind='shed')
meadow_block(-795, 1613.1, -19.895, 12.58, 10.396, -0.272, floors=2)
meadow_block(-796, 1604.113, -20.408, 3.36, 7.982, -0.272, kind='shed')
meadow_block(-797, 1597.62, -13.159, 9.84, 5.717, -0.272, kind='shed')

# The pale house and the mottled upper floor under the green roof
# are separate wings. The field road turns in front of this parcel.
meadow_block(-798, 1689.705, 133.521, 10.454, 11.927, -0.392, floors=2)
meadow_block(-799, 1685.234, 144.703, 9.584, 10.301, -0.405, floors=2)
meadow_block(-800, 1715.06, 131.847, 3.411, 9.278, -0.389, kind='shed')
meadow_block(-801, 1697.916, 162.982, 3.539, 10.506, -0.411, kind='shed')

# Buildings on the far side of the gates. The 2015 outlines reach well
# beyond the original street excerpt. The shed at the northern gate
# (378281937) is already in the game as a custom open-sided structure.
for key in (378281391, 378281393, 378281395, *range(378281926, 378281937)):
    shape = Polygon(points(rivers[key]))
    assert shape.is_valid and not any(b[0] == key for b in blocks)
    record_block(key, '', '', 3 if key == 378281391 else 1, 'hotel' if key == 378281391 else 'yes', shape)
    building_shapes.append(shape)

known = len(blocks)
known_index, streets_index, hydro = [STRtree(a) for a in (building_shapes, road_surfaces, water)]
# A single source line may be split into several labelled reaches, so
# indexing original geometry by the exported row count shifts every later
# path. Use the actual, rounded path and its own width in metres.
pedestrian = [(LineString(list(zip(coords[::2], coords[1::2]))), width)
              for _, _, level, width, _, coords in roads if level in (4, 5)]
walkways = STRtree([line.buffer(min(1.02, width / 2 + .07), cap_style='round')
                    for line, width in pedestrian])
# Include all playable road ends in the terrain grid and in map panning.
west, north, east, south = town.union(unary_union(ways)).bounds
# Assign local keys to the roofs for which we have a street-level view.
# The keys stay attached to their own footprint even if the input rows are
# reordered. An absent house must not shift all the following facades.
fronts = [
    (-101, -589, 1426, 1, 'shop'), (-102, -530, 1426, 3, 'school'),
    (-201, -875.8, 1450.2, 1, 'shed'), (-202, -878.4, 1463, 1, 'auto'),
    (-203, -881, 1474.4, 1, 'auto'), (-204, -883.6, 1485.8, 1, 'shed'),
    (-205, -883.9, 1493.2, 1, 'auto'), (-206, -884.2, 1499.2, 1, 'shed'),
    (-207, -884.6, 1505.8, 1, 'shed'), (-208, -887.6, 1516.5, 1, 'auto'),
    (-209, -889.6, 1526.2, 1, 'shed'), (-210, -892.3, 1536.6, 1, 'auto'),
    (-211, -896.6, 1552.0, 1, 'auto'), (-212, -900.5, 1574.8, 1, 'shop'),
    (-213, -914.1, 1610.6, 1, 'auto'), (-214, -931.1, 1624.6, 1, 'auto'),
    (-215, -950.1, 1628.8, 3, 'house'), (-216, -939.3, 1647.2, 1, 'shed'),
    (-217, -954.0, 1664.3, 1, 'house'), (-218, -980.0, 1684.4, 2, 'house'),
    (-219, -931.6, 1699.7, 1, 'pavilion'), (-220, -915.1, 1861.8, 2, 'shed'),
    (-221, -922.4, 1889.3, 1, 'shed'), (-222, -993, 1896.6, 1, 'house'),
    (-223, -990.6, 1917.9, 1, 'house'), (-224, -985.5, 1931.7, 1, 'shed'),
    (-225, -985.6, 1945.3, 1, 'house'), (-226, -942.4, 1968.1, 1, 'hall'),
    (-227, -981.1, 1978.9, 1, 'house'), (-228, -942.6, 1988, 2, 'hall'),
    (-229, -939.6, 2010.3, 1, 'hall'), (-230, -994.5, 1984, 1, 'shed'),
    (-231, -967.2, 2064.8, 1, 'house'), (-232, -956, 2130.3, 1, 'house'),
    (-233, -953.4, 2141, 1, 'shed'), (-234, -949.1, 2172.7, 1, 'house'),
    (-235, -918.85, 2341.2, 1, 'shop'), (-236, -896.55, 2489.3, 1, 'shop'),
    (-237, -892.2, 2502.7, 1, 'shop'),
    (-238, -1135.15, 2967.27, 1, 'shed'), (-239, -947.63, 2778, 1, 'hall'),
    (-240, -1160.12, 3014.13, 1, 'hall'),
    (-241, -529.8, 2675.4, 1, 'shed'), (-242, -508.6, 2647.8, 1, 'hall'),
    (-243, -651.7, 2768.6, 1, 'shed'), (-244, -675.5, 2785.9, 1, 'shed'),
    (-245, -518.8, 2243.8, 5, 'flat'), (-246, -522.4, 2086.8, 1, 'shed'),
    (-247, -530.6, 1987.8, 1, 'shed'), (-248, -534.7, 2090.8, 1, 'house'),
    (-249, -528.4, 2080.2, 1, 'shed'), (-250, -536.8, 1979.3, 1, 'house'),
    (-251, -322.81, 1878.34, 1, 'shop'), (-252, -309.41, 1857.23, 1, 'house'),
    (-253, -331.39, 1891.85, 1, 'house'), (-254, -340.19, 1907.58, 1, 'house'),
    (-255, -322.04, 1800.64, 1, 'shop'), (-256, -274.79, 1804.59, 1, 'house'),
    (-257, -281.99, 1817.79, 1, 'house'), (-258, -266.44, 1793.31, 1, 'house'),
    (-259, -351.76, 1923.92, 1, 'house'),
    (-260, -131.29, 1395.82, 2, 'office'), (-261, -150.85, 1389.31, 1, 'shed'),
    (-262, -101.55, 1373.24, 1, 'shed'), (-263, -203.98, 1420.73, 1, 'shed'),
    (-266, -560.38, 1500.14, 1, 'shed'),
    # Street-facing roofs opposite Yunost, north to south. House numbers
    # are not inferred from the address of the nearest panorama.
    (-268, -603.02, 1576.50, 1, 'house'),
    (-269, -601.61, 1592.34, 1, 'house'),
    (-270, -608.68, 1614.45, 1, 'house'),
    (-271, -603.83, 1622.35, 1, 'shed'),
    (-272, -606.72, 1631.50, 1, 'house'),
    (-273, -608.30, 1655.28, 1, 'shed'),
    (-274, -610.07, 1672.30, 1, 'house'),
    (-275, -614.63, 1690.22, 1, 'house'),
    (-276, -612.95, 1705.80, 1, 'house'),
    (-277, -616.85, 1714.65, 1, 'shed'),
    (-278, -617.70, 1723.53, 1, 'house'),
    (-279, -614.20, 1733.85, 1, 'shed'),
    (-281, -617.90, 1761.86, 1, 'house'),
    (-283, -620.0, 1778.25, 1, 'house'),
    (-285, -626.76, 1796.91, 1, 'house'),
    (-287, -625.16, 1815.38, 1, 'house'),
    (-288, -650.48, 1777.68, 2, 'house'),
    (-289, -591.2, 1774.9, 1, 'shed'),
    (-290, -592.83, 1791.91, 1, 'shed'),
    (-292, -608.19, 1940.60, 1, 'retail'),
    (-293, -605.88, 1959.89, 1, 'retail'),
    (-294, -586.41, 1985.78, 1, 'house'),
    (-295, -576.85, 1985.05, 1, 'shed'),
    (-296, -560.70, 1981.90, 1, 'house'),
    (-297, -648.85, 1824.25, 1, 'house'),
    # Street-facing and secondary roofs on Frunze west of the dairy.
    (-302, *mo_plot(31.8, -15.4), 1, 'house'),
    (-303, *mo_plot(42, -17.2), 1, 'house'),
    (-304, *mo_plot(67.4, -16.6), 1, 'house'),
    (-305, *mo_plot(88.2, -16.2), 1, 'house'),
    (-306, *mo_plot(107, -17), 1, 'house'),
    (-307, *mo_plot(119.3, -17), 1, 'shed'),
    (-308, *mo_plot(129.3, -17.4), 1, 'house'),
    (-309, *mo_plot(166.6, -16.2), 1, 'house'),
    (-310, *mo_plot(186.6, -20), 1, 'house'),
    (-311, *mo_plot(208.7, -17.6), 1, 'house'),
    (-312, *mo_plot(230.7, -18.5), 1, 'house'),
    (-313, *mo_plot(240.7, -17.7), 1, 'shed'),
    (-314, *mo_plot(250.6, -17.6), 1, 'house'),
    (-315, *mo_plot(304.4, -18.7), 1, 'house'),
    (-316, *mo_plot(41.8, 15.5), 1, 'house'),
    (-317, *mo_plot(65.9, 16), 1, 'house'),
    (-318, *mo_plot(83.1, 18.5), 1, 'house'),
    (-319, *mo_plot(102.1, 16.2), 1, 'house'),
    (-320, *mo_plot(124.9, 15.9), 1, 'house'),
    (-321, *mo_plot(143.6, 18.7), 1, 'house'),
    (-322, *mo_plot(164.4, 17.3), 1, 'house'),
    (-323, *mo_plot(182.4, 16.9), 1, 'house'),
    (-324, *mo_plot(207.9, 20.2), 1, 'house'),
    (-325, *mo_plot(225.3, 15.1), 1, 'house'),
    (-326, *mo_plot(244.4, 16.5), 1, 'house'),
    (-327, *mo_plot(263.6, 15.3), 1, 'house'),
    (-328, *mo_plot(284, 15.2), 1, 'house'),
    (-329, *mo_plot(305, 14.9), 1, 'house'),
    (-330, *mo_plot(317, 20.7), 1, 'shed'),
    (-331, *mo_plot(390.1, -30.5), 1, 'house'),
    (-332, *mo_plot(390.5, 14), 2, 'house'),
    (-352, *mo_plot(379.08, -32.51), 1, 'shed'),
    (-353, *mo_plot(701.26, -34.04), 1, 'house'),
    (-354, *mo_plot(982.74, 112.6), 1, 'house'),
    (-355, *mo_plot(939.12, 118.36), 2, 'house'),
    (-356, *mo_plot(1007.99, 121.9), 2, 'house'),
    (-357, *mo_plot(997.94, 101.2), 1, 'shed'),
    (-364, *mo_plot(*resort_plot(6.11, 86.17)), 2, 'office'),
    (-365, *mo_plot(*resort_plot(27.29, 86.17)), 2, 'office'),
    (-366, *mo_plot(*resort_plot(-29.14, 99.3)), 1, 'office'),
    (-369, *service_plot(42.15, -2.13), 1, 'house'),
    # The two red roofs and the smaller outbuilding at the end of the
    # dead-end track. Give the existing footprints stable local keys.
    (-901, -2614.8, 3762.5, 1, 'shed'),
    (-902, -2652.1, 3775.0, 1, 'shed'),
    (-903, -2623.3, 3694.7, 1, 'shed'),
    # Agrosnab, the store to its rear and a narrow link between them.
    (-911, -2432.9, 3836.0, 1, 'shop'),
    (-912, -2449.4, 3850.0, 1, 'shed'),
    (-913, -2432.3, 3844.6, 1, 'shed'),
    (-914, -2462.2, 3807.4, 1, 'shed'),
    # White brick gable, annex and shed by the first curve on Dokuchaeva.
    (-921, -1813.5, 3650.5, 1, 'house'),
    (-922, -1802.0, 3666.8, 1, 'shed'),
    # Street-facing brick cottages, paired garages and the small side lane.
    (-923, -1797.29, 3627.30, 1, 'house'),
    (-924, -1777.82, 3611.33, 1, 'house'),
    (-925, -1774.35, 3607.73, 1, 'shed'),
    (-926, -1766.02, 3600.48, 1, 'house'),
    (-927, -1762.35, 3606.77, 1, 'shed'),
    (-928, -1751.99, 3594.53, 1, 'shed'),
    (-929, -1761.32, 3588.36, 1, 'shed'),
    (-930, -1756.44, 3584.72, 1, 'shed'),
    (-931, -1751.57, 3581.08, 1, 'shed'),
    (-932, -1727.71, 3572.10, 1, 'house'),
    (-933, -1720.46, 3580.44, 1, 'house'),
    # Single-storey brick row on the inside of the bend, behind the gates.
    (-934, -1668.04, 3512.22, 1, 'house'),
    (-935, -1625.90, 3473.90, 1, 'shed'),
    (-936, -1623.20, 3465.50, 1, 'shed'),
    (-937, -1618.25, 3458.00, 1, 'house'),
    (-938, -1663.88, 3568.30, 1, 'house'),
    (-939, -1651.85, 3554.60, 1, 'house'),
    (-940, -1637.40, 3540.45, 1, 'house'),
    (-941, -1624.03, 3527.05, 1, 'house'),
    (-942, -1608.52, 3513.88, 1, 'house'),
    (-943, -1595.67, 3500.96, 1, 'house'),
    # Match the surveyed roofs before separating their individual frontages.
    (-944, -1608.01, 3440.20, 1, 'shed'),
    (-945, -1600.61, 3449.55, 1, 'house'),
    (-946, -1587.45, 3448.75, 1, 'shed'),
    (-947, -1598.05, 3437.20, 1, 'shed'),
    (-948, -1589.15, 3429.35, 1, 'shed'),
    (-949, -1573.89, 3429.65, 1, 'house'),
    (-950, -1572.45, 3414.70, 1, 'house'),
    (-951, -1566.24, 3404.50, 1, 'shed'),
    (-952, -1556.59, 3412.05, 1, 'house'),
    (-953, -1558.80, 3398.65, 1, 'shed'),
    (-954, -1542.70, 3397.45, 1, 'house'),
    (-955, -1521.86, 3400.50, 1, 'shed'),
    (-956, -1517.94, 3389.65, 1, 'shed'),
    (-957, -1522.79, 3371.20, 1, 'shed'),
    (-958, -1497.84, 3365.90, 1, 'construction'),
    (-959, -1580.09, 3482.20, 1, 'house'),
    (-960, -1559.38, 3461.70, 1, 'house'),
    (-961, -1548.50, 3459.80, 1, 'shed'),
    (-962, -1467.81, 3377.25, 1, 'shed'),
    (-963, -1487.32, 3409.90, 1, 'shed'),
    (-974, -1456.44, 3329.95, 1, 'shop'),
    (-979, -1440.39, 3462.95, 1, 'hall'),
    (-980, -1415.83, 3301.85, 1, 'tower'),
    (-981, -1362.56, 3234.75, 2, 'apartments'),
    (-983, -1363.76, 3215.85, 1, 'shop'),
    (-984, -1394.95, 3162.85, 1, 'house'),
    (-985, -1321.65, 3248.50, 2, 'hall'),
    (-986, -1324.95, 3196.00, 1, 'hall'),
    (-987, -1312.28, 3218.85, 1, 'hall'),
    (-988, -1310.68, 3159.40, 1, 'hall')
]
front_index = STRtree([Point(x, z) for _, x, z, *_ in fronts])

# Dokuchaeva. Several modern footprints combine the low sheds by the
# road and the cottages behind them. Model separate eaves, forecourts and
# the approach to the loading bay. Origin and axes match dokPoint().
# Rows give the midpoint of the front wall, width, depth and slope angle.
dok_fronts = {
    -944: ('shed', -18.298, 290.09, 8.354, 7.907, 0.111),
    -945: ('house', -29.655, 291.745, 15.284, 7.938, 0.128),
    -946: ('shed', -39.482, 297.748, 7.225, 6.43, 0.178),
    -947: ('shed', -25.821, 297.895, 5.19, 3.407, 0.199),
    -948: ('shed', -19.876, 311.703, 4.059, 13.963, 0.111),
    -949: ('house', -29.424, 319.599, 9.493, 17.814, 0.111),
    -950: ('house', -24.251, 330.208, 6.13, 11.38, 0.111),
    -951: ('shed', -23.896, 347.238, 8.976, 6.221, 0.111),
    -952: ('house', -35.905, 348.239, 14.098, 9.51, 0.131),
    -953: ('shed', -24.733, 354.335, 5.109, 7.66, 0.111),
    -954: ('house', -34.811, 367.034, 12.533, 16.986, 0.111),
    -955: ('shed', -54.088, 377.413, 11.996, 5.653, 0.145),
    -956: ('shed', -50.554, 388.133, 3.98, 3.657, 0.356),
    -957: ('shed', -32.369, 399.843, 13.389, 6.49, 0.103),
    -958: ('construction', -40.414, 421.271, 9.035, 19.877, 0.166),
    -959: ('house', -67.506, 278.745, 14.468, 9.532, 0.053),
    -960: ('house', -68.211, 302.483, 10.597, 13.542, 0.014),
    -961: ('shed', -76.584, 315.692, 4.79, 4.204, 0.076),
    -962: ('shed', -76.889, 432.527, 3.863, 6.924, 0.156),
    -963: ('shed', -82.136, 396.88, 5.12, 8.792, 0.273),
    -964: ('house', -68.816, 324.825, 10.94, 12.965, 0.045),
    -965: ('shed', -16.304, 277.477, 8.35, 5.487, 0.111),
    -966: ('shed', -16.992, 283.698, 3.588, 4.608, 0.111),
    -967: ('shed', -18.634, 306.594, 5.529, 3.64, 0.111),
    -968: ('house', -21.725, 300.716, 5.833, 3.42, 0.111),
    -969: ('shed', -20.215, 315.475, 3.338, 6.562, 0.111),
    -970: ('shed', -22.269, 336.389, 4.348, 6.54, 0.111),
    -971: ('house', -23.398, 320.616, 5.572, 5.667, 0.111),
    -972: ('shed', -26.815, 366.483, 10.963, 7.697, 0.111),
    -973: ('shed', -28.629, 379.062, 6.658, 11.456, 0.111),
    # Dokuchaeva 2-4. Keep the setback and loading platform between
    # the main entrance and the turn instead of filling the courtyard.
    -974: ('shop', -43.718, 488.416, 19.456, 17.551, -0.067),
    -975: ('shop', -48.205, 468.766, 20.315, 14.391, -0.067),
    -976: ('shop', -42.707, 454.858, 6.615, 20.808, -0.067),
    -977: ('shed', -38.834, 456.755, 10.674, 3.72, -0.067),
    -978: ('shed', -49.893, 499.75, 2.273, 10.631, -0.067),
    -980: ('tower', -61.065, 523.009, 4.798, 5.184, -0.023),
    -981: ('apartments', -51.591, 609.743, 33.731, 11.747, 0.435),
    -982: ('shed', -52.126, 513.547, 8.564, 5.741, -0.015),
    # Kiosk, lodge in the pines, two faces on the side drive and the
    # blind side of the long hall. The shallow booth and porches have
    # their own outlines so both open canopies stay accessible.
    -983: ('shop', -40.185, 620.045, 8.431, 5.734, 0.049),
    -984: ('house', 9.881, 634.936, 24.104, 13.007, -2.86),
    -985: ('hall', -98.183, 632.144, 12.352, 13.681, 1.894),
    -986: ('hall', -55.301, 656.602, 16.546, 10.075, -1.174),
    -987: ('hall', -80.449, 648.894, 33.381, 9.875, -1.202),
    -988: ('hall', -37.785, 697.613, 52.844, 8.855, 0.019)
}
dok_numbers = {-934: '18', -945: '12', -971: '10', -950: '8', -954: '6',
               -974: '2', -976: '4'}


def dok_outline(key):
    _, b, t, width, depth, a = dok_fronts[key]
    c, s = math.cos(dok_angle), math.sin(dok_angle)
    ox = -1824.03427691 + b * c + t * s
    oz = 3633.51008139 - b * s + t * c
    c, s = math.cos(dok_angle + math.pi/2 - a), math.sin(dok_angle + math.pi/2 - a)
    return Polygon([(ox + u*c + v*s, oz - u*s + v*c) for u, v in
                    [(-width/2, 0), (width/2, 0), (width/2, -depth), (-width/2, -depth)]])


for key in sorted(dok_fronts.keys() - {row[0] for row in fronts}):
    name = 'улица Докучаева' if key in dok_numbers else ''
    record_block(key, name, dok_numbers.get(key, ''), 1, dok_fronts[key][0], dok_outline(key))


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
        if any(len(index.query(shape, predicate='intersects')) for index in (known_index, hydro)):
            continue
        # In 2013 the west frontage of the department store opened onto a
        # broad flight of steps and a row of spruces. A later satellite
        # detection across those steps is not a separate house in this scene.
        # The stop at the bend is open-sided, modelled as a shelter.
        # A tree and the open forecourt at the corner by the last turn
        # on Zheleznodorozhnaya were detected as another tiny roof.
        if any(stand.covers(shape.centroid) for stand in stand_zones):
            continue
        # The later roof over the workshop gates is absent in October 2013.
        if shape.contains(Point(*service_plot(23.95, -5.23))):
            continue
        if shape.contains(Point(-121.86, 1395.88)):
            continue
        if shape.contains(Point(-824, 1391)) or shape.contains(Point(-669.39, 725.2)):
            continue
        garage = any(g.covers(shape.centroid) for g in courts)
        passage = any(line.intersection(shape).length > line.length * .6 for _, line, _ in passages)
        if not passage and not garage and len(streets_index.query(shape, predicate='intersects')):
            continue
        measured = feature['properties'].get('height') or -1
        levels = max(0, min(12, round(measured / 3.15)))
        shape = shape.simplify(.35)
        # A roof edge can overhang the pavement. Trim only the inferred
        # ground-level satellite footprints, never the mapped house or road.
        # Authored storefronts have fixed jambs indexed by wall number.
        # They are checked against the paths in the traversability test.
        if not len(front_index.query(shape, predicate='contains')):
            for j in walkways.query(shape, predicate='intersects'):
                shape = shape.difference(walkways.geometries[j])
        if garage:
            # The near kerb is a little further out than the raster road centre line.
            for j in streets_index.query(shape, predicate='dwithin', distance=1.6):
                shape = shape.difference(streets_index.geometries[j].buffer(1.6))
        for g in split(shape):
            if g.geom_type == 'Polygon' and g.area >= 16:
                # Checkerboard Titovka shelter. Only the two returns, bench
                # and rear panels obstruct walking under this roof.
                if g.contains(Point(*meadow_plot(930.45, -81.4))):
                    continue
                # The rectangular roof in the square is the stage, not a house.
                role = 'stage' if g.contains(Point(-736, 976)) else 'shed' if garage else 'auto'
                # In October 2013 this lot was still open behind lengths of
                # weathered sheet fencing between Lenina 83 and 85.
                if g.contains(Point(-960.8, 2104.4)):
                    continue
                # A small newsstand next to the dormitory has its own walls,
                # roof and collision. The satellite box included the apron.
                if g.contains(Point(-849.53, 2520.66)):
                    continue
                # Vacant lot behind the blue-and-white fence opposite 93A.
                # Both roofs in the satellite layer are from a later period.
                if g.contains(Point(-1054.7, 2881.61)) or g.contains(Point(-1041.29, 2869.23)):
                    continue
                # Two later roofs over the frontage at Shevchenko are
                # open flowerbeds and a walkway in the 2013 view.
                if g.contains(Point(-879.95, 2193.5)) or g.contains(Point(-898.71, 2196.73)):
                    continue
                matches = front_index.query(g, predicate='contains')
                if len(matches):
                    key, _, _, count, typ = fronts[matches[0]]
                    if key in dok_fronts:
                        revised = dok_outline(key)
                        assert revised.distance(g) < 2.6, key
                        g = revised
                    if key == -923:
                        # The later roof overhangs the entrance on the left.
                        # The 2013 view through the gate shows open ground
                        # and a car. Extend the wall flush to the white gable.
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 10
                        g = Polygon([p[0], p[1], p[2]+.216*(p[2]-p[1]), *p[7:]])
                    if key == -237:
                        # The satellite roof also covers an open bench and
                        # two blue posts. Keep the waiting space accessible.
                        a, b, c, d = (np.array(p) for p in list(g.exterior.coords)[:-1])
                        g = Polygon([a + .21 * (b-a), b, c, d + .21 * (c-d)])
                    if key == -255:
                        # The open end of the shelter, used for waiting,
                        # shares a roof with the shop at the rail crossing.
                        along = np.array([.5361, -.8442])
                        across = np.array([.8442, .5361])
                        start = np.array([-322.04, 1800.64])
                        g = g.intersection(Polygon([start + a*along + b*across
                            for a, b in ((-10, -10), (3.4, -10), (3.4, 10), (-10, 10))]))
                    if key == -269:
                        # Two buildings and the canopy in front of the metal
                        # gates form a single roof detection. Keep the brick
                        # gable on its own footprint, leave the gateway clear.
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 8
                        depth = p[0] - p[1]
                        g = Polygon([p[0], p[1], p[2], p[2] + depth])
                        # The low unpainted wing belongs to the white house
                        # on the opposite side of the driveway. Dimensions
                        # and extent around the back are approximations.
                        a = p[5] - .12 * depth
                        b = a + .421 * (p[2] - p[1])
                        wing = Polygon([a + .54 * depth, a, b, b + .54 * depth])
                        record_block(-280, '', '', 1, 'shed', wing)
                    if key in (-281, -283, -285):
                        # Separate the cottage roofs from the gate, lean-to
                        # and garage along the neighbouring wall. All three
                        # divisions are estimates. Keep the measured frontage.
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        if key == -281:
                            assert len(p) == 10
                            split_wall = p[7] + .674 * (p[6] - p[7])
                            far = p[0] + .427 * (p[1] - p[0])
                            g = Polygon([split_wall, p[7], p[8], p[9], p[0], far])
                            outbuilding = Polygon([p[4], p[5], p[6], split_wall, far, p[1], p[2], p[3]])
                        elif key == -283:
                            a, b, c, d = p
                            lo, hi = a + .697 * (d-a), b + .697 * (c-b)
                            g = Polygon([lo, a, b, hi])
                            outbuilding = Polygon([d, lo, hi, c])
                        else:
                            assert len(p) == 8
                            end = p[1] + .53 * (p[0] - p[1])
                            back = p[1] + .46 * (p[2] - p[1])
                            wall = p[6] + .164 * (p[7] - p[6])
                            g = Polygon([end, p[1], back, wall])
                            # The trellis approaching the gate is open. The
                            # garage itself begins several metres behind it.
                            outbuilding = Polygon([p[0]+.59*(p[7]-p[0]), end+.59*(wall-end), wall, p[7]])
                            record_block(-291, '', '', 1, 'shed', Polygon([wall, back, *p[2:7]]))
                        record_block(key-1, '', '', 1, 'shed', outbuilding)
                    if key == -306:
                        # Two storeys at the back, two separate roofs up
                        # front. The opening between them is an open yard.
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 16
                        g = Polygon([p[15], p[0], p[1], p[2], p[14]])
                        record_block(-343, '', '', 2, 'house', Polygon([p[9], p[8], p[7], p[14]]))
                        record_block(-344, '', '', 1, 'shed', Polygon([p[3]+(p[2]-p[14])*.15, p[4], p[5], p[6]+(p[2]-p[14])*.15]))
                    if key == -315:
                        # The pale house, the brown double doors and the
                        # small turquoise cottage at its far end share one
                        # outline in the satellite layer.
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 12
                        a = p[8] + .42*(p[9]-p[8])
                        b = p[8] + .66*(p[9]-p[8])
                        c = p[7] + (a-p[8])
                        d = p[7] + (b-p[8])
                        g = Polygon([p[8], a, c, p[7]])
                        record_block(-345, '', '', 1, 'shed', Polygon([a, b, d, c]))
                        record_block(-346, '', '', 1, 'house', Polygon([b, p[9], p[10], p[11], p[0], d]))
                    if key == -317:
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 6
                        # The garage sits beyond a short flat-roof extension
                        # of the three-window green house.
                        end = p[4]+.62*(p[3]-p[4])
                        back = p[5]+.9*(p[0]-p[5])
                        g = Polygon([p[4], end, back, p[5]])
                        record_block(-347, '', '', 1, 'shed', Polygon([p[1], p[2], p[3], p[3]+(p[1]-p[2])]))
                    if key == -318:
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 12
                        g = Polygon([p[0], p[1], p[5], p[11]])
                        record_block(-348, '', '', 1, 'shed', Polygon([p[2], p[3], p[4], p[5]]))
                        back = p[10] + .076*(p[9]-p[10])
                        record_block(-349, '', '', 1, 'shed', Polygon([p[5], *p[6:10], back]))
                    if key == -324:
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 14
                        g = Polygon([p[5], p[6], p[7], p[5]+p[7]-p[6]])
                        record_block(-350, '', '', 1, 'shed', Polygon([p[11], p[12], p[13], p[10]]))
                    if key == -325:
                        # The dark ornamental palisade and hedge are
                        # outside the stone house, at the edge of the garden.
                        p = [np.array(v) for v in list(g.exterior.coords)[:-1]]
                        assert len(p) == 10
                        g = Polygon([p[1], p[5], p[6], p[7]])
                        record_block(-351, '', '', 1, 'shed', Polygon([p[0], p[1], p[8], p[9]]))
                    west_plates = {-306: '52', -308: '54', -310: '60'}
                    # Google labels a run of panoramas "14". The wall by
                    # the red garage reads 26. The neighbouring addresses
                    # are estimates matched against the house sequence.
                    dok_plates = {-921: '30', -923: '28', -924: '26', -926: '24',
                                  -932: '19', -933: '22', **dok_numbers}
                    if key in dok_plates:
                        record_block(key, 'улица Докучаева', dok_plates[key], count, typ, g)
                    elif key in west_plates:
                        record_block(key, 'улица Фрунзе', west_plates[key], count, typ, g)
                    elif key in (-281, -283):
                        record_block(key, 'улица Мичурина', str(39 if key == -281 else 41), count, typ, g)
                    elif key == -245:
                        record_block(key, 'Железнодорожная улица', '18', count, typ, g)
                    else:
                        record_block(key, '', '', count, typ, g)
                else:
                    record_block(0, '', '', 1 if garage else levels, role, g)

# A white-only zebra in front of the car wash is missing from the newer
# centre line. Anchor its position to the inside of the short service loop.
wash_axis = LineString(points(by_way[201483134]))
wash_east = Point(points(by_way[201972150])[-1])
wash_at = wash_axis.interpolate(wash_axis.project(wash_east) + 4.93)
marks.append(['crossing', round(wash_at.x, 2), round(wash_at.y, 2), ''])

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


data = dict(names=names, limits=list(map(round, (west, north, east, south))), roads=roads,
            areas=plots, marks=marks, houses=blocks, passages=passage_walls,
            turns=turns, barriers=barriers, styles=styles, elevation=elevation())
out = ROOT / 'src' / 'city-data.js'
with out.open('w', encoding='utf8', newline='\n') as f:
    f.write('// Metric city. OSM contributors (ODbL), Microsoft (CDLA Permissive 2.0), Mapzen. See ASSETS.md.\n')
    f.write('const townSurvey = {\n')
    def encode(v):
        return json.dumps(v, ensure_ascii=False, separators=(',', ':'))
    for key, value in data.items():
        f.write('  ' + key + ': ')
        if key in ('roads', 'areas', 'marks', 'houses', 'turns', 'barriers'):
            f.write('[\n' + ',\n'.join('    ' + encode(r) for r in value) + '\n  ],\n')
        else:
            f.write(encode(value) + ',\n')
    f.write('};\n')
print(f'{town.area/1e6:.2f} km², {len(roads)} ways, {len(plots)} areas, '
      f'{known} mapped + {len(blocks)-known} supplemental buildings')
print(Counter(a[2] for a in roads), len({r[1] for r in roads if r[1] and r[2] < 4}))
print(sum(math.hypot(p[i+2]-p[i], p[i+3]-p[i+1]) for _, _, level, _, _, p in roads if level < 4
          for i in range(0, len(p)-2, 2)) / 1000, 'km including drives/tracks')
