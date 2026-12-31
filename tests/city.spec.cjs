const { test, expect } = require('@playwright/test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function loadWorld() { return loadModel().world; }

function loadModel() {
  const sources = ['city-data', 'city-world', 'city-streets', 'city-pine-trails', 'city-pine-fork', 'city-agrosnab', 'city-overpass', 'city-pine-bay', 'city-dokuchaeva', 'city-dokuchaeva-bend', 'city-dokuchaeva-bakery', 'city-dokuchaeva-buses', 'city-dokuchaeva-kiosk', 'city-dokuchaeva-memorial', 'city-shishkina', 'city-two-rivers', 'city-pine-south', 'city-pine-loop', 'city-pine-spur', 'city-pine-lane', 'city-pine-crossing', 'city-lukoshko', 'city-brickwork', 'city-titovka-gardens', 'city-split-gables', 'city-nezhury-arch', 'city-white-arches', 'city-arcade-shell', 'city-nezhury-link', 'city-vineyard', 'city-tyre-lane', 'city-stone-yard', 'city-west-crossing', 'city-iceberg', 'city-blue-gates', 'city-palisades', 'city-arches', 'city-prichal', 'city-nezhury', 'city-titovka-west', 'city-tikhvin', 'city-carport', 'city-meadow', 'city-titovka', 'city-grill', 'city-service', 'city-resort', 'city-bor', 'city-mochalina', 'city-frunze-mill', 'city-frunze-east', 'city-michurina-end', 'city-orchard', 'city-michurina', 'city-stadium', 'city-school', 'city-yards', 'city-parkovaya', 'city-crossing', 'city-rail-north', 'city-rail', 'city-coop', 'city-lenina-south', 'city-lenina-west', 'city-museum', 'city-circle', 'city-ring', 'city-bhz', 'city-junctions', 'city-market', 'city-frunze', 'city-dairy', 'city-nezhegol', 'city-dolphin', 'city-lesnaya', 'city-rabochiy', 'city-trade', 'city-church', 'city-square'].map(key =>
    readFileSync(join(__dirname, '../src/', key + '.js'), 'utf8'));
  return vm.compileFunction(sources.join('\n') +
    '\nconst detail=shebekinoStreetDetails();return {world:createStreetWorld(townSurvey,detail), grill:streetGrill,detail,riversWalks,pineAccess:{dokPoint,origin:overpassOrigin,wheel:pineBayWheel,grove:pineBayGrove,walk:pineBayWalking}};')();
}

test('Городская сеть сохраняет общие узлы и проезд вдоль Ленина', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Проверка данных не зависит от браузера');
  const world = loadWorld();
  const names = new Set();
  for (const list of world.points.values()) {
    if (list.some(s => s.name === 'улица Ленина')) {
      for (const s of list) if (s.name) names.add(s.name);
    }
  }
  expect([...names]).toEqual(expect.arrayContaining([
    'Московская улица', 'улица Свободы', 'улица Богдана Хмельницкого', 'улица Карла Маркса'
  ]));
  expect(world.byName.size).toBeGreaterThan(165);
  expect(world.survey.houses.length).toBeGreaterThan(16000);
  const clipped = [];
  for (const s of world.byName.get('улица Ленина')) {
    if (Math.hypot(s.x, s.z) > 320) continue;
    const a = Math.atan2(s.dx, s.dz);
    for (let i = 0; i < s.d; i++) {
      const x = s.x + s.dx*i, z = s.z + s.dz*i;
      if (world.hit(x,z,a,true) || world.hit(x,z,a+Math.PI,true)) {
        clipped.push([s.id, x, z]);
        break;
      }
    }
  }
  expect(clipped).toEqual([]);
});

test('До всех названных улиц есть дорога из центра, в том числе через загородный поворот', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общий граф обоих браузеров');
  const world = loadWorld();
  const origin = world.nearest(0,0,world.byName.get('улица Ленина')).s;
  const seen = new Set([origin]), connected = new Set();
  for (const s of seen) {
    connected.add(s.name);
    for (const tag of [[s.x,s.z], [s.X,s.Z]]) {
      for (const road of world.points.get(tag.join(','))) seen.add(road);
    }
  }
  expect([...world.byName.keys()].filter(name => !connected.has(name))).toEqual([]);
  expect(world.addresses.filter(h => !h.front || !world.inPolygon(h.label.x,h.label.z,h.p)).map(h => h.id)).toEqual([]);
  // One camera location, two frontages. The pool across the wide garden
  // is farther away than the residential tower on the opposite side.
  const x=-918.38,z=1754.86,s=world.nearest(x,z).s;
  expect(world.numberAt(x,z,-1.6685,s)).toBe('69');
  expect(world.numberAt(x,z,Math.PI-1.6685,s)).toBe('74');
  expect(world.addresses.filter(h => h.id===60236648).map(h => world.survey.names[h.key])).toEqual(['Московская улица']);
});

test('Каждый автомобильный участок можно проехать на «Урале» в обе стороны', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая физика обоих браузеров');
  const world = loadWorld(), failures = [];
  let distance = 0, portals = 0;
  // This drives each segment in isolation, not a routing or a steering test.
  // Compute a valid point each metre and move the actual hull between them.
  for (const s of world.segments) {
    if (s.level > 3) continue;
    if (s.flags & 4) portals++;
    distance += s.d;
    for (const dir of [-1,1]) {
      const current = world.lanePoint(s, dir>0 ? 0 : s.d, dir);
      if (!current) {failures.push([s.id, dir, 'start']); continue}
      current.ride = true;
      for (let k=1; k<=Math.ceil(s.d); k++) {
        const t = dir>0 ? Math.min(k,s.d) : Math.max(0,s.d-k);
        const next = world.lanePoint(s,t,dir);
        if (!next || !world.advance(current,next.x-current.x,next.z-current.z) ||
            Math.hypot(current.x-next.x,current.z-next.z)>.08) {
          failures.push([s.id,dir,Math.round(t)]);
          break;
        }
      }
    }
  }
  expect(portals).toBeGreaterThanOrEqual(2);
  expect(distance).toBeGreaterThan(283000);
  expect(failures).toEqual([]);
});

test('Коляска проходит повороты между смежными отрезками, включая дворы', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая физика обоих браузеров');
  const w = loadWorld(), blocked = [];
  let checked = 0;
  // Approach a shared node from 1.6 m away, then advance while turning.
  // Very acute folds require a wider arc and are outside this geometry test.
  for (const [node, links] of w.points) {
    if (links.length < 2) continue;
    const [x,z] = node.split(',').map(Number);
    const outward = s => s.x===x && s.z===z ? 1 : -1;
    for (const a of links) for (const b of links) {
      if (a===b) continue;
      const from = -outward(a), to = outward(b);
      if ((a.flags&2 && from<0) || (b.flags&2 && to<0)) continue;
      const u = w.lanePoint(a,from>0 ? Math.max(0,a.d-1.6) : Math.min(a.d,1.6),from);
      const v = w.lanePoint(b,to>0 ? Math.min(b.d,1.6) : Math.max(0,b.d-1.6),to);
      if (!u || !v) {blocked.push([node,a.id,b.id,'approach']); continue}
      const yaw = Math.atan2(Math.sin(v.a-u.a),Math.cos(v.a-u.a));
      if (Math.abs(yaw)>2.38) continue;
      checked++;
      const p = {...u,ride:true};
      if (!w.advance(p,v.x-u.x,v.z-u.z,yaw) || Math.hypot(p.x-v.x,p.z-v.z)>.1 ||
          Math.abs(p.a-u.a-yaw)>.08) blocked.push([node,a.id,b.id]);
    }
  }
  expect(checked).toBeGreaterThan(16000);
  expect(blocked).toEqual([]);
});

test('Парковки, аллея и лестница согласованы с дорогами и рельефом', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Все кварталы используют одну модель');
  const w = loadWorld(), props = w.placements, conflicts = [];
  for (const p of props) {
    if (p.kind==='car') continue;
    const road = w.nearest(p.x,p.z,undefined,s => s.level<=3 && s.deck==null);
    const touch=w.contact(p.x,p.z,.1);
    if ((touch && !(p.fenceWidth && touch.kind==='rail')) || (road && road.dist < road.s.width/2+.1)) conflicts.push([p.kind,p.x,p.z]);
  }
  expect(conflicts).toEqual([]);
  const cars=props.filter(p => p.kind==='car');
  expect(cars.length).toBeGreaterThanOrEqual(194);
  for(const car of cars){
    const {dx,dz,y,warp}=w.carPlane(car);
    expect(Number.isFinite(y+dx+dz)).toBe(true);
    expect(warp).toBeLessThan(.05);
  }
  expect(w.survey.houses.filter(([id])=>id<=-201&&id>=-213)).toHaveLength(13);
  expect(w.segments.some(s=>s.id===201776828 && s.level<=3)).toBe(true);
  const northStop=props.find(p=>p.kind==='newsStop');
  const zebras=w.survey.marks.filter(([kind,x,z])=>kind==='crossing' &&
    Math.hypot(northStop.x-x,northStop.z-z)<100);
  expect(zebras).toHaveLength(2);
  expect(Math.hypot(zebras[0][1]-zebras[1][1],zebras[0][2]-zebras[1][2])).toBeCloseTo(81.55,0);
  const [,cx,cz]=zebras.sort((a,b)=>a[2]-b[2])[1];
  // The crossing lands on the kerb between two separate, staggered junctions.
  for(const id of [457326475,201776832]){
    const approach=w.nearest(cx,cz,undefined,s=>s.id===id);
    expect(approach.dist).toBeGreaterThan(4.9);
    expect(approach.dist).toBeLessThan(5.8);
  }
  expect(props.filter(p => p.kind==='honour')).toHaveLength(24);
  for (const [x,z] of [[-325.51,341.49],[-188.69,463.84],[-606.46,647.03]]) {
    expect(w.hit(x,z,.8466,true)).toBeNull();
  }
  expect(w.areaName(-325.51,341.49)).toBe('Аллея Славы');
  expect(w.areaName(-188.69,463.84)).toBe('Вечный огонь');
  const stair = props.find(o => o.kind==='clinicTerrace');
  const height = d => w.travelHeight({x:stair.x-d*Math.sin(stair.a),z:stair.z-d*Math.cos(stair.a)});
  expect(height(5)-height(0)).toBeCloseTo(1.84,2);
  expect(height(10)-height(5)).toBeCloseTo(0,2);
  expect(height(14)-height(10)).toBeCloseTo(.92,2);
  // No. 50. Walk up the main stairs, then down along the side ramp.
  const a=Math.atan2(-16.9,-14.3),c=Math.cos(a),s=Math.sin(a);
  function at(u,v){
    const x=-655.65+c*u+s*v,z=727.35-s*u+c*v;
    expect(w.hit(x,z,a,false)).toBeNull();
    return w.travelHeight({x,z});
  }
  expect(at(0,1)-at(0,4.1)).toBeCloseTo(1.14,2);
  expect(at(0,1)-at(3.21,1)).toBeCloseTo(0,2);
  expect(at(3.21,1)-at(11.07,1)).toBeCloseTo(1.14,2);
  expect(w.areaName(-744.63,919.94)).toBe('Площадь Ленина');
  expect(w.areaName(-809,1307)).toBe('Храм «Всех скорбящих Радость»');
  expect(w.towns.get(160393854).number).toBe('60а');
  expect(w.hit(-842.63,1286.35,1.29,true)).toBeNull();
  // Rabochiy terminates at the through street. The gate is offset from
  // the carriageway and the two entrances to the market are independent.
  const lane=w.byName.get('Рабочий переулок');
  const end=lane[0], links=w.points.get([end.x,end.z].join(','));
  expect(links.filter(s=>s.id===60228845)).toHaveLength(2);
  expect(links.filter(s=>s.id===60228843)).toHaveLength(1);
  const exits=lane.flatMap(s=>w.points.get([s.x,s.z].join(',')).map(t=>t.id));
  expect(exits).toEqual(expect.arrayContaining([154319945,1547887423,1547887420]));
  // The actual gate is on the last waypoint before the Michurina walk.
  // Both adjacent spans are solid and the middle remains open on foot.
  const gate=w.segments.filter(s=>s.id===1548786228).at(-1);
  expect([gate.x,gate.z]).toEqual([-566.89,1453.82]);
  for(const d of [-5,5])
    expect(w.hit(gate.x+gate.dz*d,gate.z-gate.dx*d,1.4,true)?.kind).toBe('rail');
  expect(w.hit(gate.x,gate.z,1.4,false)).toBeNull();
  expect(w.areaName(-821.61,1382.61)).toBe('Дом торговли');
  expect(w.areaName(-722.38,1401.47)).toBe('«Олимп»');
  const west=props.find(o=>o.kind==='parishStairs');
  const upper=v=>w.travelHeight({x:west.x+Math.sin(west.a)*v,z:west.z+Math.cos(west.a)*v});
  expect(upper(4.2)-upper(0)).toBeCloseTo(1.26,2);
  expect(upper(7.1)).toBeCloseTo(upper(4.2),2);
  expect(upper(18.4)-upper(0)).toBeCloseTo(3.78,2);
  expect(upper(18.4)).toBeCloseTo(w.travelHeight({x:-767.65,z:1286}),2);
  // The direct access beside the restaurant terminates at the service
  // entrance. It is not a connection to the north side of the building.
  const service76=w.segments.filter(s=>s.id===-76);
  expect(service76.length).toBeGreaterThan(0);
  expect(w.points.get([service76[0].x,service76[0].z].join(',')).some(s=>s.name==='улица Ленина')).toBe(true);
  expect(w.points.get([service76.at(-1).X,service76.at(-1).Z].join(','))).toHaveLength(1);
  expect(w.segments.some(s=>s.id===457326477)).toBe(false);
  const track=w.segments.filter(s=>s.id===-81);
  expect(track.length).toBeGreaterThan(0);
  expect(w.points.get([track.at(-1).X,track.at(-1).Z].join(',')).some(s=>s.id===160393867)).toBe(true);
  expect(w.points.get([track[0].x,track[0].z].join(',')).some(s=>s.id===1548268756)).toBe(true);
  const dairyLinks=[992753202,160393867,60228853,60228869].map(id=>w.segments.find(s=>
    s.id===201483133&&w.points.get([s.x,s.z].join(',')).some(r=>r.id===id)));
  const offsets=dairyLinks.map(s=>s.atStart);
  expect(offsets[1]-offsets[0]).toBeCloseTo(81,0);
  expect(offsets[3]-offsets[2]).toBeGreaterThan(16);
  expect(offsets[3]-offsets[2]).toBeLessThan(20);
  expect(props.filter(p=>p.kind==='waterTower')).toHaveLength(1);
  expect(props.filter(p=>p.kind==='towerPipe')).toHaveLength(1);
  // From the dairy, the right turn to Chkalova is earlier than the left
  // one to Shevchenko. A second Chkalova arm branches off behind the shops.
  const reaches=id=>w.segments.filter(s=>s.id===id);
  const atNode=(s,end=false)=>w.points.get((end?[s.X,s.Z]:[s.x,s.z]).join(','));
  const chkalova=reaches(160468987)[0], shevchenko=reaches(1549030969)[0];
  expect(shevchenko.name).toBe('улица Шевченко');
  expect(Math.hypot(shevchenko.x-chkalova.x,shevchenko.z-chkalova.z)).toBeCloseTo(16.1,1);
  expect(atNode(chkalova).some(s=>s.id===201483133)).toBe(true);
  expect(atNode(shevchenko).some(s=>s.id===201483133)).toBe(true);
  expect(atNode(chkalova).some(s=>s.id===1549030969)).toBe(false);
  const fork=atNode(reaches(1549030970).at(-1),true);
  expect(fork.filter(s=>s.name==='улица Шевченко')).toHaveLength(2);
  const behind=reaches(1549030969).find(s=>fork.includes(s)&&atNode(s)===fork);
  expect(behind.atStart).toBeGreaterThan(48);
  expect(behind.atStart).toBeLessThan(56);
  expect(atNode(reaches(201972152).at(-1),true).some(s=>s.id===201394134)).toBe(true);
  expect(atNode(reaches(201972158)[0]).some(s=>s.id===201394134)).toBe(true);
  for(const id of [201972144,201972146]){
    const path=reaches(id);
    expect(path.length).toBeGreaterThan(1);
    expect(path.every(s=>s.level===4)).toBe(true);
    expect(atNode(path[0]).some(s=>s.id===201972152)).toBe(true);
    expect(atNode(path.at(-1),true).some(s=>s.id===201972159)).toBe(true);
  }
  const flight76=props.filter(s=>s.kind==='shopStairs'&&w.areaName(s.x,s.z)==='«Нежеголь»');
  expect(flight76).toHaveLength(2);
  const [turn2,turn1]=flight76.sort((a,b)=>b.profile[0][1]-a.profile[0][1]);
  const stairHeight=(o,d)=>w.travelHeight({x:o.x+d*Math.sin(o.a),z:o.z+d*Math.cos(o.a)});
  expect(Math.abs(Math.cos(turn2.a-turn1.a))).toBeLessThan(.001);
  expect(stairHeight(turn1,2.6)-stairHeight(turn1,-.01)).toBeCloseTo(1.09,2);
  expect(stairHeight(turn1,2.6)).toBeCloseTo(stairHeight(turn2,0),2);
  expect(stairHeight(turn2,2.36)-stairHeight(turn1,-.01)).toBeCloseTo(2.09,2);
  // In the October views the road markings and the entrance to No.84
  // face the sheltered end of the bakery. The western lay-by continues
  // across the entire zebra, so the two sides have unequal lengths.
  const bhz=reaches(1349805124);
  expect(bhz).toHaveLength(2);
  const mid=bhz[1];
  expect(atNode(mid).some(s=>s.id===201483133)).toBe(true);
  for(const [u,v,id] of [[bhz[0].x,bhz[0].z,270221517],[mid.X,mid.Z,270221545]]){
    expect(reaches(id).some(s=>s.x===u&&s.z===v||s.X===u&&s.Z===v)).toBe(true);
  }
  const lines=w.at(mid.x,mid.z).marks.find(o=>o.kind==='crossing'&&o.x===mid.x&&o.z===mid.z);
  expect(lines.left).toBeGreaterThan(8);
  expect(lines.left).toBeLessThan(9);
  expect(lines.right).toBeCloseTo(4.7);
  for(const s of bhz)for(let t=0;t<s.d;t+=.25){
    expect(w.contact(s.x+s.dx*t,s.z+s.dz*t,.38)).toBeFalsy();
  }
  expect(reaches(519137526).every(s=>s.flags&64)).toBe(true);
  expect(props.filter(o=>o.kind==='bhzStop')).toHaveLength(1);
  for (const [from,x,z,to] of w.survey.turns) {
    const ids = w.points.get([x,z].join(',')).map(s => s.id);
    expect(ids).toEqual(expect.arrayContaining([from,to]));
  }
});

test('Три развилки у музея сходятся за пределами клумбы, зебра доходит до обоих тротуаров', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Геометрия не зависит от браузера');
  const w=loadWorld(), a=w.museum, legs=w.segments.filter(s=>s.apron), defects=[];
  for(const s of legs){
    for(let d=1;d<s.d;d+=.5){
      for(const side of [-1,0,1]){
        const v=side*(s.width/2-.1);
        const x=s.x+s.dx*d+v*s.dz,z=s.z+s.dz*d-v*s.dx;
        if(!w.inPolygon(x,z,a.outline)||Math.hypot(x-a.island[0],z-a.island[1])<a.edge)defects.push([s.id,d,v]);
      }
    }
  }
  expect(defects).toEqual([]);
  const arcs=legs.filter(s=>s.flags&32);
  expect(arcs.length).toBeGreaterThan(15);
  for(const s of arcs)expect(arcs.filter(next=>next.x===s.X&&next.z===s.Z)).toHaveLength(1);
  const links=legs.filter(s=>s.flags&2&&!(s.flags&32));
  expect(new Set(links.map(s=>s.id)).size).toBe(6);
  const entries=[201483133,154319938,201483134];
  const crossing=w.survey.marks.filter(([k,x,z])=>k==='crossing'&&Math.hypot(x-a.island[0],z-a.island[1])<60)
    .map(([,x,z])=>w.at(x,z).marks.find(o=>o.x===x&&o.z===z&&o.kind==='crossing'));
  expect(crossing.map(o=>o.road.s.id).sort()).toEqual(entries.sort());
  for(const mark of crossing){
    const {left,right,posts}=mark;
    expect(left+right).toBeGreaterThanOrEqual(7.3);
    expect(posts).toHaveLength(2);
    for(const {x,z} of posts)expect(w.inPolygon(x,z,a.outline)).toBe(false);
  }
  expect(w.areaName(-917.93,2668.55)).toContain('музей');
  expect(w.addresses.filter(h=>h.number==='93'&&w.survey.names[h.key]==='улица Ленина').map(h=>h.id).sort())
    .toEqual([160393863,1349756718].sort());
  expect(w.placements.filter(o=>o.kind==='museumExhibit')).toHaveLength(4);
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(262);
});

test('От музея до Кооперативной сохраняются три выезда у мойки и диагональ двора № 105Б', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const main=road(201483134),loop=road(201972150),end=main.at(-1),yard=road(201394122)[0];
  const joins=(a,b)=>a.X===b.x&&a.Z===b.z;
  expect(main.every((s,i)=>s.width===7.3&&(!i||joins(main[i-1],s)))).toBe(true);
  expect(joins(main[0],road(201972133)[0])).toBe(true);
  expect(joins(main[2],loop[0])).toBe(true);
  expect(joins(loop.at(-1),main[2])).toBe(true);
  expect(joins(loop[1],road(201972134)[0])).toBe(true);
  expect(joins(main[4],yard)).toBe(true);
  expect(joins(end,road(223729668)[0])).toBe(true);
  expect(road(201972157).at(-1).X).toBe(end.X);
  expect(road(201972157).at(-1).Z).toBe(end.Z);
  const node=w.segments.filter(s=>s.level<=3&&(joins(s,road(223729668)[0])||joins(end,s)));
  expect(node).toHaveLength(3);
  const mark=w.at(loop.at(-1).X,loop.at(-1).Z).marks
    .find(o=>o.kind==='crossing'&&o.road.s===main[2]);
  expect(mark.left+mark.right).toBeCloseTo(7.3,1);
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(279);
  expect(w.placements.filter(o=>o.kind==='ticketBox')).toHaveLength(1);
});

test('Южный выезд с кольца ведёт к перекрёстку четырёх направлений у «Околицы»', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const lane=road(154319938),end=lane[0],coop=road(201972157),yard=road(201972160);
  const arms=s=>w.points.get([s.x,s.z].join(',')).filter(r=>r.level<=3).map(r=>r.id).sort();
  expect(arms(end)).toEqual([154319938,201972170,364460501,201972157].sort());
  expect(lane.every(s=>s.width===(s.apron?7.3:9.4))).toBe(true);
  expect(road(201972170).every(s=>s.width<end.width*.5)).toBe(true);
  expect(coop.every((s,i)=>!i||coop[i-1].X===s.x&&coop[i-1].Z===s.z)).toBe(true);
  expect(coop.map(s=>s.level).filter((k,i)=>!i||coop[i-1].level!==k)).toEqual([3,1,3]);
  expect(w.towns.has(929165420)).toBe(false);
  for(const id of [929165418,929165419])expect(road(id)).toHaveLength(0);
  expect(arms(yard[0])).toContain(154319938);
  expect(arms({x:yard.at(-1).X,z:yard.at(-1).Z})).toContain(154319938);
  expect(w.towns.get(201394130).number).toBe('10');
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(301);
});

test('От Новой до Железнодорожной на месте общежитие и два разных пешеходных перехода', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const coil=road(364460501),nova=road(201394133),rail=road(248990797).at(-1),dzer=road(248990141).at(-1);
  const head=s=>[s.x,s.z],tail=s=>[s.X,s.Z],node=p=>w.points.get(p.join(','));
  expect(road(364460501).every((s,i)=>s.width===5.84&&(!i||s.x===coil[i-1].X&&s.z===coil[i-1].Z))).toBe(true);
  expect(node(head(nova[0])).map(s=>s.id).sort()).toEqual([201394133,364460501,364460501]);
  expect(node(tail(nova.at(-1)))).toHaveLength(1);
  expect(Math.hypot(nova[0].x-dzer.X,nova[0].z-dzer.Z)).toBeCloseTo(94.87,0);
  expect(node(tail(dzer)).map(s=>s.id).sort()).toEqual([248990141,364460501,364460501]);
  expect(tail(rail)).toEqual(head(coil[0]));
  expect(node(tail(rail))).toHaveLength(2);
  const home=w.towns.get(201394094);
  expect([home.number,home.levels]).toEqual(['4',2]);
  expect(w.placements.some(p=>p.kind==='shopStairs'&&Math.hypot(home.x-p.x,home.z-p.z)<15)).toBe(true);
  expect(w.towns.has(938797739)).toBe(false);
  const crossings=[coil[6],dzer].map(s=>w.at(s.x,s.z).marks.find(o=>o.kind==='crossing'&&o.road.s.id===s.id));
  expect(crossings.map(o=>o.road.s.id)).toEqual([364460501,248990141]);
  expect(Math.hypot(crossings[0].x-crossings[1].x,crossings[0].z-crossings[1].z)).toBeCloseTo(9.56,0);
  expect(w.placements.filter(o=>o.kind==='heatMain'&&o.start)).toHaveLength(2);
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(310);
});

test('Поворот на Железнодорожную сохраняет ширину проезда и два отдельных входа во двор', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const links=road(938797752),street=road(248990797),join=street.at(-1);
  const connections=(x,z)=>w.points.get([x,z].join(',')).map(s=>s.id);
  for(const [x,z] of [[links[0].x,links[0].z],[links.at(-1).X,links.at(-1).Z]])
    expect(connections(x,z)).toContain(248990797);
  expect(w.bends.filter(o=>o.x===join.X&&o.z===join.Z)).toHaveLength(2);
  expect(w.bends.some(o=>o.arc.some(v=>w.contact(v.x,v.z,.11)))).toBe(false);
  for(const s of street.slice(-5))for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let i=1;i<=Math.ceil(4*s.d);i++){
      const d=Math.min(i*.25,s.d),v=w.lanePoint(s,dir>0?d:s.d-d,dir);
      if(!v||!w.advance(p,v.x-p.x,v.z-p.z,0)||Math.hypot(p.x-v.x,p.z-v.z)>.03)
        throw Error('Нет проезда на расстоянии '+d+' м от начала участка');
    }
  }
  expect(w.placements.filter(p=>p.kind==='car').length).toBeGreaterThanOrEqual(348);
  expect(w.placements.filter(p=>p.kind==='railSteps')).toHaveLength(2);
});

test('За домом № 18 остаётся проход, а через школьную арку можно проехать', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const links=road(326185106),[gate]=road(1549077488);
  expect(links.reduce((len,s)=>len+s.d,0)).toBeCloseTo(16.37,1);
  const connections=(x,z)=>w.points.get([x,z].join(',')).map(s=>s.id);
  expect(connections(links[0].x,links[0].z)).toContain(258499185);
  expect(connections(links.at(-1).X,links.at(-1).Z)).toContain(843682443);
  for(const s of links){
    expect(s.level).toBe(4);
    for(let d=0;d<s.d;d+=.17)
      if(w.contact(s.x+s.dx*d,s.z+s.dz*d,.24))throw Error('Закрыта дорожка за № 18');
    expect(w.hit(s.x+s.dx*s.d*.5,s.z+s.dz*s.d*.5,Math.atan2(s.dx,s.dz),true)).toBeTruthy();
  }
  expect(gate.flags&4).toBe(4);
  expect(gate.width).toBe(3.8);
  const ring=w.survey.passages[gate.id].holes[0];
  let twice=0;
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2)twice+=ring[j]*ring[i+1]-ring[i]*ring[j+1];
  expect(Math.abs(twice)/2).toBeCloseTo(507,0);
  expect(w.contact(-514,1393,.5)).toBeFalsy();
  expect(w.contact(-493,1399,.5)?.kind).toBe('house');
  for(const s of [gate])for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let i=1;i<=Math.ceil(10*s.d);i++){
      const d=Math.min(i*.1,s.d),v=w.lanePoint(s,dir>0?d:s.d-d,dir);
      if(!v||!w.advance(p,v.x-p.x,v.z-p.z,0)||Math.hypot(p.x-v.x,p.z-v.z)>.03)
        throw Error('Препятствие на проезде '+s.id+', '+d+' м');
    }
  }
  const levels=new Map(w.survey.houses.map(h=>[h[0],h[3]]));
  expect([6089999,6090003,20207158,20207160,13498889,-245].map(id=>levels.get(id))).toEqual([3,1,9,1,5,5]);
  const rail=road(1004345725).find(s=>s.z>2190&&s.z<2200);
  for(const dx of [-9,9])expect(w.surface(rail.x,rail.z)-w.surface(rail.x+dx,rail.z)).toBeGreaterThan(1.35);
  const vehicles=w.placements.filter(p=>p.kind==='car');
  expect(vehicles.find(o=>o.shape==='bus41').l).toBeCloseTo(7.04,1);
  expect(vehicles.find(o=>o.shape==='semi').l).toBeCloseTo(16.43,1);
});

test('Железнодорожная выводит к Пугачёва по косому переезду, дорожка со ступенями остаётся пешеходной', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.points.get([x,z].join(','))?.map(s=>s.id).sort()||[];
  const [west,east]=road(60228865),[lane]=road(147248697);
  expect(links(west.x,west.z)).toEqual([147248697,248990797,60228865]);
  expect(links(east.X,east.Z)).toEqual([44948985,44948985,60228865]);
  expect(links(-318.24,1822.42)).toEqual([150077291,44948985,44948985]);
  expect(links(lane.X,lane.Z)).toEqual([147248697,147248697]);
  expect(west.d+east.d).toBeCloseTo(77.924,2);
  expect(west.width).toBe(6.85);
  expect(lane.width).toBe(5.8);
  const crest=w.surface(east.x,east.z);
  expect(crest-w.surface(west.x,west.z)).toBeGreaterThan(1.14);
  expect(crest-w.surface(east.X,east.Z)).toBeGreaterThan(2.27);
  const boards=w.levelCrossings.filter(t=>t.road.id===60228865||t.road.id===876590394);
  expect(boards).toHaveLength(2);
  const walk=boards.find(t=>t.foot),drive=boards.find(t=>!t.foot);
  expect(walk.half).toBeCloseTo(1.1,1);
  expect(drive.half).toBeCloseTo(4.62,1);
  expect(Math.hypot(walk.x-drive.x,walk.z-drive.z)).toBeCloseTo(107.74,1);
  expect(links(walk.x,walk.z)).toHaveLength(0);
  expect(links(drive.x,drive.z)).toEqual([60228865,60228865]);
  for(const s of [...road(876590394),...road(1141197248)]){
    expect(s.level).toBe(4);
    let last=w.travelHeight({},s.x,s.z);
    for(let i=0;i<s.d;i+=.17){
      const x=s.x+s.dx*i,z=s.z+s.dz*i,y=w.travelHeight({},x,z);
      if(w.contact(x,z,.24)||Math.abs(y-last)>.142)throw Error('Разрыв подхода к путям на '+i+' м');
      last=y;
    }
  }
  for(const o of w.levelCrossings){
    expect(o.track.level).toBe(6);
    expect(o.foot).toBe(o.road.level>=4);
    expect(o.half).toBeGreaterThan(o.road.width/2);
    expect(w.at(o.x,o.z).paint).toContain(o);
  }
  const numbers=new Map(w.survey.houses.map(h=>[h[0],h[2]]));
  expect([numbers.get(201483090),numbers.get(201483091)]).toEqual(['11','12']);
});

test('Пешеходные дорожки оставляют проход мимо машин, домов и ограждений', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(), paths=w.segments.filter(s=>s.level===4 || s.level===5), ends=new Map();
  for(const s of paths)for(const key of [s.x+','+s.z,s.X+','+s.Z])ends.set(key,(ends.get(key)||0)+1);
  // A walkway can meet a facade at an entrance. Never exempt a through
  // junction, a turn, a free-standing barrier or a car at the end of a path.
  const entrance=(x,z)=>ends.get(x+','+z)===1 && w.contact(x,z,.31)?.kind==='house';
  let distance=0;
  for(const s of paths){
    distance+=s.d;
    const steps=Math.ceil(s.d/.22),from=entrance(s.x,s.z),to=entrance(s.X,s.Z);
    for(let i=0;i<=steps;i++){
      const d=s.d*i/steps,x=s.x+d*s.dx,z=s.z+d*s.dz,hit=w.contact(x,z,.28);
      if(!hit)continue;
      if(hit.kind==='house' && ((from && d<.65) || (to && s.d-d<.65)))continue;
      throw new Error('Путь '+s.id+' закрыт у '+x.toFixed(2)+', '+z.toFixed(2)+' ('+hit.kind+')');
    }
  }
  expect(distance).toBeGreaterThan(104000);
});

test('У «Ларисы» два поворота, дальше Парковая и заезд к станции не сливаются', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.points.get([x,z].join(','))?.map(s=>s.id).sort((a,b)=>a-b)||[];
  const street=road(147248697);
  const joint=id=>street.find(s=>links(s.x,s.z).includes(id));
  expect(joint(147248703).atStart-joint(201483120).atStart).toBeCloseTo(48.307,2);
  expect(joint(-82).atStart-joint(147248700).atStart).toBeCloseTo(16.757,2);
  expect(joint(201776848).atStart).toBeCloseTo(539.215,2);
  const last=street.at(-1),yard=road(-82),drive=road(-83);
  expect(links(last.X,last.Z)).toEqual([147248697]);
  expect(yard.reduce((sum,s)=>sum+s.d,0)).toBeCloseTo(40.034,2);
  expect(yard.every(s=>s.flags&64)).toBe(true);
  expect(links(yard.at(-1).X,yard.at(-1).Z)).toEqual([-82]);
  expect(links(drive[0].x,drive[0].z)).toEqual([-83,147248700,147248700]);
  expect(links(drive.at(-1).X,drive.at(-1).Z)).toEqual([-83]);
  for(const id of [-84,-85]){
    expect(road(id).every(s=>s.level===4||s.level===5)).toBe(true);
    for(const s of road(id))expect(links(s.x,s.z)).not.toContain(id);
  }
  expect(w.areaName(-266.52,1610.62)).toBe('«Лариса» у Железнодорожной');
  const ramp=w.placements.find(o=>o.kind==='rampSurface');
  const c=Math.cos(ramp.a),s=Math.sin(ramp.a);
  const at=(u,v)=>[ramp.x+u*c+v*s,ramp.z-u*s+v*c];
  const base=w.travelHeight({},...at(0,0));
  for(let i=0;i<126;i++){
    const [x,z]=at(Math.min(0,7.31-i*.1),Math.min(7.31,i*.1));
    const rise=w.travelHeight({},x,z)-base;
    if(w.contact(x,z,.28)||Math.abs(rise-.604*Math.min(1,i*.1/6.52))>.018)
      throw Error('Разрыв пандуса по пути к двери на '+i/10+' м');
  }
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(399);
});

function checkDokRoute(w,points,ride=true,limit=.069){
  for(const route of [points,points.slice().reverse()]){
    let p;
    for(let j=1;j<route.length;j++){
      const [x,z]=route[j-1],[X,Z]=route[j];
      const len=Math.hypot(X-x,Z-z),a=Math.atan2(X-x,Z-z),n=Math.ceil(len/.109);
      if(!p)p={x,z,a,ride,deck:false};
      for(let i=1;i<=n;i++){
        const tx=x+(X-x)*i/n,tz=z+(Z-z)*i/n,y=w.travelHeight(p);
        const turn=Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a));
        if(!w.advance(p,tx-p.x,tz-p.z,turn)||Math.hypot(p.x-tx,p.z-tz)>.001||p.deck)
          throw Error('Проезд перекрыт на '+[tx,tz]);
        if(Math.abs(w.travelHeight(p)-y)>len/n*limit)
          throw Error('Скачок высоты у '+[tx,tz]);
      }
    }
  }
}

test('Докучаева. Два въезда, петля за гаражами и проход у калитки', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия улиц');
  const {world:w,pineAccess:{dokPoint:pt}}=loadModel();
  const way=id=>w.segments.filter(k=>k.id===id);
  const coords=id=>{const r=way(id);return [...r.map(k=>[k.x,k.z]),[r.at(-1).X,r.at(-1).Z]]};
  const street=coords(223729668),dirt=coords(1004345752),link=coords(1004345753),lane=coords(1004345754);
  expect(street).toContainEqual(dirt[0]);
  expect(street).toContainEqual(lane[0]);
  expect(street).toContainEqual(lane.at(-1));
  expect(dirt.at(-1)).toEqual(link[0]);
  expect(lane).toContainEqual(link.at(-1));
  expect(way(1004345754).every(s=>s.openVerge&&s.width===3.92)).toBe(true);
  for(const [t,n] of [[0,'30'],[21,'28'],[46,'26'],[63,'24'],[115,'19']]){
    const [x,z]=pt(0,t),near=w.nearest(x,z,undefined,k=>k.id===223729668);
    expect(w.numberAt(x,z,2.376927-Math.PI/2,near.s)).toBe(n);
  }
  const spur=coords(1004345756);
  expect(street).toContainEqual(spur[0]);
  expect(lane).toContainEqual(spur.at(-1));
  expect(way(1004345756)[0].level).toBe(3);
  const stalls=w.placements.filter(o=>o.dokCar);
  expect(stalls.length).toBeGreaterThanOrEqual(5);
  for(const car of stalls){
    expect(w.contact(car.x,car.z,.204)?.kind).toBe('car');
    const k=w.nearest(car.x,car.z,undefined,r=>r.id===223729668);
    expect(k.dist-k.s.width/2).toBeGreaterThan(car.w*.5);
  }
  const bins=w.placements.filter(o=>o.kind==='spanDokBin');
  expect(bins).toHaveLength(4);
  expect(w.placements.filter(o=>o.kind==='spanDokCellar')).toHaveLength(2);
  for(const k of [...bins,w.placements.find(o=>o.kind==='spanDokPlankShed')])
    expect(w.contact(k.x,k.z,.128)?.kind).toBe('rail');
  const lamps=w.placements.filter(o=>o.kind==='spanBayLamp');
  expect(lamps.length).toBeGreaterThanOrEqual(10);
  expect(lamps.filter(o=>!o.next)).toHaveLength(1);
  for(const p of lamps.filter(o=>o.next)){
    const [x,z]=p.next;
    expect(lamps.some(q=>Math.hypot(q.x-x,q.z-z)<.003)).toBe(true);
    expect(Math.hypot(p.x-x,p.z-z)).toBeLessThan(45);
  }
  const run=(points,ride)=>checkDokRoute(w,points,ride);
  run([...dirt,...link.slice(1),...lane.slice(0,lane.findIndex(u=>u[0]===link.at(-1)[0])).reverse()]);
  const n=lane.findIndex(([x,z])=>x===spur.at(-1)[0]&&z===spur.at(-1)[1]);
  run([...lane.slice(0,n+1),...spur.slice(0,-1).reverse()]);
  run([[-6,252.93],[-9.226,253.166],[-10.351,253.432],[-10.767,253.67]].map(p=>pt(...p)));
  run([[-2,19.5],[-5.8,19.5],[-6.07,18.644],[-6.07,15.836],[-8.37,15.906],[-10,15.867]].map(p=>pt(...p)),false);
  run([[0,29],[-3.765,30.544],[-6.8,30.976],[-12.483,30.974]].map(p=>pt(...p)));
  run([[0,50.419],[-5.141,52.623],[-7.654,53.102],[-14.471,53.11]].map(p=>pt(...p)));
  run([[-1,155.44],[-5.031,155.018],[-7.44,156.21],[-9.217,156.723],[-16.496,156.694],
    [-27.101,155.471],[-34.861,154.349]].map(p=>pt(...p)),false);
});

test('Докучаева. Номера у ворот, выезд мимо плит и подход к «Тортам»', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия улиц');
  const {world:w,pineAccess:{dokPoint:pt}}=loadModel();
  const coords=id=>{
    const a=w.segments.filter(k=>k.id===id);
    return [...a.map(k=>[k.x,k.z]),[a.at(-1).X,a.at(-1).Z]];
  };
  const main=coords(223729668),lane=coords(1004345754),spur=coords(1004345755);
  const same=p=>q=>q[0]===p[0]&&q[1]===p[1];
  const corner=main.findIndex(same(lane.at(-1)));
  const branch=lane.findIndex(same(spur[0]));
  expect(corner).toBeGreaterThanOrEqual(3);
  expect(branch).toBeGreaterThan(0);
  expect(w.segments.filter(s=>s.id===1004345755).every(s=>s.level===3)).toBe(true);
  for(const [b,t,n]of [[-9.51,283,'12'],[-13.43,318,'10'],[-14.45,327,'8'],
    [-17.91,358,'6'],[-27.7,451,'4'],[-31.15,491,'2']]){
    const [x,z]=pt(b,t),near=w.nearest(x,z,undefined,k=>k.id===223729668);
    expect(w.numberAt(x,z,2.26-Math.PI/2,near.s)).toBe(n);
  }
  for(const name of ['Stack','Cabinet','LeanTo','Loose','Stairs','Porch','Bins','Cellar']){
    const objects=w.placements.filter(o=>o.kind==='spanDokEdge'+name);
    expect(objects.length).toBeGreaterThan(0);
    for(const o of objects)expect(w.contact(o.x,o.z,.132)?.kind).toBe('rail');
  }
  for(const point of [[-121,413],[-52.13,472.92],[-52.012,485.735]])
    expect(w.contact(...pt(...point),.185)?.kind).toBe('house');
  checkDokRoute(w,main.slice(corner-3,corner+3));
  checkDokRoute(w,[...lane.slice(branch-1),...main.slice(corner-2,corner).reverse()]);
  checkDokRoute(w,spur);
  const run=(points,ride=true)=>checkDokRoute(w,points.map(p=>pt(...p)),ride);
  run([[-28,450],[-34.98,451.34],[-36.235,453.135],[-36.23,464.612],
    [-38.042,468.413],[-42.26,468.067]]);
  run([[-30.868,491.25],[-37.071,492.13],[-39.936,493.14],[-40.209,496.575],[-42.201,496.873]],false);
  run([[-40.01,449.238],[-39.918,446.994],[-41.753,443.712],[-45.267,443.273],
    [-49.735,443.049],[-53.634,441.147],[-55.993,432.151]]);
  run([[-37,489],[-39.05,485.93],[-39.007,482.68],[-37.656,475.01],[-37.187,471.92],
    [-38.094,469.614],[-40.806,467.893],[-44.906,467.511]]);
});

test('Докучаева. Поворот к Тенистой, стоянка с ПАЗами и грунтовая тропа', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия улиц');
  const {world:w,pineAccess:{dokPoint:pt}}=loadModel();
  const cars=w.placements.filter(o=>o.dokBus||o.dokEstate||o.dokYard);
  expect(cars.filter(o=>o.dokBus).map(o=>o.dokBus)).toEqual([1,2,3,4,5,6]);
  expect(cars.filter(o=>o.dokEstate)).toHaveLength(1);
  for(const o of cars){
    expect(w.carPlane(o).warp).toBeLessThan(.008);
    expect(w.contact(o.x,o.z,.163)?.kind).toBe('car');
  }
  for(const name of ['Skip','Shelter','Peg','Sign','Drop']){
    const objects=w.placements.filter(o=>o.kind==='spanDokStop'+name);
    expect(objects.length).toBeGreaterThan(0);
    for(const o of objects)expect(w.contact(o.x,o.z,.132)?.kind).toBe('rail');
  }
  for(const point of [[-63.31,523.38],[-53.28,514.706],[-53.441,610.698]])
    expect(w.contact(...pt(...point),.175)?.kind).toBe('house');
  const main=w.segments.filter(k=>k.id===223729668);
  for(const id of [201972147,1004345764]){
    const s=w.segments.find(k=>k.id===id);
    expect(main.some(p=>p.x===s.x&&p.z===s.z)).toBe(true);
  }
  const run=(points,ride=true)=>checkDokRoute(w,points.map(p=>pt(...p)),ride);
  run([[-31.12,484.23],[-31.465,530.117],[-30.51,559.14],[-30.32,563.68],[-29.28,652.04]]);
  run([[-31.12,484.23],[-31.465,530.117],[2.066,538.799],[89.87,557.03]]);
  run([[-31.465,530.117],[-30.51,559.14],[-67.18,565.8],[-100.15,559.52]]);
  run([[-31,558],[-27.43,564],[-26.178,568.53],[-21,574.109],[-19.45,583],[-16.9,590.2],[-16.781,596.29],[-18.47,602.51],[-24.957,606.26],[-29.82,610.1]]);
  run([[-30.87,568.53],[-26.671,577.178],[-25.74,583.89],[-25.22,589.62],[-22.63,594.41],[-20.01,600.01]]);
  run([[-30.87,568.53],[-33.83,574],[-33.746,592.71],[-33.579,603.64],[-29.384,612.41]]);
  run([[-35.24,510.43],[-38.29,512.99],[-40.998,515.74],[-40.838,518.62]],false);
  run([[-36.38,549],[-41.132,559.82],[-44.018,571.07],[-47.984,584.18],[-50.63,588.27]],false);
  // Crossings align exactly with nodes on the main road, the path in
  // the trees and the rear lane. Walk the entire length in both directions.
  const path=id=>{
    const route=w.segments.filter(k=>k.id===id);
    expect(route.length).toBeGreaterThan(0);
    return [[route[0].x,route[0].z],...route.map(s=>[s.X,s.Z])];
  };
  for(const s of w.segments.filter(k=>[270221582,270221550,810112729,-168].includes(k.id))){
    for(let i=0;i<s.d;i+=.17){
      const o=w.contact(s.x+s.dx*i,s.z+s.dz*i,s.width/2+.033);
      if(o)throw Error('Край прохода занят у '+s.id+', '+o.kind);
    }
  }
  const [approach,link,walk,court]=[270221582,270221550,810112729,-168].map(path);
  const road=path(223729668),lane=path(270221547);
  expect(approach[0]).toEqual(link.at(-1));
  expect(road).toContainEqual(approach[0]);
  expect(road).toContainEqual(court[3]);
  expect(lane).toContainEqual(approach.at(-2));
  expect(lane).toContainEqual(court[0]);
  expect(walk[0]).toEqual(path(201972147)[1]);
  expect(walk).toContainEqual(court.at(-1));
  expect(walk).toContainEqual(link[0]);
  for(const trail of [approach,link,walk,court])checkDokRoute(w,trail,false,.091);
});

test('Докучаева. Два навеса «Светланы», проходная, тропа в бор и плиты памятника', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия улиц');
  const {world:w,pineAccess:{dokPoint:pt}}=loadModel();
  const cars=w.placements.filter(o=>o.creditVan||o.dokSilver||o.dokBus===6||o.dokParked);
  expect(cars).toHaveLength(5);
  for(const o of cars){
    expect(w.carPlane(o).warp).toBeLessThan(.008);
    expect(w.contact(o.x,o.z,.163)?.kind).toBe('car');
  }
  for(const name of ['Stake','Drop','Board','Bed','Zebra','Wall','Lines','Forge','Screen']){
    const objects=w.placements.filter(o=>o.kind==='spanDokKiosk'+name);
    expect(objects.length).toBeGreaterThan(0);
    for(const o of objects)expect(w.contact(o.x,o.z,.127)?.kind).toBe('rail');
  }
  // Opposite faces and porches have their own collision edges. The
  // two open canopies and the vehicle gate remain clear in the centre.
  for(const p of [[-43.116,619.95],[16.18,636.77],[-96.917,625.617],[-57.312,661.11],
      [-80.494,653.388],[-42.133,697.52]])
    expect(w.contact(...pt(...p),.184)?.kind).toBe('house');
  for(const p of [[-39.415,620.019],[-37.51,621.857],[-37.538,618.51],[-93.923,634.052],[-95.183,642.11]])
    expect(w.contact(...pt(...p),.168)?.kind).toBe('rail');
  const relief=w.placements.filter(o=>o.kind==='spanDokKioskRelief');
  expect(relief).toHaveLength(1);
  const approach=w.segments.filter(k=>k.id===270221582).at(-1);
  expect(Math.hypot(approach.X-relief[0].x,approach.Z-relief[0].z)).toBeCloseTo(7.7,1);
  // From the wall to the star the paving is level, including both
  // passages round the flowers. No invisible low kerb in the middle.
  for(const p of [[-87.482,585.63],[-86.34,583.55],[-82.213,587.234],[-84.576,586.929]]){
    const [x,z]=pt(...p);
    expect(w.surface(x,z)).toBeCloseTo(w.surface(relief[0].x,relief[0].z),3);
    expect(w.contact(x,z,.157)?.kind).toBe('rail');
  }
  const main=w.segments.filter(k=>k.id===223729668);
  const turn=w.segments.find(k=>k.id===270221543);
  expect(main.some(p=>p.x===turn.x&&p.z===turn.z)).toBe(true);
  const run=(points,ride=true,limit=.069)=>checkDokRoute(w,points.map(p=>pt(...p)),ride,limit);
  run([[-29.8,605.17],[-29.28,652.04],[-27.49,736.05]]);
  run([[-29.28,652.04],[-81.47,639.69],[-92.17,638.28],[-99.811,636.425],[-106.041,633.593]],true,.077);
  run([[-31.197,649.373],[-69.31,640.273],[-81.47,639.69],[-79.07,628.89],[-72.18,588.11]]);
  run([[-29.28,652.04],[-81.47,639.69],[-79.07,628.89],[-72.18,588.11]]);
  // First door, hatch, second door, pavement and the narrow path behind the kiosk.
  run([[-29.81,605.17],[-36.442,607.377],[-36.893,613.394],[-36.86,617.441],[-38.08,617.624],[-39.385,617.922]],false,.098);
  run([[-37.199,611.04],[-36.704,619.943],[-38.351,619.978]],false,.098);
  run([[-36.714,631.68],[-36.898,623.217],[-38.966,623.031],[-39.479,622.618]],false,.098);
  run([[-36.825,607.091],[-36.827,617.895],[-36.716,626.561],[-37.115,634.079],[-40.367,637.619]],false,.098);
  run([[-41.749,613.617],[-46.493,614.271],[-47.009,625.947],[-40.491,626.214],[-36.599,625.337]],false,.11);
  // Crossing, woodland paths and the rutted shoulder along the warehouse.
  run([[-34.146,648.04],[-29.29,649.35],[-24.39,650.31],[-13.66,663.52],[-13.55,688.78],[-12.98,710.94]],false,.098);
  run([[-14.56,635.403],[-6.43,637.141],[3.73,639.951],[4.491,642.411]],false,.098);
  run([[-33.911,659.3],[-33.716,664.001],[-33.339,678.003],[-32.823,704.621],[-32.271,724.11]]);
  run([[-29.28,652.04],[-25.12,649.66],[-21.876,652.579],[-18.441,657.115],[-13.647,663.52]],false,.098);
  // Around the plinth, across the centre aisle, and round the flower bed.
  run([[-79.56,587.18],[-80.574,586.232],[-82.351,584.74],[-85.106,583.775]],false,.01);
  run([[-79.56,587.18],[-80.897,587.783],[-81.399,589.078],[-82.78,590.074],[-84.323,589.868],[-86.619,588.896],[-86.323,587.546]],false,.01);
  run([[-81.029,585.825],[-82.714,585.626],[-82.951,585.942],[-83.939,588.492],[-84.306,589.799]],false,.01);
  run([[-79.56,587.18],[-80.946,584.556],[-84.654,583.052],[-84.963,584.557],[-86.044,587.321],[-86.879,588.876]],false,.01);
});

test('Ленина у бора. Два подхода, поворот на Докучаева и съезды у ивы', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия улиц');
  const {world:w,detail,pineAccess}=loadModel();
  const {wheel,grove,walk}=pineAccess;
  const [X,Z,A]=pineAccess.origin;
  const c=Math.cos(A),s=Math.sin(A);
  const point=([u,v])=>[X+c*u+s*v,Z-s*u+c*v];
  const road=id=>w.segments.filter(k=>k.id===id);
  const len=road(44948984),dok=road(223729668),trail=road(589846116);
  const end=k=>[k.at(-1).X,k.at(-1).Z];
  expect(end(len)).toEqual(end(dok));
  expect(w.areaName(...point([.62,222]))).toBe('Улица Ленина');
  expect(w.areaName(...point([1.62,246]))).toBe('Улица Докучаева');
  expect(w.areaName(...point([-10,151]))).toBe('Тропа через пути');
  expect(w.areaName(...point([28,205]))).toBe('Тропа в бору');
  expect(detail.buildings.get(-921)?.pineGable).toBe(true);
  expect(w.placements.filter(o=>o.kind==='spanBayGravel')).toHaveLength(6);
  expect(w.placements.filter(o=>o.kind==='spanBayLamp'&&o.pineBend)).toHaveLength(4);
  const car=w.placements.find(o=>o.pineBayCar);
  expect(w.contact(car.x,car.z,.22)?.kind).toBe('car');
  expect(w.nearest(car.x,car.z,undefined,r=>r.id===223729668).dist-car.w/2).toBeGreaterThan(4.14);
  expect(trail.at(-1).d+trail.at(-1).atStart).toBeCloseTo(227.28,1);
  expect(len.some(k=>k.x===trail.at(-1).X&&k.z===trail.at(-1).Z)).toBe(true);
  expect(road(589776874).some(k=>k.x===trail[0].x&&k.z===trail[0].z)).toBe(true);
  for(const heap of w.placements.filter(o=>o.kind==='spanBayGravel')){
    const edge=w.nearest(heap.x,heap.z,undefined,r=>r.id===589846116);
    expect(edge.dist-heap.step*.55-edge.s.width/2).toBeGreaterThan(.13);
  }
  for(const k of trail){
    const steps=Math.ceil(k.d/.21);
    let y=w.surface(k.x,k.z);
    for(let i=1;i<=steps;i++){
      const d=k.d*i/steps,x=k.x+k.dx*d,z=k.z+k.dz*d,h=w.surface(x,z);
      if(w.contact(x,z,.29)||Math.abs(h-y)>.078*k.d/steps)
        throw Error('Разрыв прогулочной тропы у отметки '+(k.atStart+d));
      y=h;
    }
  }
  // Test BOTH directions including the common node. The two road IDs
  // have opposite digitisation directions. Do not reset the bike at bends.
  const thru=[...len.filter(k=>k.atStart>380).map(k=>[k,1]),
    ...dok.filter(k=>k.atStart>905).reverse().map(k=>[k,-1])];
  for(const sign of [-1,1]){
    let p;
    for(const [k,dir] of sign===1?thru:thru.slice().reverse()){
      const n=Math.ceil(k.d/.19);
      for(let j=0;j<=n;j++){
        const d=dir*sign>0?j*k.d/n:k.d-j*k.d/n;
        const to=w.lanePoint(k,d,dir*sign);
        if(!p){p={...to,ride:true};continue}
        const dx=to.x-p.x,dz=to.z-p.z,turn=Math.atan2(Math.sin(to.a-p.a),Math.cos(to.a-p.a));
        const y=w.travelHeight(p);
        if(Math.hypot(dx,dz)>.193||Math.abs(turn)>.053||
            !w.advance(p,dx,dz,turn)||p.deck||Math.hypot(p.x-to.x,p.z-to.z)>.002||
            Math.abs(y-w.travelHeight(p))>.033*Math.hypot(dx,dz)+.0001)
          throw Error('Поворот у ивы '+k.id+' '+(k.atStart+d));
      }
    }
  }
  for(const [route,ride,maxGrade] of [[wheel,true,.079],[grove,true,.117],[walk,false,.076]]){
    for(const path of [route,route.slice().reverse()]){
      let p;
      for(let j=1;j<path.length;j++){
        const [x,z]=point(path[j-1]),[X,Z]=point(path[j]),dx=X-x,dz=Z-z;
        const length=Math.hypot(dx,dz),count=Math.ceil(length/.16),a=Math.atan2(dx,dz);
        if(!p)p={x,z,a,ride,deck:false};
        for(let i=1;i<=count;i++){
          const tx=x+dx*i/count,tz=z+dz*i/count,y=w.travelHeight(p);
          const turn=Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a));
          if(!w.advance(p,tx-p.x,tz-p.z,turn)||Math.hypot(p.x-tx,p.z-tz)>.001||
              p.deck||Math.abs(w.travelHeight(p)-y)>maxGrade*length/count)
            throw Error('Препятствие на съезде '+j+' '+i+' '+ride+' '+tx+' '+tz);
        }
      }
    }
  }
});

test('Путепровод у Ленина. Опоры, два уровня, островок и косой переезд', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия улиц');
  const w = loadWorld(), span = w.span;
  const point=(t,b=0)=>[span.x+t*span.dx+b*span.dz,span.z+t*span.dz-b*span.dx];
  const rail=s=>s.level===6;
  const lower=s=>s.level<4&&s.deck==null;
  expect(span.piers).toHaveLength(30);
  for(const {x,z,t,offset} of span.piers){
    const road=w.nearest(x,z,undefined,lower);
    expect(road.dist-road.s.width/2).toBeGreaterThan(1.02);
    expect(w.nearest(x,z,undefined,rail).dist).toBeGreaterThan(4.21);
    expect(span.profile(t)-w.surface(x,z)).toBeGreaterThan(6.4);
    expect(w.contact(x,z,.1)?.kind).toBe('pier');
    if(Math.abs(offset)<3)expect(w.contact(x,z,.1,true)).toBeNull();
  }
  for(const [b,t] of span.island){
    expect(w.contact(...point(t,b),.02)?.kind).toBe('pier');
  }
  const guard=w.placements.filter(o=>o.kind==='spanGuard'&&o.leninaGuard);
  expect(guard).toHaveLength(11);
  for(const {x,z} of guard){
    expect(w.contact(x,z,.1)?.kind).toBe('rail');
    if(Math.abs((x-span.x)*span.dz-(z-span.z)*span.dx)<3.56)
      expect(w.contact(x,z,.1,true)).toBeNull();
  }
  expect(w.areaName(...point(23.15))).toBe('Улица Ленина');
  expect(w.areaName(...point(79.68))).toBe('Съезд у Нежегольского шоссе');
  const c=w.levelCrossings.find(o=>o.road.id===325356744&&o.track.id===1123618393);
  expect(c.half).toBeCloseTo(12.285,2);
  expect(Math.abs(c.skew)).toBeGreaterThan(3);
  const signals=w.placements.filter(o=>o.kind==='spanSignal');
  expect(signals).toHaveLength(2);
  expect(Math.cos(signals[0].a-signals[1].a)).toBeLessThan(-.98);
  const ways=[44948984,325356744,44948989,44948990,136993560,136993562,258500485,258500486];
  for(const s of w.segments){
    if(s.id===849575409){
      let h=w.surface(s.x,s.z);
      for(let t=.1;t<=s.d;t+=.1){
        const x=s.x+t*s.dx,z=s.z+t*s.dz,y=w.surface(x,z);
        if(w.contact(x,z,.29)||Math.abs(y-h)>.004)throw Error('Разрыв тропы у путей '+t);
        h=y;
      }
    }
    if(!ways.includes(s.id)||s.id===325356744&&s.atStart+s.d<2740||
       s.id===44948984&&s.atStart<253)continue;
    for(const dir of [-1,1]){
      const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true,deck:false};
      const count=Math.ceil(s.d/.24);
      for(let i=1;i<=count;i++){
        const d=s.d*i/count,to=w.lanePoint(s,dir>0?d:s.d-d,dir),y=w.travelHeight(p);
        if(!w.advance(p,to.x-p.x,to.z-p.z,to.a-p.a)||p.deck||
           Math.hypot(p.x-to.x,p.z-to.z)>.002||Math.abs(w.travelHeight(p)-y)>.072*s.d/count)
          throw Error('Препятствие или скачок у опор '+s.id+' '+(s.atStart+d));
      }
    }
  }
});

test('Съезды 14К-3 не дают перескочить с Нежегольского шоссе на пролёт', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая физика обоих браузеров');
  const w = loadWorld(), span = w.span;
  const upper = w.segments.filter(s => s.deck != null).sort((a,b) => a.deck - b.deck);
  expect(upper).toHaveLength(4);
  for (const dir of [-1,1]) {
    const list = dir < 0 ? upper.slice().reverse() : upper;
    const p = {...w.lanePoint(list[0],dir<0 ? list[0].d : 0,dir), ride:true, deck:false};
    let largest = 0;
    for (const s of list) {
      for (let i=1; i<=Math.ceil(s.d); i++) {
        const d = Math.min(i,s.d), q = w.lanePoint(s,dir<0 ? s.d-d : d,dir);
        const y = w.travelHeight(p);
        if (!w.advance(p,q.x-p.x,q.z-p.z,q.a-p.a) || !p.deck) throw Error('Разрыв эстакады '+s.id);
        largest = Math.max(largest,Math.abs(w.travelHeight(p)-y));
      }
    }
    expect(largest).toBeLessThan(.11);
    w.advance(p,4*Math.sin(p.a),4*Math.cos(p.a));
    expect(p.deck).toBe(false);
  }
  for (const t of [23.15,72.51,79.68,84.19]) {
    const x = span.x+span.dx*t, z = span.z+span.dz*t;
    const road = w.nearest(x,z,undefined,s => s.level<4 && s.deck==null);
    expect(road.dist).toBeLessThan(.03);
    const s = road.s, p = {...w.lanePoint(s,road.t-7), ride:true};
    expect(w.advance(p,s.dx*7,s.dz*7)).toBe(true);
    expect(p.deck).toBe(false);
    expect(w.travelHeight({...p,deck:true})-w.travelHeight(p)).toBeGreaterThan(6);
    expect(w.advance(p,s.dx*7,s.dz*7)).toBe(true);
    expect(p.deck).toBe(false);
  }
  const p = {...w.lanePoint(span,37), ride:true};
  w.advance(p,10*span.dz,-10*span.dx);
  expect(p.deck).toBe(true);
  expect(Math.abs(w.deckAt(p.x,p.z).lat)).toBeLessThan(5.2);
});

test('Скругления у общих узлов, подъезд к рынку и рельеф под тремя колёсами', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Геометрия не зависит от браузера');
  const w = loadWorld(), pairs = w.corners.filter(o => o.arms.includes(201483133));
  expect(pairs.filter(o=>o.arms.includes(1549030969))).toHaveLength(2);
  expect(pairs.filter(o=>o.arms.includes(160468987))).toHaveLength(2);
  const colliding=[],disconnected=[];
  for(const s of w.segments)for(const cut of s.trim||[]){
    if(cut[0]<0 || cut[1]>s.d || cut[0]>cut[1])throw Error('Наложение кромок '+s.id);
  }
  for(const o of w.corners){
    const arms=w.points.get([o.x,o.z].join(',')).map(s=>s.id);
    if(!o.arms.every(id=>arms.includes(id)))disconnected.push(o.arms);
    for(const a of o.arc){
      if(w.contact(a.x,a.z,.11))colliding.push([a.x,a.z]);
      if(Math.abs(Math.hypot(a.x-o.u,a.z-o.v)-o.radius)>1e-5)throw Error('Разрыв кромки '+o.arms);
    }
  }
  expect(disconnected).toEqual([]);
  expect(colliding).toEqual([]);
  const service=w.segments.filter(s=>s.id===160468992 || s.id===1549030969 || s.id===1106837670);
  expect(service.length).toBeGreaterThan(7);
  for(const s of service)for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let i=1;i<=Math.ceil(2*s.d);i++){
      const t=Math.min(i*.5,s.d),q=w.lanePoint(s,dir>0?t:s.d-t,dir);
      if(!q||!w.advance(p,q.x-p.x,q.z-p.z,0)||Math.hypot(p.x-q.x,p.z-q.z)>.02)throw Error('Перекрыта парковка '+s.id);
    }
  }
  const bumps = w.survey.marks.filter(m=>m[0]==='hump');
  expect(bumps.length).toBeGreaterThan(5);
  for(const [,x,z,type] of bumps){
    const {s}=w.nearest(x,z),a=Math.atan2(s.dx,s.dz);
    const top=w.trafficRise(x,z);
    expect(top).toBeCloseTo(type==='table'?.09:.068,4);
    expect(w.trafficRise(x+s.dz*s.width*.5,z-s.dx*s.width*.5)).toBe(0);
    for(let i=-40;i<=40;i++){
      const p={x:x+s.dx*i*.1,z:z+s.dz*i*.1,a};
      const {y,pitch,roll}=w.bikePlane(p);
      const at=(d,l)=>{
        const X=p.x+s.dx*l-s.dz*d,Z=p.z+s.dz*l+s.dx*d;
        return w.surface(X,Z)+w.trafficRise(X,Z);
      };
      for(const [d,l] of [[0,.93],[0,-.81],[1.21,-.24]]){
        const e=y-Math.tan(pitch)*l-Math.tan(roll)*d/Math.cos(pitch)-at(d,l);
        if(!Number.isFinite(e)||Math.abs(e)>.01)throw Error('Отрыв колеса от дороги '+s.id);
      }
    }
  }
});

test('Номера домов, окна и вывески занимают непересекающиеся участки общей текстуры', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Раскладка не зависит от браузера');
  const source=['city-pine-trails','city-pine-fork','city-agrosnab','city-overpass','city-shishkina','city-two-rivers','city-pine-south','city-pine-loop','city-pine-spur','city-pine-lane','city-pine-crossing','city-lukoshko','city-stone-yard','city-prichal','city-nezhury','city-meadow','city-grill','city-dokuchaeva-bakery','city-dokuchaeva-kiosk','city-dokuchaeva-memorial','city-art'].map(n=>readFileSync(join(__dirname,'../src/'+n+'.js'),'utf8')).join('\n');
  // Glyph metrics and GPU state must not affect texture coordinates.
  const pen=new Proxy({},{get:()=>()=>pen});
  const canvas={getContext:()=>pen};
  const get=vm.compileFunction(source+'\nreturn createStreetPalette(T);',['document','T']);
  const {slots}=get({createElement:()=>canvas},{CanvasTexture:class{},MeshLambertMaterial:class{}});
  expect([canvas.width,canvas.height]).toEqual([2048,2048]);
  const regions=[];
  for(const [name,[u,v,U,V]] of slots){
    const l=u*2048-2,r=U*2048+2,b=v*2048-2,t=V*2048+2;
    if(!(l>=0&&l<r&&r<=2048&&b>=0&&b<t&&t<=2048))throw Error('Размер ячейки '+name);
    for(const a of regions)if(l<a.r&&a.l<r&&b<a.t&&a.b<t)throw Error('Наложение '+name+' и '+a.name);
    regions.push({name,l,r,b,t});
  }
  const width=name=>(slots.get(name)[2]-slots.get(name)[0])*2048;
  for(const key of ['prichal','prichalRibbon','lionGate','moPlate120','49','basket','brickAd','lukoDrink','lukoWall','pineFire0','pineFire1',
    'rivers0','rivers4','riversTurn','riversFire2','riversMesh','riversHours','agroStock2','agroFirm',
    'agroBelgorod','agroTank','agroMeter','agroRate','agroLeft','agroSpare','agroMetal','agroEast',
    'dokCakes','dokAddress','dokNumber','dokRamp','dokIvory',
    'dokSvetlana','dokInsurance','dokCredit','dokBoard','dokForge','dokFactory','dokNames',
    'spanHelp','spanTruth','↑ ШЕБЕКИНО','БЕЛГОРОД ↗','↖ ВОЛОКОНОВКА','↑ ст. НЕЖЕГОЛЬ'])expect(slots.has(key)).toBe(true);
  expect(width('03')).toBeLessThan(width('Лариса'));
  expect(width('Лариса')).toBeLessThan(width('С У П Е Р М А Р К Е Т'));
});

test('Открыть город из «Мест», найти улицу, сменить транспорт и вернуться', async ({page, isMobile}, testInfo) => {
  if(process.platform==='linux'&&testInfo.project.name==='chrome')test.slow(); // SwiftShader
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const click = async id => isMobile ? page.locator(id).tap() : page.locator(id).click();
  await page.goto('/index.html', {waitUntil:'domcontentloaded',timeout:90000});
  await expect(page.locator('html')).toHaveClass(/gameReady/, {timeout:60000});
  const start = () => page.evaluate(() => hero.position.toArray());
  const before = await start();
  await click('#open');
  await click('#enterStreets');
  await expect(page.locator('#streetHUD')).toBeVisible();
  await page.waitForFunction(() => streetMode.scene.ready);
  await expect(page.locator('#streetName')).toContainText('Ленина');
  const eye = await page.evaluate(() => {
    const {scene, world, player:p} = streetMode;
    return scene.camera.position.y - world.ground(p.x,p.z);
  });
  expect(eye).toBeCloseTo(1.75,2);
  await testInfo.attach('Ленина, 9', {body:await page.screenshot(), contentType:'image/png'});
  await click('#streetCompass');
  await page.locator('#streetQuery').fill('аллея славы');
  await click('#streetResults button:first-child');
  await expect(page.locator('#streetName')).toHaveText('Аллея Славы');
  await page.waitForFunction(() => streetMode.scene.ready);
  await testInfo.attach('Аллея Славы', {body:await page.screenshot(), contentType:'image/png'});
  await click('#streetCompass');
  await page.locator('#streetQuery').fill('Ленина, 93');
  await expect(page.locator('#streetResults button').filter({hasText:'жилой дом'})).toHaveCount(1);
  await click('#streetResults button:has-text("музей")');
  await expect(page.locator('#streetName')).toContainText('музей');
  await page.waitForFunction(()=>streetMode.scene.ready);
  await page.evaluate(()=>streetMode.go(-906.98,2293.7,1.991));
  await page.waitForFunction(()=>streetMode.scene.ready);
  await expect(page.locator('#streetName')).toHaveText('Улица Ленина, 80');
  await testInfo.attach('Ленина у рынка', {body:await page.screenshot(), contentType:'image/png'});
  const invalid=await page.evaluate(()=>{
    let count=0;
    streetMode.scene.scene.traverse(o=>{
      if(o.name!=='Поверхность городского квартала')return;
      const {position,normal,uv}=o.geometry.attributes;
      if(position.count!==normal.count||position.count!==uv.count||!normal.array.every(Number.isFinite))count++;
    });
    return count;
  });
  expect(invalid).toBe(0);
  await page.evaluate(()=>streetMode.go(-2638.5,2444.91,.5171,false,-.022));
  await page.waitForFunction(()=>streetMode.scene.ready);
  const badShapes=await page.evaluate(()=>{
    let count=0;
    streetMode.scene.scene.traverse(o=>{
      const position=o.geometry?.attributes.position;
      if(position&&!position.array.every(Number.isFinite))count++;
    });
    return count;
  });
  expect(badShapes).toBe(0);
  await click('#streetCompass');
  await page.locator('#streetQuery').fill('Богдана Хмельницкого');
  await click('#streetResults button:first-child');
  await expect(page.locator('#streetAtlas')).toBeHidden();
  await expect(page.locator('#streetName')).toContainText('Хмельницкого');
  await click('#streetRide');
  await expect(page.locator('#streetRide')).toHaveAttribute('aria-pressed','true');
  await click('#streetCamera');
  await expect(page.locator('#streetCamera')).toHaveAttribute('aria-pressed','true');
  const origin = await page.evaluate(() => [streetMode.player.x,streetMode.player.z]);
  await page.keyboard.down('w');
  await page.waitForFunction(([x,z]) => Math.hypot(streetMode.player.x-x,streetMode.player.z-z)>1, origin);
  await page.keyboard.up('w');
  await click('#leaveStreets');
  await expect(page.locator('#streetHUD')).toBeHidden();
  expect(await start()).toEqual(before);
  expect(errors).toEqual([]);
});

test('Двор от Железнодорожной, ответвления к гаражам и развилка у школьного поля', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.points.get([x,z].join(','))?.map(s=>s.id).sort((a,b)=>a-b)||[];
  const street=road(201776848),school=road(1549283406),branch=road(-88)[0];
  expect(links(street.at(-1).X,street.at(-1).Z)).toContain(147248697);
  expect(links(branch.x,branch.z)).toEqual([-89,-88,201776848,201776848]);
  expect(school.reduce((sum,s)=>sum+s.d,0)).toBeCloseTo(89.495,2);
  expect(links(school[0].x,school[0].z)).toEqual([147248700,201483112,1549283405,1549283406]);
  expect(links(school[1].X,school[1].Z)).toEqual([843682441,1549283406,1549283406]);
  const end=school.at(-1);
  expect(links(end.X,end.Z)).toEqual([201776848,201776848,1549283406]);
  expect([road(-92)[0].x,road(-92)[0].z]).toEqual([end.X,end.Z]);
  expect(road(-92).every(s=>s.level===5)).toBe(true);
  for(const id of [-86,-88,-89]){
    const drive=road(id),last=drive.at(-1);
    expect(links(last.X,last.Z)).toEqual([id]);
    expect(drive.every(s=>s.level===2)).toBe(true);
  }
  expect(road(-86).every(s=>s.flags&64)).toBe(true);
  expect(links(road(-86)[0].x,road(-86)[0].z)).toEqual([-86,201776848,201776848]);
  expect(w.towns.get(201776756).number).toBe('11');
  for(const shape of ['trailer','yardTruck']){
    const vehicle=w.placements.find(o=>o.shape===shape);
    expect(w.contact(vehicle.x,vehicle.z,.27)?.kind).toBe('car');
  }
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(430);
});

test('Парковая огибает каток, к Мичурина есть две калитки и нет сквозного пути через сад', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const a=s=>[s.x,s.z],b=s=>[s.X,s.Z],node=p=>w.points.get(p.join(',')).map(s=>s.id);
  const bend=road(1549283405),lane=road(201483112),t=b(bend.at(-1)),nursery=road(1549283401);
  expect(a(bend[0])).toEqual(b(lane.at(-1)));
  expect(node(a(lane[0]))).toEqual(expect.arrayContaining([147248703,201483112]));
  expect(node(t)).toEqual(expect.arrayContaining([60228845,1549283405]));
  expect(Math.hypot(nursery.at(-1).X-t[0],nursery.at(-1).Z-t[1])).toBeCloseTo(3.932,1);
  expect(node(a(nursery[0]))).toEqual([1549283401]);
  expect(node(b(road(-103).at(-1)))).toEqual([-103]);
  expect([...nursery,...road(-103)].every(s=>s.flags&64)).toBe(true);
  for(const s of [...bend,...lane,...road(147248703)])for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let i=1;i<=Math.ceil(4*s.d);i++){
      const d=Math.min(i*.25,s.d),v=w.lanePoint(s,dir>0?d:s.d-d,dir);
      if(!v||!w.advance(p,v.x-p.x,v.z-p.z,0)||Math.hypot(p.x-v.x,p.z-v.z)>.03)
        throw Error('Нет проезда на дороге '+s.id+' в '+d+' м от начала участка');
    }
  }
  const sidewalk=road(1547887448).map(a),walk=road(-100);
  expect(node(a(road(-97)[0]))).toEqual([1549283406,1549283406]);
  expect(b(road(-98).at(-1))).toEqual(b(road(-94).at(-1)));
  expect(a(road(1548786229)[0])).not.toEqual(a(road(-104)[0]));
  for(const id of [1548786229,-104]){
    const way=road(id);
    expect(sidewalk).toContainEqual(a(way[0]));
    expect(b(way.at(-1))).toEqual(a(walk[0]));
    expect(way.every(s=>s.level===4)).toBe(true);
    for(const s of way)for(let t=0;t<s.d;t+=.1)
      if(w.contact(s.x+s.dx*t,s.z+s.dz*t,.38))throw Error('Закрыта калитка на пути '+id);
  }
  expect(w.contact(-561.256,1388.919,.24)?.kind).toBe('rail');
  expect(w.placements.filter(o=>o.kind==='iceGoal')).toHaveLength(2);
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(432);
});

test('У «Юности» ворота отделены от калитки, проезд под навесы не выводит на поле', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const a=s=>[s.x,s.z],b=s=>[s.X,s.Z],node=p=>w.points.get(p.join(',')).map(s=>s.id);
  const entrance=road(1004345794),inside=road(-105),lane=road(201972137);
  expect(node(a(lane[0]))).toContain(60228845);
  expect(b(lane.at(-1))).toEqual(a(road(938767957)[0]));
  expect(node(b(entrance.at(-1)))).toContain(60228845);
  expect(node(a(entrance[0]))).toEqual([1004345794]);
  expect(node(b(inside.at(-1)))).toEqual([-105]);
  const gap=Math.hypot(entrance[0].x-inside.at(-1).X,entrance[0].z-inside.at(-1).Z);
  expect(gap).toBeGreaterThan((entrance[0].width+inside.at(-1).width)/2+.2);
  expect(gap).toBeLessThan(4.7);
  const gate=w.placements.find(o=>o.kind==='stadiumGate');
  expect(w.contact(gate.x,gate.z,.18)?.kind).toBe('rail');
  expect(road(1549030975).map(a)).toContainEqual(a(entrance[0]));
  expect(road(1548047979).map(a)).toContainEqual(b(road(-106)[0]));
  const path=road(1548047979).find(s=>s.d>11&&Math.hypot(gate.x-s.X,gate.z-s.Z)<4.2);
  expect(path.level).toBe(4);
  for(let i=0;i<path.d;i+=.09)
    if(w.contact(path.x+path.dx*i,path.z+path.dz*i,.41))throw Error('Калитка перекрыта');
  const stands=w.placements.filter(o=>o.kind==='yunostStand');
  expect(stands).toHaveLength(11);
  expect(stands.reduce((s,o)=>s+o.n*7+Number(o.extra),0)).toBe(1500);
  expect(stands.map(o=>o.red?'r':'y').join('')).toBe('ryryryyrryy');
  const goals=w.placements.filter(o=>o.kind==='matchGoal');
  expect(goals).toHaveLength(2);
  expect(Math.hypot(goals[0].x-goals[1].x,goals[0].z-goals[1].z)).toBeCloseTo(98.82,2);
  for(const s of stands){
    const p={x:s.x,z:s.z};
    expect(w.travelHeight(p)-w.ground(p.x,p.z)).toBeGreaterThan(1.3);
    expect(w.ground(p.x,p.z)).toBeCloseTo(w.ground(goals[0].x,goals[0].z),3);
  }
  expect(w.placements.filter(o=>o.kind==='car').length).toBeGreaterThanOrEqual(441);
});

test('Петля двора на Мичурина, 7 и узкая тропа от пятиэтажки к частным домам', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const a=s=>[s.x,s.z],b=s=>[s.X,s.Z],node=p=>w.points.get(p.join(',')).map(s=>s.id);
  const drive=road(201972128),east=road(201972140),south=road(201972156),back=road(1135453433);
  const passage=road(823576265),lane=road(823576264);
  expect(node(a(drive[0]))).toContain(154319945);
  expect(b(drive.at(-1))).toEqual(a(passage[0]));
  expect(a(back[0])).toEqual(a(passage[0]));
  expect(node(b(passage.at(-1)))).toContain(60228843);
  expect(b(back.at(-1))).toEqual(a(east[0]));
  expect(b(east.at(-1))).toEqual(b(lane.at(-1)));
  expect(b(east.at(-1))).toEqual(a(south[0]));
  expect(node(a(lane[0]))).toContain(201776849);
  expect(drive.map(a)).toContainEqual(b(south.at(-1)));
  expect(south.reduce((sum,s)=>sum+s.d,0)).toBeCloseTo(42.07,1);
  expect(road(1135453431).every(s=>s.level===4)).toBe(true);
  for(const s of [...drive,...back,...passage,...east,...south,...lane]){
    expect(s.level).toBe(2);
    for(const dir of [1,-1]){
      const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
      for(let j=1;j<=Math.ceil(4*s.d);j++){
        const d=Math.min(s.d,j/4),goal=w.lanePoint(s,dir>0?d:s.d-d,dir);
        if(!w.advance(p,goal.x-p.x,goal.z-p.z,0)||Math.hypot(p.x-goal.x,p.z-goal.z)>.035)
          throw Error('Мотоцикл застрял у дома № 7, участок '+s.id);
      }
    }
  }
  const verge=road(-110);
  expect(road(1549300479).map(a)).toContainEqual(a(verge[0]));
  expect(node(b(verge.at(-1)))).toContain(201776849);
  expect(verge.every(s=>s.level===5&&s.width<1)).toBe(true);
  for(const s of verge)for(let t=0;t<s.d;t+=.1)
    if(w.contact(s.x+s.dx*t,s.z+s.dz*t,.31))throw Error('Закрыта тропа вдоль Мичурина');
  const gates=w.placements.filter(o=>o.kind==='michurinaFence'&&o.mode==='gate');
  const cottages=gates.filter(o=>o.z>1580&&o.z<1740&&o.x> -635&&o.x< -590);
  expect(cottages.filter(o=>!o.plate)).toHaveLength(8);
  for(const gate of gates)expect(w.contact(gate.x,gate.z,.16)?.kind).toBe('rail');
  expect(w.survey.houses.filter(([id])=>id<=-268&&id>=-279)).toHaveLength(12);
});
test('Поворот на Володарского, знаки у садика и отдельные входы с Мичурина', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const named=w.byName.get('улица Володарского'),inner=road(823576264)[0];
  const distance=list=>list.reduce((d,s)=>d+s.d,0);
  expect(named.map(s=>s.id)).toEqual([201776849,201776849,823576264]);
  expect(distance(named.slice(0,2))).toBeCloseTo(85.53,1);
  expect(inner.d).toBeCloseTo(172.07,1);
  expect(a(named[0])).toEqual(a(inner));
  expect(road(201776849).find(s=>!s.name&&s.X===inner.x&&s.Z===inner.z)).toBeDefined();
  const along=road(60228845),k=along.findIndex(s=>s.x===named[1].X&&s.z===named[1].Z);
  expect(k).toBeGreaterThan(0);
  expect(along[k].d).toBeCloseTo(5.8,1);
  const traffic=b(along[k]),cross=road(-111);
  expect(b(cross[0])).toEqual(traffic);
  const mark=w.at(...traffic).marks.find(o=>o.kind==='crossing'&&o.x===traffic[0]&&o.z===traffic[1]);
  expect(mark.posts).toHaveLength(2);
  for(const post of mark.posts){
    const road=w.nearest(post.x,post.z,undefined,s=>s.level<=3);
    expect(road.dist).toBeGreaterThan(road.s.width/2+.24);
  }
  const sidewalk=road(1549030975).map(a),front=road(-112),back=road(-113);
  for(const p of [b(cross.at(-1)),a(front[0]),b(front.at(-1))])expect(sidewalk).toContainEqual(p);
  expect(front.map(a)).toEqual(expect.arrayContaining([a(back[0]),b(back.at(-1))]));
  for(const s of [...front,...back,...cross])for(let t=0;t<s.d;t+=.1){
    if(w.contact(s.x+s.dx*t,s.z+s.dz*t,.358))throw Error('Закрыта калитка или дорожка к детсаду');
  }
  for(const id of [-289,-290]){
    const p=w.survey.houses.find(h=>h[0]===id)[5],x=(p[0]+p[4])/2,z=(p[1]+p[5])/2;
    expect(w.contact(x,z,.32)).toBeFalsy();
    const i=id===-289?6:2,j=(i+2)%8;
    expect(w.contact((p[i]+p[j])/2,(p[i+1]+p[j+1])/2,.32)).toBeFalsy();
  }
  const gates=w.placements.filter(o=>o.kind==='michurinaFence'&&o.plate);
  expect(gates.map(g=>g.plate)).toEqual(['39','41']);
  for(const gate of gates){
    const loc=w.nearest(gate.x,gate.z,undefined,s=>s.id===60228845);
    expect(w.numberAt(loc.x,loc.z,gate.a+Math.PI,loc.s)).toBe(gate.plate);
  }
  const parked=w.placements.filter(o=>o.kind==='car'&&o.shape==='wagon'&&o.roofRails);
  expect(parked.filter(o=>w.nearest(o.x,o.z,undefined,s=>s.level<=3).s.id===60228845)).toHaveLength(1);
});

test('Оба выезда на Фрунзе, узкая полоса у торца и проход от лавки на Мичурина', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const main=road(60228845),tiny=road(1549030973),outer=road(60228869),cross=road(201483118);
  const link=outer.find(s=>s.x===main.at(-1).X&&s.z===main.at(-1).Z);
  expect(link.d).toBeCloseTo(6.44,2);
  expect(b(link)).toEqual(a(tiny[0]));
  expect(tiny).toHaveLength(2);
  expect(tiny[0].d+tiny[1].d).toBeCloseTo(30.86,2);
  expect(tiny.every(s=>s.kerbed&&s.width===3.97)).toBe(true);
  expect(b(tiny[1])).toEqual(b(cross[0]));
  expect(a(cross[0])).toEqual(a(main.at(-2)));
  expect(cross[0].d).toBeCloseTo(7.66,2);
  const bends=(id,other)=>w.corners.filter(c=>c.arms.includes(id)&&c.arms.includes(other)&&c.painted);
  expect(bends(tiny[0].id,link.id).length).toBeGreaterThan(0);
  expect(bends(main[0].id,link.id)).toHaveLength(2);
  expect(bends(tiny[0].id,cross[0].id)).toHaveLength(2);
  for(const s of [...tiny,cross[0]])for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let i=1;i<=Math.ceil(10*s.d);i++){
      const t=Math.min(i*.1,s.d),q=w.lanePoint(s,dir>0?t:s.d-t,dir);
      if(!q||!w.advance(p,q.x-p.x,q.z-p.z,0)||Math.hypot(p.x-q.x,p.z-q.z)>.02)
        throw Error('Коляска не прошла мимо припаркованного седана '+s.id+' / '+dir+' / '+t);
    }
  }
  const opposite=w.placements.filter(o=>o.kind==='michurinaFence'&&o.mode==='gate'&&o.z>1970&&o.z<1980&&o.x> -580&&o.x< -555);
  expect(opposite).toHaveLength(2);
  for(const gate of opposite)expect(w.contact(gate.x,gate.z,.16)?.kind).toBe('rail');
  expect(b(road(1549030975).at(-1))).toEqual(a(road(-114)[0]));
  expect(b(road(-114).at(-1))).toEqual(b(cross[1]));
  for(const [id,from,to] of [[-115,154319942,270221545],[-116,201483110,154319942]]){
    const path=road(id);
    expect(road(from).map(a)).toContainEqual(a(path[0]));
    expect(road(to).map(a)).toContainEqual(b(path.at(-1)));
  }
  for(const id of [-114,-115,-116])for(const s of road(id))for(let t=0;t<s.d;t+=.1){
    if(w.contact(s.x+s.dx*t,s.z+s.dz*t,.31))throw Error('Закрыта тропа у лавки '+id+' / '+t);
  }
});

test('Фрунзе у бани и пиццерии сохраняет обе петли и единственный въезд в старые сады', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const nodes=lane=>lane.map(a).concat([b(lane.at(-1))]);
  const main=nodes(road(60228869)),east=road(154319945),west=road(160393868),rear=road(201483107);
  expect(main).toContainEqual(a(east[0]));
  expect(main).toContainEqual(a(west[0]));
  expect(a(east[0])).not.toEqual(a(west[0]));
  expect(a(rear[0])).toEqual(a(west[5]));
  expect(b(rear.at(-1))).toEqual(a(east[5]));
  expect(rear.reduce((d,s)=>d+s.d,0)).toBeCloseTo(63.01,2);
  expect(w.survey.houses.some(h=>h[0]===154319943)).toBe(true);
  expect(w.survey.houses.some(h=>h[0]===1239282315)).toBe(false);

  const first=road(201972142),second=road(201972159).slice(-2);
  expect(a(first[0])).toEqual(a(second[0]));
  expect(main).toContainEqual(b(first.at(-1)));
  expect(main).toContainEqual(b(second.at(-1)));
  expect(b(first.at(-1))).not.toEqual(b(second.at(-1)));
  const dirt=road(-119),spur=road(-120);
  expect(nodes(dirt).filter(p=>main.some(q=>p[0]===q[0]&&p[1]===q[1]))).toEqual([a(dirt[0])]);
  expect(nodes(dirt)).toContainEqual(a(spur[0]));
  expect(dirt.every(s=>s.level===3&&s.width<3)).toBe(true);
  for(const s of [...dirt,...spur,...first,...second,...rear,...road(-121)])for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let i=1;i<=Math.ceil(10*s.d);i++){
      const t=Math.min(i*.1,s.d),q=w.lanePoint(s,dir>0?t:s.d-t,dir);
      if(!q||!w.advance(p,q.x-p.x,q.z-p.z,0)||Math.hypot(p.x-q.x,p.z-q.z)>.02)
        throw Error('Закрыт узкий проезд у бани или кафе '+s.id+' / '+dir+' / '+t);
    }
  }
  const landing=w.placements.find(o=>o.kind==='frSpaWalls'),end=b(road(-117).at(-1));
  expect(Math.hypot(landing.x-end[0],landing.z-end[1])).toBeLessThan(.24);
  const rise=t=>w.travelHeight({},landing.x+t*Math.sin(landing.a),landing.z+t*Math.cos(landing.a));
  expect(rise(1.1)-rise(-.08)).toBeCloseTo(.302,2);
  expect(rise(5.3)-rise(-.08)).toBeCloseTo(1.51,2);
  expect(w.placements.filter(o=>o.kind==='car'&&o.taxi)).toHaveLength(2);
  for(const id of [-117,-118,-122,-123,-124,-125])for(const s of road(id))for(let t=0;t<s.d;t+=.1){
    if(w.contact(s.x+s.dx*t,s.z+s.dz*t,.31))throw Error('Закрыт подход на Фрунзе '+id+' / '+t);
  }
});

test('У проходной два въезда на одну стоянку, за ЗАГСом отдельный двор, к дверям ведут дорожки', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const nodes=lane=>lane.map(a).concat([b(lane.at(-1))]);
  const main=nodes(road(60228869)),west=road(147248698),east=road(938767971);
  expect(main).toContainEqual(b(west.at(-1)));
  expect(main).toContainEqual(a(east[0]));
  expect(a(east[0])).not.toEqual(b(west.at(-1)));
  expect(a(west[0])).toEqual(b(east.at(-1)));
  expect(a(west[0])).toEqual(a(road(938767970)[0]));
  expect(road(938767970).every(s=>s.flags&64)).toBe(true);
  expect(nodes(east)).toContainEqual(a(road(-126)[0]));
  const yard=road(201972158),walk=nodes(road(929170941));
  expect(walk).toContainEqual(a(yard.at(-1)));
  expect(main).toContainEqual(b(yard.at(-1)));
  expect(main).toContainEqual(a(road(-127)[0]));
  expect(walk).toContainEqual(b(road(-127).at(-1)));
  for(const id of [-128,-129,-130])expect(walk).toContainEqual(a(road(id)[0]));
  expect(nodes(road(270221545))).toContainEqual(b(road(-130).at(-1)));
  for(const id of [-127,-128,-129,-130])for(const s of road(id)){
    expect(s.level).toBeGreaterThanOrEqual(4);
    for(let t=0;t<s.d;t+=.1)if(w.contact(s.x+s.dx*t,s.z+s.dz*t,.31))
      throw Error('Закрыт подход у ЗАГСа '+id+' / '+t);
  }
  const end=b(road(-129).at(-1)),landing=w.placements.find(o=>o.kind==='shopStairs'&&Math.hypot(o.x-end[0],o.z-end[1])<.15);
  expect(landing.counts).toEqual([4,1,3,1]);
  const level=t=>w.travelHeight({},landing.x+t*Math.sin(landing.a),landing.z+t*Math.cos(landing.a));
  expect(level(1.751)-level(-.07)).toBeCloseTo(.614,2);
  expect(level(3.126)-level(-.07)).toBeCloseTo(1.041,2);
  const contact=t=>w.contact(landing.x+t*Math.sin(landing.a),landing.z+t*Math.cos(landing.a),.31);
  for(let t=0;t<=3.17;t+=.05)expect(contact(t)).toBeFalsy();
  expect(contact(3.36)).toBeTruthy();
  for(const s of [...west,...east,...yard,...road(-126)])for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let i=1;i<=Math.ceil(10*s.d);i++){
      const t=Math.min(i*.1,s.d),q=w.lanePoint(s,dir>0?t:s.d-t,dir);
      if(!q||!w.advance(p,q.x-p.x,q.z-p.z,0)||Math.hypot(p.x-q.x,p.z-q.z)>.02)
        throw Error('Нет проезда между машинами у ЗАГСа или завода '+s.id+' / '+dir+' / '+t);
    }
  }
});

test('Оба смещения на Фрунзе, съезды в сторону леса и проход вдоль гаражей', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const nodes=lane=>lane.map(a).concat([b(lane.at(-1))]);
  const main=nodes(road(201483133)),east=a(road(60228869)[0]),west=road(60228853);
  expect(main).toContainEqual(east);
  expect(main).toContainEqual(a(west[0]));
  expect(Math.hypot(west[0].x-east[0],west[0].z-east[1])).toBeCloseTo(17.33,1);
  const bend=road(867289121)[0],down=road(457326478),track=road(519137507);
  expect(a(bend)).toEqual(b(west.at(-1)));
  expect(a(bend)).toEqual(b(down.at(-1)));
  expect(b(bend)).toEqual(b(track.at(-1)));
  expect(bend.d).toBeCloseTo(19.04,1);
  expect(w.ground(...a(bend))-w.ground(...a(down[0]))).toBeGreaterThan(4);
  expect(down.every(s=>s.level===1)).toBe(true);
  expect(track.every(s=>s.level===3)).toBe(true);
  expect(nodes(road(992753203))).toContainEqual(a(road(-131)[0]));
  for(const id of [-131,992753204,992753203,849929907])for(const s of road(id)){
    for(let t=0;t<s.d;t+=.1)if(w.contact(s.x+s.dx*t,s.z+s.dz*t,.31))
      throw Error('Перекрыта дорожка на Фрунзе '+id+' / '+t);
  }
  for(let id=-132;id>=-142;id--){
    const entry=road(id),walk=nodes(road(id>=-136?-131:992753204));
    expect(nodes(west)).toContainEqual(a(entry[0]));
    expect(walk).toContainEqual(b(entry[0]));
    expect(entry.every(s=>s.level===3&&(s.flags&64))).toBe(true);
    for(const s of entry)for(const dir of [-1,1]){
      const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
      for(let j=1;j<=Math.ceil(10*s.d);j++){
        const t=Math.min(j*.1,s.d),v=w.lanePoint(s,dir>0?t:s.d-t,dir);
        if(!v||!w.advance(p,v.x-p.x,v.z-p.z,0)||Math.hypot(p.x-v.x,p.z-v.z)>.02)
          throw Error('Нет проезда перед воротами на Фрунзе '+id+' / '+dir+' / '+t);
      }
    }
  }
  const parked=w.placements.filter(o=>o.kind==='car'&&o.shape==='wagon'&&o.roofRails);
  expect(parked.filter(o=>w.nearest(o.x,o.z,undefined,s=>s.level<=3).s.id===60228853)).toHaveLength(1);
  const car=w.placements.find(o=>o.shape==='tipper');
  expect(car.l).toBeGreaterThan(8);
  expect(w.contact(car.x,car.z,.31)).toBeTruthy();
});

test('Поворот Мочалина в бору, три подъезда к ограде и две разные развилки', async ({},testInfo)=>{
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const nodes=lane=>lane.map(a).concat([b(lane.at(-1))]);
  const main=road(867289121),walk=road(810112722),branch=road(992753206);
  expect(main.every(s=>s.openVerge&&s.width>5.5)).toBe(true);
  for(const id of [-143,-144,-146,-147,-148])expect(nodes(main)).toContainEqual(a(road(id)[0]));
  expect(nodes(walk)).toContainEqual(b(road(-143)[0]));
  expect(b(road(-144)[1])).toEqual(a(road(-145)[0]));
  const last=b(main.at(-1)),shared=b(branch[0]);
  expect(a(road(867289120)[0])).toEqual(last);
  expect(a(branch[0])).toEqual(last);
  expect(b(walk.at(-1))).toEqual(shared);
  expect(a(road(992753205)[0])).toEqual(shared);
  expect(a(road(270221503)[0])).toEqual(shared);
  expect(road(270221503)[0].width).toBeLessThan(3.5);
  expect(nodes(walk)).toContainEqual(a(road(519137503)[0]));
  const lastNodes=[-145,-146,-147,-148].map(id=>b(road(id).at(-1)));
  for(const p of lastNodes)expect(w.points.get(p.join(','))).toHaveLength(1);
  // A full traversal on both approaches (including the narrow, unmarked arm).
  for(const id of [867289121,867289120,992753206,270221503,-143,-144,-145,-146,-147,-148]){
    for(const s of road(id))for(const dir of [-1,1]){
      const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
      for(let j=1;j<=Math.ceil(10*s.d);j++){
        const t=Math.min(j*.1,s.d),v=w.lanePoint(s,dir>0?t:s.d-t,dir);
        if(!v||!w.advance(p,v.x-p.x,v.z-p.z,0)||Math.hypot(p.x-v.x,p.z-v.z)>.02)
          throw Error('Нет проезда в бору '+id+' / '+dir+' / '+t);
      }
    }
  }
  for(const s of walk.concat(road(992753205)))for(let t=0;t<s.d;t+=.1)
    if(w.contact(s.x+t*s.dx,s.z+t*s.dz,.31))throw Error('Закрыт тротуар '+s.id+' / '+t);
  const parked=w.placements.filter(o=>o.kind==='car'&&w.nearest(o.x,o.z)?.s.id===-146);
  expect(parked).toHaveLength(1);
  expect(parked[0].shape).toBe('jeep');
  expect(w.placements.filter(o=>o.kind==='borSign')).toHaveLength(2);
});

test('У Литвиновой асфальт и колея входят в бор раздельно, сквозной связи для машин нет', async ({},testInfo)=>{
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const main=road(325356394),old=road(537907199),near=road(806174172);
  const drive=near.filter(s=>s.level===3),path=near.filter(s=>s.level===5);
  expect(b(old.at(-1))).toEqual(a(main[0]));
  expect(old.every(s=>s.openVerge&&s.width<4&&s.level===2)).toBe(true);
  expect(main.map(a)).toContainEqual(a(drive[0]));
  expect(b(drive.at(-1))).toEqual(a(path[0]));
  expect(w.points.get(a(path[0]).join(','))).toHaveLength(1);
  expect(b(path.at(-1))).toEqual(a(old[0]));
  expect(path.map(a)).toContainEqual(a(road(537907198)[0]));
  expect(a(road(537907200)[0])).toEqual(a(old[0]));
  expect(road(1004345741).every(s=>s.level===3)).toBe(true);
  expect(main.map(a)).toContainEqual(a(road(1004345741)[0]));
  const lanes=main.filter(s=>s.atStart<230).concat(old,drive,road(1004345741));
  for(const s of lanes)for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let j=1;j<=Math.ceil(10*s.d);j++){
      const t=Math.min(j*.1,s.d),v=w.lanePoint(s,dir>0?t:s.d-t,dir);
      if(!w.advance(p,v.x-p.x,v.z-p.z,0)||Math.hypot(p.x-v.x,p.z-v.z)>.02)
        throw Error('Нет проезда у Литвиновой '+s.id+' / '+t);
    }
  }
  for(const s of path.concat(road(537907198),road(537907197)))for(let t=0;t<s.d;t+=.1)
    if(w.contact(s.x+t*s.dx,s.z+t*s.dz,.31))throw Error('Закрыта тропа '+s.id+' / '+t);
});

test('У «1 Мая» тропа пересекает тротуар, ворота и Шишкина выходят к разным переходам', async ({},testInfo)=>{
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const main=road(325356394),walk=road(992753205),path=road(519137490);
  const entry=road(1004345738),spur=road(-149),shishkina=road(519137488);
  expect(main.map(a)).toContainEqual(a(shishkina[0]));
  expect(shishkina[0].level).toBe(3);
  expect(b(walk.at(-1))).toEqual(b(shishkina[0]));
  expect(walk.map(a)).toContainEqual(b(path[0]));
  expect(walk.map(a)).toContainEqual(a(spur[0]));
  expect(b(spur[0])).toEqual(a(entry[0]));
  expect(main.map(a)).toContainEqual(a(entry[0]));
  const loc=p=>main.find(s=>s.x===p[0]&&s.z===p[1]).atStart;
  expect(loc(a(path[0]))-loc(a(entry[0]))).toBeCloseTo(18.9,0);
  expect(loc(a(shishkina[0]))-loc(a(path[0]))).toBeGreaterThan(66);
  const signs=main.flatMap(s=>w.at(s.x,s.z).marks.filter(t=>
    t.x===s.x&&t.z===s.z&&t.kind==='crossing'&&t.posts.some(o=>o.attached)));
  expect(signs).toHaveLength(2);
  expect(a(signs[0])).toEqual(a(entry[0]));
  expect(loc(a(signs[1]))-loc(a(shishkina[0]))).toBeGreaterThan(29);
  for(const z of signs){
    const mount=z.posts.find(o=>o.attached);
    expect(w.placements.some(p=>p.kind==='borPole'&&Math.hypot(p.x-mount.x,p.z-mount.z)<.2)).toBe(true);
    expect(z.left+z.right).toBeCloseTo(z.road.s.width,2);
  }
  const carPark=w.placements.filter(o=>o.kind==='car'&&Math.hypot(o.x-signs[0].x,o.z-signs[0].z)<52);
  expect(carPark).toHaveLength(10);
  expect(w.placements.filter(o=>o.kind==='mayGate'&&o.open)).toHaveLength(2);
  for(const s of path.concat(walk,spur))for(let u=0;u<s.d;u+=.18){
    if(w.contact(s.x+s.dx*u,s.z+s.dz*u,.31))throw Error('Закрыта пешая связь у санатория '+s.id);
  }
  for(const s of entry.concat(shishkina.slice(0,3)))for(const dir of [-1,1]){
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let k=1;k<=Math.ceil(s.d*10);k++){
      const u=Math.min(s.d,k*.1),target=w.lanePoint(s,dir>0?u:s.d-u,dir);
      if(!w.advance(p,target.x-p.x,target.z-p.z,0)||Math.hypot(p.x-target.x,p.z-target.z)>.02)
        throw Error('Нет проезда у санатория '+s.id+' / '+u);
    }
  }
  const slope=w.placements.find(o=>o.kind==='maySlope'),c=Math.cos(slope.a),s=Math.sin(slope.a);
  const rise=l=>w.travelHeight({},slope.x+c*l,slope.z-s*l);
  expect(rise(0)-w.ground(slope.x,slope.z)).toBeCloseTo(1.654,2);
  expect(rise(slope.run-.01)-w.ground(...slope.lo)).toBeLessThan(.06);
  for(let i=1;i<=29;i++)expect(rise(i*.5)).toBeLessThan(rise((i-1)*.5));
});

test('У мастерской на Мочалина два въезда, объезд прицепа и отдельный тротуар', async ({},testInfo)=>{
  test.skip(testInfo.project.name !== 'chrome', 'Общая геометрия обоих браузеров');
  const w=loadWorld(),a=s=>[s.x,s.z],b=s=>[s.X,s.Z],road=id=>w.segments.filter(s=>s.id===id);
  const main=road(325356394),walk=road(-150),entry=road(1004345739),lane=road(1004345740);
  const station=s=>main.find(t=>t.x===s.x&&t.z===s.z).atStart;
  expect(station(lane[0])-station(entry[0])).toBeCloseTo(38.5,0);
  expect(entry[0].d).toBeCloseTo(26.4,0);
  expect(b(entry.at(-1))).toEqual(a(lane[2]));
  expect(a(walk[0])).toEqual(b(lane[0]));
  const parked=w.placements.filter(o=>o.kind==='car'&&Math.hypot(o.x-lane[2].x,o.z-lane[2].z)<44);
  expect(parked).toHaveLength(9);
  expect(parked.filter(o=>o.raisedHood)).toHaveLength(1);
  expect(parked.find(o=>o.shape==='sleeper').l).toBeGreaterThan(18);
  for(const car of parked){
    const floor=w.carPlane(car);
    expect(floor.warp).toBeLessThan(.026);
    expect(Math.hypot(floor.dx,floor.dz)).toBeLessThan(.08);
  }
  for(const s of walk){
    expect(s.level).toBe(4);
    for(let i=0;i<s.d;i+=.14)if(w.contact(s.x+s.dx*i,s.z+s.dz*i,.32))
      throw Error('Закрыт тротуар за мастерской');
  }
  for(const s of entry.concat(lane))for(const dir of [-1,1]){
    expect(s.level).toBe(3);
    const p={...w.lanePoint(s,dir>0?0:s.d,dir),ride:true};
    for(let k=1;k<=Math.ceil(s.d*10);k++){
      const u=Math.min(s.d,k*.1),target=w.lanePoint(s,dir>0?u:s.d-u,dir);
      if(!w.advance(p,target.x-p.x,target.z-p.z,0)||Math.hypot(p.x-target.x,p.z-target.z)>.02)
        throw Error('Нет проезда от ворот '+s.id+' / '+u);
    }
  }
});

test('У «Кур гриль» есть проход через дверь, светлая пристройка и пандус', ({},testInfo)=>{
  test.skip(testInfo.project.name !== 'chrome','Общая геометрия обоих браузеров');
  const {world:w,grill:g}=loadModel(), {point,a}=g;
  const visitor=(u,t)=>{
    const [x,z]=point(u,t);
    return {x,z,a:a-Math.PI,ride:false};
  };
  const walls=[[-6,1],[-.83,2.38],[.11,0],[2.43,.6],[2.99,0],[0,-3.3],[2.7,1.67],[-1.42,.52]];
  for(const p of walls)expect(w.hit(...point(...p),a,false)).toBeTruthy();
  expect(w.hit(...point(1.73,0),a,true)).toBeTruthy();
  const floor=w.ground(...point(0,0));
  for(const [t,h] of [[8.48,0],[7.88,.086],[7.28,.172],[1.37,.172],[0,.204],[-.51,.228]]){
    expect(w.travelHeight(visitor(1.72,t))-floor).toBeCloseTo(h,3);
  }
  const p=visitor(1.73,11.4);
  function step(walker,x,z){
    expect(w.advance(walker,x-walker.x,z-walker.z)).toBe(true);
    expect(Math.hypot(walker.x-x,walker.z-z)).toBeLessThan(.015);
  }
  for(const pos of [[1.73,-1.05],[-2.49,-1.05],[-2.49,1.012],[-.1,1.012],[1.73,1.012],[1.73,10.32]]){
    step(p,...point(...pos));
  }
  for(const [u,t] of [[3.49,11.41],[-4.7,3.8],[3.25,.78],[.12,.76],[2.09,2.81],[-2.75,2.23],[2.6,-2.36]]){
    const who=visitor(u,t);
    const out=g.indoor(u,t),path=g.route(w,who,out);
    expect(path.length).toBeGreaterThan(1);
    for(const [x,z] of path)step(who,x,z);
    expect(g.indoor(...g.local(who.x,who.z))).toBe(!out);
  }
});

test('«Куры гриль» продают девять сочетаний порции и маринада без повторного подарка', ({},testInfo)=>{
  test.skip(testInfo.project.name !== 'chrome','Общий кошелёк обоих браузеров');
  const js=readFileSync(join(__dirname,'../src/city-shop.js'),'utf8');
  const shop=vm.compileFunction(js+'\nreturn grillMenu')();
  const purse={coins:17,burger:1,chicken:1};
  let saved;
  const save=()=>saved=JSON.stringify(purse);
  expect(shop.visit(purse,save)).toBe(4);
  for(const item of shop.recipes){
    expect(shop.purchase(purse,save,item.key,1).total).toBe(item.price);
    expect(item.price).toBe([1,2,4][item.cut]);
  }
  const stock=shop.list(purse);
  expect(stock).toHaveLength(9);
  expect(new Set(stock.map(x=>x.key)).size).toBe(9);
  expect(purse.coins).toBe(0);
  expect(purse.chicken).toBe(1);
  expect(purse.burger).toBe(1);
  const loaded={coins:0};
  shop.restore(loaded,JSON.parse(saved));
  expect(shop.visit(loaded,save)).toBe(0);
  expect(shop.list(loaded)).toEqual(stock);
  const before=JSON.stringify(purse);
  for(const q of [-1,0,1.5,NaN,10,1])expect(shop.purchase(purse,save,stock[0].key,q)).toBe(null);
  expect(shop.purchase(purse,save,'chicken',1)).toBe(null);
  expect(JSON.stringify(purse)).toBe(before);
  expect(saved).toBe(before);
});

test('У Фрунзе зайти за курицей, оплатить, выйти и открыть покупку в квестах', async ({page,isMobile},testInfo)=>{
  if(process.platform==='linux'&&testInfo.project.name==='chrome')test.slow(); // SwiftShader
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const click=async selector=>isMobile?page.locator(selector).tap():page.locator(selector).click();
  const stock=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('shebekino.food.v1')));
  await page.goto('/index.html#grill',{waitUntil:'domcontentloaded',timeout:90000});
  await expect(page.locator('#grillOrder')).toBeVisible({timeout:60000});
  await page.waitForFunction(()=>streetMode.scene?.ready);
  await testInfo.attach('Вход со стороны Мичурина',{body:await page.screenshot(),contentType:'image/png'});
  if(isMobile)await click('#grillOrder');
  else await page.keyboard.press('f');
  await expect(page.locator('#grillLeave')).toBeVisible({timeout:45000});
  await expect(page.locator('#streetName')).toHaveText('Куры гриль');
  const atCounter=await page.evaluate(()=>{
    const p=streetMode.player;
    return streetGrill.local(p.x,p.z);
  });
  expect(atCounter[1]).toBeCloseTo(-1.046,1);
  await click('#grillOrder');
  await expect(page.locator('#grillBonus')).toContainText('4 монеты');
  await click('#grillCuts button:nth-child(2)');
  await click('#grillSpices button:nth-child(2)');
  await click('#grillMore');await click('#grillMore');
  await expect(page.locator('#grillPay')).toBeDisabled();
  await click('#grillLess');await click('#grillLess');
  await expect(page.locator('#grillPay')).toHaveText('Купить за 2 монеты');
  await testInfo.attach('Порции и маринады',{body:await page.screenshot(),contentType:'image/png'});
  await click('#grillPay');
  await expect(page.locator('#grillMeal')).toHaveText('Половинка × 1');
  await expect(page.locator('#grillMarinade')).toHaveText('Чесночный маринад');
  expect(await stock()).toMatchObject({grillVisit:true,grilled11:1,coins:2});
  await click('#grillAgain');
  await expect(page.locator('#grillBonus')).toBeHidden();
  if(isMobile)await click('#grillCancel');else await page.keyboard.press('Escape');
  await click('#grillLeave');
  await expect(page.locator('#grillOrder')).toContainText('Войти',{timeout:45000});
  await expect(page.locator('#grillOrder')).toBeVisible({timeout:45000});
  await expect(page.locator('#grillLeave')).toBeHidden();
  // Return through the same HUD as the player. A direct #grill start
  // has not yet rendered the quest, even once. Release the street tiles
  // before making the browser load a second copy of the game.
  await click('#leaveStreets');
  await expect(page.locator('#streetHUD')).toBeHidden({timeout:45000});
  expect(await page.evaluate(()=>streetMode.scene.cache.size)).toBe(0);
  expect(await stock()).toMatchObject({grillVisit:true,grilled11:1,coins:2});
  await page.goto('/index.html?reload=1',{waitUntil:'domcontentloaded',timeout:90000});
  await expect(page.locator('html')).toHaveClass(/gameReady/,{timeout:60000});
  await page.keyboard.press('b');
  await click('#chronicle [data-menu="pack"]');
  await expect(page.locator('[data-meal="grilled11"]')).toContainText('Половинка с чесноком × 1');
  await click('#chronicle .dismiss');
  await click('#open');
  await page.locator('#placeSearch').fill('куры гриль');
  await click('button[data-place="frunze-grill"]');
  await expect(page.locator('#grillOrder')).toBeVisible({timeout:45000});
  await click('#grillOrder');
  await expect(page.locator('#grillLeave')).toBeVisible({timeout:45000});
  await click('#grillOrder');
  await expect(page.locator('#grillBonus')).toBeHidden();
  await expect(page.locator('#grillBalance')).toHaveText('2 монеты');
  expect(errors).toEqual([]);
});

test('Титовка. Три коротких подъезда к дворам пересекают дорожку, машины оставляют проход', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одна и та же карта в обоих браузерах');
  const w=loadWorld(),ends=s=>[[s.x,s.z],[s.X,s.Z]],road=id=>w.segments.filter(s=>s.id===id);
  const links=id=>road(id).flatMap(ends),walk=links(-150),line=links(325356394);
  const drives=[-151,-152,-153].map(road);
  for(const drive of drives){
    const [[x,z],joint]=ends(drive[0]);
    expect(line).toContainEqual([x,z]);
    expect(walk).toContainEqual(joint);
    expect(drive[0].d).toBeGreaterThan(6.1);
    expect(drive[0].d).toBeLessThan(7.5);
    for(const s of drive){
      expect(s.level).toBe(3);
      for(const dir of [-1,1]){
        const end=dir>0?0:s.d;
        const p={...w.lanePoint(s,end,dir),ride:true};
        for(let k=1;k<=Math.ceil(s.d*10);k++){
          const goal=w.lanePoint(s,end+dir*Math.min(k/10,s.d),dir);
          w.advance(p,goal.x-p.x,goal.z-p.z,0);
          if(Math.hypot(p.x-goal.x,p.z-goal.z)>.02)throw Error('Закрыт подъезд '+s.id);
        }
      }
    }
  }
  const alert=w.placements.find(o=>o.bends);
  const {s}=w.nearest(alert.x,alert.z);
  expect(s.id).toBe(325356394);
  expect(Math.sin(alert.a)*s.dx+Math.cos(alert.a)*s.dz).toBeGreaterThan(.97);
  const autos=w.placements.filter(o=>o.kind==='car');
  const near=(p,r)=>autos.filter(o=>Math.hypot(p.x-o.x,p.z-o.z)<r);
  const parked=near(alert,37).concat(drives.flatMap(([p])=>near(p,27)));
  const unique=[...new Set(parked)];
  expect(unique).toHaveLength(10);
  expect(unique.filter(o=>o.shape==='boxVan')).toHaveLength(1);
  for(const o of unique){
    const plane=w.carPlane(o);
    expect(plane.warp).toBeLessThan(.027);
    expect(Math.hypot(plane.dx,plane.dz)).toBeLessThan(.108);
  }
});

test('У берега в Титовке. Сквозная дорожка, стройка и площадка напротив домов № 36 и 42', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const w=loadWorld(),road=id=>w.segments.filter(s=>s.id===id);
  const pts=way=>way.flatMap(s=>[[s.x,s.z],[s.X,s.Z]]);
  const street=road(325356394),walk=road(-150),lot=road(-154),spur=road(-155);
  expect(walk.every(s=>s.level===4)).toBe(true);
  expect(walk.reduce((d,s)=>d+s.d,0)).toBeGreaterThan(410);
  for(const [a,b] of [[walk,walk.slice(1)],[lot,lot.slice(1)],[spur,spur.slice(1)]]){
    expect(b.every((s,i)=>s.x===a[i].X&&s.z===a[i].Z)).toBe(true);
  }
  expect(lot.concat(spur).every(s=>s.level===3&&(s.flags&64))).toBe(true);
  for(const p of [pts(lot)[0],pts(lot).at(-1)])expect(pts(street)).toContainEqual(p);
  expect(pts(lot)).toContainEqual(pts(spur)[0]);
  const crosses=way=>new Set(pts(way).filter(([x,z])=>walk.some(s=>s.x===x&&s.z===z)).map(String));
  expect(crosses(lot).size).toBe(2);
  expect(crosses(road(446901341)).size).toBe(1);
  const fixtures=kind=>w.placements.filter(o=>o.kind==='titMeadow'+kind);
  for(const [key,count] of Object.entries({Swing:1,Slide:1,Balance:1,Bars:1,Bench:2,Hoop:5,Sandpit:1,Foot:6})){
    const parts=fixtures(key);
    expect(parts).toHaveLength(count);
    expect(parts.every(o=>w.hit(o.x,o.z,o.a,false))).toBe(true);
  }
  for(const [id,no] of [[-415,'36'],[-421,'42']]){
    const home=w.addresses.find(o=>o.id===id);
    expect(home.number).toBe(no);
    expect(home.key).toBe(street[0].key);
  }
  const plates=w.placements.filter(o=>o.plate==='meadow42');
  expect(plates).toHaveLength(1);
  const [plate]=plates;
  expect(plate).toMatchObject({kind:'svcSheet',address:-421});
  const boxes=w.placements.filter(o=>o.kind==='svcSheet'&&o.mailbox&&Math.hypot(o.x-plate.x,o.z-plate.z)<150);
  expect(boxes).toHaveLength(2);
  expect(boxes.every(o=>Math.abs(o.mailOffset)+.19<o.step/2)).toBe(true);
  const shade=fixtures('Sandpit')[0],turn=lot.at(-1);
  expect(Math.hypot(shade.x-plate.x,shade.z-plate.z)).toBeLessThan(42);
  const cars=w.placements.filter(o=>o.kind==='car'&&Math.hypot(o.x-turn.X,o.z-turn.Z)<32);
  expect(cars.map(o=>o.shape).sort()).toEqual(['hatch','saloon']);
  expect(cars.find(o=>o.shape==='saloon').sunStrip).toBe(true);
  expect(cars.every(o=>w.carPlane(o).warp<.02)).toBe(true);
  const gate=w.placements.find(o=>o.kind==='titYardLozenges');
  const pump=w.placements.find(o=>o.kind==='titYardPump');
  expect(w.hit(pump.x,pump.z,pump.a,false)).toBeTruthy();
  expect(w.hit(gate.x,gate.z,gate.a,true)).toBeTruthy();
  for(let dist=3;dist<=13;dist+=.5){
    expect(w.hit(gate.x+dist*Math.sin(gate.a),gate.z+dist*Math.cos(gate.a),gate.a,true)).toBeFalsy();
  }
  const verge=w.placements.filter(o=>o.kind==='car'&&Math.hypot(o.x-gate.x,o.z-gate.z)<51);
  expect(verge.map(o=>o.shape)).toEqual(['hatch']);
  expect(w.carPlane(verge[0]).warp).toBeLessThan(.02);
});

test('Тихвинский храм. Оба крыльца, подходы к остановкам и переход через Мочалина', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel(),home=id=>w.addresses.find(o=>o.id===id);
  const road=id=>w.segments.filter(s=>s.id===id);
  const fixtures=kind=>w.placements.filter(o=>o.kind==='titTemple'+kind);
  const local=(o,u,v)=>[o.x+Math.cos(o.a)*u+Math.sin(o.a)*v,o.z-Math.sin(o.a)*u+Math.cos(o.a)*v];
  const touch=pt=>w.hit(...pt,0,false)?.kind;
  const church=detail.buildings.get(-441),shop=detail.buildings.get(589793976);
  expect(home(-441).number).toBe('33');
  expect(home(-447).number).toBe('64');
  expect(fixtures('BlueGate')[0].address).toBe(-447);
  expect(home(589793976).number).toBe('33А');
  const base=w.ground(church.x,church.z);
  expect(touch(local(church,0,0))).toBe('house');
  for(const [x,z,u,v] of [[6.84,-8.52,2.47,-8.52],[-6.84,-8.52,-2.47,-8.52],[14.75,0,9.91,0]]){
    let prev=0;
    for(let i=0;i<=24;i++){
      const pt=local(church,x+(u-x)*i/24,z+(v-z)*i/24);
      expect(touch(pt)).toBeFalsy();
      const h=w.travelHeight({x:pt[0],z:pt[1]})-base;
      expect(Math.abs(h-prev)).toBeLessThan(.16);
      prev=h;
    }
    expect(prev).toBeCloseTo(2.65,2);
  }
  expect(fixtures('BellPier')).toHaveLength(2);
  const bell=fixtures('Bells')[0],stop=fixtures('Stop')[0];
  expect(touch([bell.x,bell.z])).toBeFalsy();
  for(let t=0;t<=20;t++){
    expect(touch(local(stop,0,2.3-.098*t))).toBeFalsy();
    expect(touch(local(shop,.34,5.86-.21*t))).toBeFalsy();
  }
  expect(touch(local(stop,0,-.44))).toBe('rail');
  expect(touch(local(shop,0,.91))).toBe('house');
  for(const x of [-4,4])expect(touch(local(shop,x,2.1))).toBe('house');
  const pts=id=>road(id).flatMap(s=>[[s.x,s.z],[s.X,s.Z]]);
  for(const [a,b] of [[-150,-156],[-156,-157],[-156,-158],[-157,-159],[-157,325356394],[519137516,877936690]]){
    expect(pts(a).some(([x,z])=>pts(b).some(([u,v])=>x===u&&z===v))).toBe(true);
  }
  for(const id of [519137516,877936690])expect(road(id).every(s=>s.width===3.45)).toBe(true);
  const cars=w.placements.filter(o=>o.kind==='car'&&Math.hypot(o.x-stop.x,o.z-stop.z)<43);
  expect(cars.map(o=>o.shape).sort()).toEqual(['classic','hatch','hatch','saloon','wagon']);
  for(const o of cars){
    const plane=w.carPlane(o);
    expect(plane.warp).toBeLessThan(.023);
    expect(Math.hypot(plane.dx,plane.dz)).toBeLessThan(.09);
  }
});

test('За Тихвинским храмом свободны тротуар и съезды к припаркованным машинам', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w}=loadModel(), path=w.segments.filter(s=>s.id===-160);
  expect(path.reduce((d,s)=>d+s.d,0)).toBeCloseTo(167.75,1);
  expect(path.every(s=>s.level===4&&s.width===1.18)).toBe(true);
  for(const id of [-157,877936690]){
    const nodes=new Set(w.segments.filter(s=>s.id===id).flatMap(s=>[[s.x,s.z],[s.X,s.Z]].map(p=>p.join())));
    expect(path.some(s=>nodes.has([s.x,s.z].join())||nodes.has([s.X,s.Z].join()))).toBe(true);
  }
  let blocked=0;
  for(const s of path)for(let j=0;j<=Math.ceil(s.d*4);j++){
    const t=Math.min(j*.25,s.d);
    if(w.hit(s.x+s.dx*t,s.z+s.dz*t,.28,false))blocked++;
  }
  expect(blocked).toBe(0);
  const niva=w.placements.find(o=>o.compact4x4);
  const cars=w.placements.filter(o=>o.kind==='car'&&Math.hypot(o.x-niva.x,o.z-niva.z)<84);
  expect(cars.map(o=>o.shape).sort()).toEqual(['classic','hatch','hatch','hatch','hatch','jeep','saloon','saloon']);
  for(const o of cars)expect(w.carPlane(o).warp).toBeLessThan(.003);
  const stacks=w.placements.filter(o=>o.kind==='titWestBlocks'&&o.count===2&&Math.hypot(o.x-niva.x,o.z-niva.z)<84);
  expect(stacks).toHaveLength(3);
  for(const o of stacks)expect(w.hit(o.x,o.z,0,false).kind).toBe('rail');
});

test('Мочалина, 49 и два поворота у «Пивного причала»', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel(),way=id=>w.segments.filter(s=>s.id===id);
  expect(w.addresses.find(o=>o.id===-481).number).toBe('49');
  const path=way(-161),prev=way(-160).at(-1);
  expect([path[0].x,path[0].z]).toEqual([prev.X,prev.Z]);
  expect(path.reduce((d,s)=>d+s.d,0)).toBeCloseTo(46.84,1);
  let blocked=0;
  for(const s of path)for(let t=0;t<s.d;t+=.25){
    if(w.hit(s.x+s.dx*t,s.z+s.dz*t,0,false,.04))blocked++;
  }
  expect(blocked).toBe(0);
  // Joining both arms at a single crossroads would move the west exit
  // into the front garden and the crosswalk into the side road.
  const a=way(589793983)[0],b=way(446901343).at(-1);
  const mid=way(325356394).find(s=>s.x===a.x&&s.z===a.z&&s.X===b.X&&s.Z===b.Z);
  expect(mid.d).toBeCloseTo(17.88,1);
  const mark=w.at(mid.x,mid.z).marks.find(o=>o.kind==='crossing'&&o.road.s===mid);
  expect(mark.road.t).toBeGreaterThan(4);
  expect(mark.road.t).toBeLessThan(mid.d-4);
  for(const s of [...way(589793983),...way(446901343)]){
    expect(s.level).toBe(3);
    const heading=Math.atan2(s.dx,s.dz);
    for(let t=0;t<s.d;t+=.33){
      for(const a of [heading,heading+Math.PI]){
        if(w.hit(s.x+s.dx*t,s.z+s.dz*t,a,true,.09))blocked++;
      }
    }
  }
  expect(blocked).toBe(0);
  const store=w.addresses.find(o=>o.id===1442790175);
  expect(store.number).toBe('120');
  expect(store.key).toBe(w.addresses.find(o=>o.id===-481).key);
  const [x,z]=detail.buildings.get(1442790175).sill;
  const stair=w.placements.find(o=>o.kind==='shopStairs'&&Math.hypot(o.x-x,o.z-z)<12);
  const point=(u,t)=>[stair.x+Math.sin(stair.a)*t+Math.cos(stair.a)*u,
    stair.z+Math.cos(stair.a)*t-Math.sin(stair.a)*u];
  const base=w.ground(stair.x,stair.z);
  expect(stair.counts).toEqual([3,1]);
  for(let j=0;j<=24;j++){
    const [x,z]=point(0,j/10);
    expect(w.hit(x,z,0,false)).toBeFalsy();
    expect(w.travelHeight({x,z})-base).toBeCloseTo(.521*Math.min(1,j/10.26),3);
  }
  for(const d of [-1,1])expect(w.hit(...point(d*.823,1.41),0,false).kind).toBe('rail');
  expect(w.hit(...point(0,2.899),0,false).kind).toBe('house');
  const cars=w.placements.filter(o=>o.prichal||o.orchardRack||o.villageVan||o.orchardRed);
  expect(cars.map(o=>o.shape).sort()).toEqual(['classic','hatch','saloon','saloon','van','van','wagon']);
  for(const o of cars)expect(w.carPlane(o).warp).toBeLessThan(.003);
});

test('Арки, дома Мочалина 59–63 и две независимые дорожки у палисадников', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel(),way=id=>w.segments.filter(s=>s.id===id);
  const corners=[-496,-497,-498].map(id=>detail.buildings.get(id));
  expect(corners.map(m=>m.archWing)).toEqual(['core','porch','annex']);
  for(const m of corners)expect(m.sill).toEqual(corners[0].sill);
  const street=w.addresses.find(o=>o.id===-481).key;
  for(const [id,n] of [[-508,'59'],[-512,'61'],[-515,'63']]){
    expect(w.addresses.find(o=>o.id===id)).toMatchObject({key:street,number:n});
    expect(detail.buildings.get(id).front).toBe(3);
  }
  expect(w.placements.find(o=>o.enamel==='63').kind).toBe('titWestGate');
  for(const [id,level,width,len] of [[-162,4,1.24,100.139],[-163,5,.84,49.491]]){
    const path=way(id);
    expect(path.every(s=>s.level===level&&s.width===width)).toBe(true);
    expect(path.reduce((d,s)=>d+s.d,0)).toBeCloseTo(len,1);
    let blocked=0,maxChange=0;
    for(const s of path)for(let t=0;t<s.d;t+=.25)for(const off of [-.224,0,.224]){
      const x=s.x+s.dx*t-s.dz*off,z=s.z+s.dz*t+s.dx*off;
      if(w.hit(x,z,0,false,.04))blocked++;
      maxChange=Math.max(maxChange,Math.abs(w.surface(x,z)-w.surface(x+s.dx*.15,z+s.dz*.15)));
    }
    expect(blocked).toBe(0);
    expect(maxChange).toBeLessThan(.015);
  }
  const walk=way(-162);
  const cars=w.placements.filter(o=>o.kind==='car'&&walk.some(s=>Math.hypot(s.x-o.x,s.z-o.z)<10));
  expect(cars.map(o=>o.shape).sort()).toEqual(['classic','hatch','wagon']);
  for(const o of cars)expect(w.carPlane(o).warp).toBeLessThan(.003);
  const pallets=w.placements.filter(o=>o.kind==='titWestPallet');
  expect(pallets).toHaveLength(2);
  for(const o of pallets)expect(w.hit(o.x,o.z,0,false).kind).toBe('rail');
});

test('Мочалина, 144. Общий перекрёсток 2013 года, остановка и две лестницы «Айсберга»', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel(),way=id=>w.segments.filter(s=>s.id===id);
  const a=way(325356394).at(-1),b=way(1004345731)[0],c=way(146623628).at(-1),d=way(1004345735)[0];
  expect([a.X,a.Z]).toEqual([b.x,b.z]);
  expect([c.X,c.Z]).toEqual([d.x,d.z]);
  expect([b.x,b.z]).toEqual([d.x,d.z]);
  expect(w.points.get(b.x+','+b.z)).toHaveLength(4);
  const id=929165429,market=detail.buildings.get(id);
  expect(market).toMatchObject({front:0,wrap:3,iceberg:true,ridge:0});
  for(const [house,n] of [[-518,'134'],[-523,'138'],[-527,'65'],[-533,'140'],[id,'144']])
    expect(w.addresses.find(o=>o.id===house)).toMatchObject({key:a.key,number:n});
  expect(detail.buildings.get(-541).floors).toBe(2);
  for(const wing of [-539,-540,-542,-543])expect(detail.buildings.get(wing).floors).toBe(1);
  const path=way(-164).concat(way(-165));
  expect(path.reduce((d,s)=>d+s.d,0)).toBeCloseTo(88.292,2);
  let blocked=0;
  for(const [j,s] of path.entries()){
    if(j)expect([s.x,s.z]).toEqual([path[j-1].X,path[j-1].Z]);
    for(let i=0;i<s.d;i+=.149)for(const off of [-.311,0,.311]){
      if(w.hit(s.x+s.dx*i-s.dz*off,s.z+s.dz*i+s.dx*off,0,false,.048))blocked++;
    }
  }
  expect(blocked).toBe(0);
  const near=o=>Math.hypot(o.x-market.sill[0],o.z-market.sill[1])<36;
  const side=(x,z)=>c.dx*(z-c.Z)-c.dz*(x-c.X);
  const cars=w.placements.filter(o=>o.kind==='car'&&near(o)&&side(o.x,o.z)*side(...market.sill)>0);
  expect(cars.map(o=>o.shape).sort()).toEqual(['jeep','saloon','semi']);
  expect(cars.find(o=>o.coldStore)).toMatchObject({shape:'semi',l:16.43});
  for(const o of cars)expect(w.carPlane(o).warp).toBeLessThan(.011);
  const stop=w.placements.find(o=>o.kind==='titWestBusArc'&&near(o));
  const local=(o,u,v)=>({x:o.x+Math.cos(o.a)*u+Math.sin(o.a)*v,z:o.z-Math.sin(o.a)*u+Math.cos(o.a)*v});
  const free=p=>!w.hit(p.x,p.z,0,false);
  expect(free(local(stop,0,-.52))).toBe(false);
  for(let i=.033;i<2.6;i+=.102)expect(free(local(stop,0,i))).toBe(true);
  const stair=detail.stairs.find(near);
  expect(stair.profile.map(t=>t[1])).toEqual([0,.615,.615,0]);
  const base=w.ground(...stair.anchor);
  for(let i=0;i<=10.52;i+=.084){
    const p=local(stair,-.61,i);
    expect(free(p)).toBe(true);
    expect(w.travelHeight(p)-base).toBeCloseTo(.615*Math.min(1,i/1.381,(10.52-i)/1.381),2);
  }
  expect(free(local(stair,-1.29,5.26))).toBe(false);
});

test('За объездной. Мочалина без бордюра, стоянка и доступный павильон «Титовка»', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const way=w.segments.filter(s=>s.id===1004345731);
  expect(way.reduce((n,s)=>n+s.d,0)).toBeCloseTo(783.834,2);
  expect(way.every(s=>s.openVerge&&s.width===5.8)).toBe(true);
  for(const [house,front,tit] of [[-544,1,'wineVerge'],[-548,1,'blueLedges'],[-556,1,'chocolateBand'],
    [-566,3,'looseBlock'],[-568,1,'noticeWall'],[-570,1,'forestLoft']])
    expect(detail.buildings.get(house)).toMatchObject({front,tit});
  expect(detail.buildings.get(-566).floors).toBe(2);
  for(const s of way.slice(0,6)){
    for(let i=0;i<s.d;i+=.337)for(const d of [-1,1]){
      expect(w.hit(s.x+s.dx*i-s.dz*d*1.21,s.z+s.dz*i+s.dx*d*1.21,
        Math.atan2(s.dx,s.dz)+(d===1?0:Math.PI),true,.138)).toBeFalsy();
    }
  }
  const car=w.placements.find(o=>o.byBanner);
  expect(car.shape).toBe('saloon');
  expect(w.carPlane(car).warp).toBeLessThan(.011);
  expect(w.hit(car.x,car.z,0,false)).toBeTruthy();
  const stop=w.placements.find(o=>o.kind==='titWestSquares');
  const node=w.survey.marks.find(([kind,x,z])=>kind==='bus_stop'&&Math.hypot(x-stop.x,z-stop.z)<.03);
  expect(node[3]).toBe('Титовка');
  expect(w.areaName(stop.x,stop.z)).toBe('Остановка «Титовка»');
  const local=(u,v)=>[stop.x+Math.cos(stop.a)*u+Math.sin(stop.a)*v,
    stop.z-Math.sin(stop.a)*u+Math.cos(stop.a)*v];
  const base=w.ground(stop.x,stop.z);
  for(let i=-.81;i<3.96;i+=.121)for(const x of [-1.5,0,1.51]){
    const p=local(x,i);
    expect(w.hit(...p,0,false,.042)).toBeFalsy();
    expect(w.ground(...p)).toBeCloseTo(base,3);
  }
  for(const [x,z] of [[-2.576,1.33],[-2.228,0],[.27,-1.516],[2.414,.2],[2.671,1.25]])
    expect(w.hit(...local(x,z),0,false)).toBeTruthy();
});

test('Мочалина, 81. Стоянки, ограда и боковая коляска в воротах и под переходом', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  expect(detail.buildings.get(-586)).toMatchObject({front:3,tit:'tripleVent'});
  const p=point(1065.78,13.186),way=w.nearest(...p).s;
  expect(w.numberAt(...p,a,way)).toBe('81');
  expect(w.numberAt(...p,a+Math.PI,way)).not.toBe('81');
  for(const [x,z,flag] of [[1086.529,19.015,'plumbingVan'],[1111.998,2.077,'spareCover'],[1123.227,4.744,'smallHatch']]){
    const [u,v]=point(x,z);
    const car=w.placements.find(o=>o[flag]&&Math.hypot(u-o.x,v-o.z)<.02);
    expect(car).toBeTruthy();
    expect(w.carPlane(car).warp).toBeLessThan(.011);
    expect(w.hit(u,v,0,false)).toBeTruthy();
  }
  for(const [x,z] of [[1091.4,22.341],[1095.35,22.43],[1076.405,21.5],[1083,21.88]]){
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  }
  // The path describes the bike, not the combined envelope. When returning,
  // keep the sidecar over the same ground on the other side of the rider.
  const drives=[[1097.248,17.74,1102.716,43.27,.51],[1090.012,42.128,1088.86,53.151,.181],
    [1071.465,37.971,1073.439,16.56,.51],[1055.872,36.033,1058.037,15.48,.51]];
  for(const [x,z,u,v,margin] of drives)for(const reverse of [false,true])for(const offset of [-margin,0,margin]){
    const dx=offset+(reverse?Math.sign(z-v)*.667:0);
    const [start,end]=[point(x+dx,z),point(u+dx,v)];
    const [[sx,sz],[tx,tz]]=reverse?[end,start]:[start,end];
    const rider={x:sx,z:sz,a:Math.atan2(tx-sx,tz-sz),ride:true};
    for(let i=0;i<=140;i++){
      const t=i/140;
      expect(w.hit(sx+(tx-sx)*t,sz+(tz-sz)*t,rider.a,true,.12)).toBeFalsy();
    }
    w.advance(rider,tx-sx,tz-sz);
    expect(Math.hypot(tx-rider.x,tz-rider.z)).toBeLessThan(.003);
  }
});

// When turned around the wheels and sidecar swap sides. Use the same
// 1.72 m envelope on the lane, with its two offsets, 1.30 and 0.42 m.
// After driving each line, back out along it with the steering unchanged.
function checkGardenDrives(w,point,drives){
  for(const [x,z,u,v,margin] of drives)for(const reverse of [false,true])for(const offset of [-margin,0,margin]){
    const dx=offset+(reverse?Math.sign(z-v)*.88:0);
    const [start,end]=[point(x+dx,z),point(u+dx,v)];
    const [[sx,sz],[tx,tz]]=reverse?[end,start]:[start,end];
    const rider={x:sx,z:sz,a:Math.atan2(tx-sx,tz-sz),ride:true};
    for(let i=0;i<=140;i++){
      const t=i/140;
      const hit=w.hit(sx+(tx-sx)*t,sz+(tz-sz)*t,rider.a,true,.12);
      if(hit)throw new Error(`Въезд ${x}, ${z}, смещение ${dx}, шаг ${i} — ${hit.kind}`);
    }
    w.advance(rider,tx-sx,tz-sz);
    expect(Math.hypot(tx-rider.x,tz-rider.z)).toBeLessThan(.003);
    w.advance(rider,sx-tx,sz-tz);
    expect(Math.hypot(sx-rider.x,sz-rider.z)).toBeLessThan(.003);
  }
}

test('Мочалина, 172. Заезды между шинами, под навес и к воротам в обе стороны', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  const site=point(1187,42);
  const pallets=w.placements.filter(o=>o.kind==='titWestBlocks'&&Math.hypot(o.x-site[0],o.z-site[1])<7);
  expect(pallets.map(o=>o.count)).toEqual([2,1,1,2,1,1]);
  for(const stack of pallets)expect(w.hit(stack.x,stack.z,0,false).kind).toBe('rail');
  expect(detail.buildings.get(-598)).toMatchObject({front:1,tit:'ochrePipes'});
  const p=point(1157.997,18.936),way=w.nearest(...p).s;
  expect(w.numberAt(...p,a+Math.PI,way)).toBe('172');
  expect(w.numberAt(...p,a,way)).not.toBe('172');
  for(const [x,z,flag] of [[1197.417,18.783,'byTyres'],[1202.047,17.793,'roundBack'],[1160.541,44.627,'orchardSide']]){
    const [u,v]=point(x,z);
    const car=w.placements.find(o=>o[flag]&&Math.hypot(u-o.x,v-o.z)<.02);
    expect(car).toBeTruthy();
    expect(w.carPlane(car).warp).toBeLessThan(.011);
    expect(w.hit(u,v,0,false)).toBeTruthy();
  }
  for(const [x,z] of [[1141.488,10.813],[1162.634,6.685],[1166.959,6.669],[1199.154,11.826],[1199.724,42.381]]){
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  }
  const drives=[
    [1163.543,22.424,1164.221,6.052,0.523],
    [1198.113,31.42,1198.263,51.58,0.135],
    [1177.733,28.021,1180.91,48.842,0.337],
    [1170.764,29.073,1176.127,48.393,0.542],
    [1178.174,24.328,1178.701,8.107,0.546],
    [1147.116,18.963,1146.152,5.374,0.284],
    [1205.696,33.487,1202.803,43.014,0.436],
    [1192.744,24.561,1193.702,10.914,0.415]
  ];
  checkGardenDrives(w,point,drives);
});

test('Мочалина, 97 и 184. Калитки, проезд мимо седанов и опоры для лозы', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  const p=point(1233.418,38.72),t=point(1265.46,42.5),way=w.nearest(...p).s;
  expect(w.numberAt(...p,a,way)).toBe('97');
  expect(w.numberAt(...t,a+Math.PI,way)).toBe('184');
  expect(detail.buildings.get(-633)).toMatchObject({front:3,tit:'blueLoggia'});
  expect(detail.buildings.get(-628)).toMatchObject({front:1,tit:'creamLintels'});
  const cars=w.placements.filter(o=>o.vineYard);
  expect(cars).toHaveLength(8);
  expect(cars.filter(o=>o.vineSedan)).toHaveLength(2);
  for(const o of cars){
    expect(w.carPlane(o).warp).toBeLessThan(.011);
    expect(w.hit(o.x,o.z,0,false)).toBeTruthy();
  }
  for(const [x,z] of [[1233.541,47.253],[1265.568,30.526],[1221.856,27.031],[1224.192,48.119],[1230.81,49.286],
    [1273.001,49.95],[1270.721,60.639]]){
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  }
  expect(w.hit(...point(1227.501,48.742),0,false)).toBeFalsy();
  // Include both tracks around the parked silver saloon, the line
  // past the garden wall and the shoulders either side of the pump.
  const drives=[
    [1235.013,36.662,1240.13,21.161,0.3],
    [1237.395,41.14,1239.661,52.8,0.47],
    [1264.827,42.81,1265.262,32.477,0.371],
    [1254.878,40.427,1258.661,50.103,0.341],
    [1249.391,41.086,1247.232,55.139,0.181],
    [1233.848,39.717,1233.298,45.248,0.433],
    [1243.682,40.448,1244.278,64.673,0.129],
    [1221.89,34.347,1219.471,46.116,0.295],
    [1291.173,43.193,1290.616,31.185,0.224],
    [1239.922,34.99,1242.605,14.334,0.26],
    [1224.112,35.077,1223.028,20.44,0.28]
  ];
  checkGardenDrives(w,point,drives);
});

test('Мочалина, 103. Сквозная колея на Нежуры и дворы по обеим сторонам', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  const p=point(1299.821,45.911),way=w.nearest(...p).s;
  expect(w.numberAt(...p,a,way)).toBe('103');
  const track=w.segments.filter(s=>s.id===231218932);
  expect(track.length).toBeGreaterThan(0);
  expect(track.every(s=>s.level===3&&s.width===3.14)).toBe(true);
  for(const id of [1004345731,231218928]){
    const touching=w.segments.filter(s=>s.id===id).some(s=>track.some(t=>
      [[s.x,s.z],[s.X,s.Z]].some(([x,z])=>(x===t.x&&z===t.z)||(x===t.X&&z===t.Z))));
    expect(touching).toBe(true);
  }
  expect(detail.buildings.get(-650)).toMatchObject({front:3,tit:'redCourses'});
  expect(detail.buildings.get(-665)).toMatchObject({front:3,tit:'emeraldCrown'});
  expect(detail.buildings.get(-669)).toMatchObject({front:1,tit:'blueLintel'});
  const cars=w.placements.filter(o=>o.linkRow);
  expect(cars).toHaveLength(2);
  for(const o of cars){
    expect(w.carPlane(o).warp).toBeLessThan(.011);
    expect(w.hit(o.x,o.z,0,false)).toBeTruthy();
  }
  for(const [x,z] of [[1309.704,55.623],[1290.468,54.245],[1321.61,54.324],
    [1332.957,39.336],[1310.616,36.39],[1331.883,56.894]]){
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  }
  expect(w.hit(...point(1329,58.432),0,false)).toBeFalsy();
  checkGardenDrives(w,point,[
    [1336.66,49.06,1321.78,155.18,0.431],
    [1295.854,45.34,1294.216,58.646,0.214],
    [1290.854,45.106,1290.247,52.142,0.3],
    [1309.424,45.982,1309.056,53.42,0.451],
    [1315.351,46.725,1314.611,55.879,0.287],
    [1329.652,48.555,1329.214,57.44,0.264],
    [1316.914,47.73,1318.037,31.152,0.167],
    [1334.94,49.211,1336.42,37.83,0.267],
    [1293.491,43.014,1295.413,29.241,0.129]
  ]);
});

test('Мочалина, 109 и 202. Арки, грузовик и подъезды с двух сторон', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  for(const [x,z,facing,n] of [[1371,54,a,'109'],[1397.91,56.021,a+Math.PI,'202']]){
    const p=point(x,z);
    expect(w.numberAt(...p,facing,w.nearest(...p).s)).toBe(n);
  }
  expect(detail.buildings.get(-683)).toMatchObject({front:3,tit:'glazedTriangle'});
  expect(detail.buildings.get(-688)).toMatchObject({front:3,brickShell:true,floors:2});
  expect(detail.buildings.get(-697)).toMatchObject({front:1,tit:'home202'});
  const cars=w.placements.filter(o=>o.arcadeRow);
  expect(cars).toHaveLength(2);
  expect(cars.find(o=>o.branchTruck)).toMatchObject({axles:[-1.88,1.925],shape:'flatbed'});
  for(const o of cars){
    expect(w.carPlane(o).warp).toBeLessThan(.011);
    expect(w.hit(o.x,o.z,0,false)).toBeTruthy();
  }
  for(const [x,z] of [[1358.568,56.503],[1368.54,57.508],[1375.012,59.357],
    [1399.54,60.31],[1397.541,42.421],[1413.223,62.308],[1401.661,40.873]]){
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  }
  for(const [x,z] of [[1369.817,56.389],[1381.387,59.023],[1396.405,61.116]])
    expect(w.hit(...point(x,z),0,false)).toBeFalsy();
  expect(w.hit(...point(1408.032,49.057),0,false)?.kind).toBe('rail');
  // The diagonal at the end runs between a gate and the parked truck.
  checkGardenDrives(w,point,[
    [1377.66,51.999,1377.33,57.91,0.261],
    [1358.625,51.49,1358.387,54.926,0.352],
    [1382.221,54.513,1381.491,60.386,0.24],
    [1394.91,55.991,1394.01,60.042,0.279],
    [1399.019,56.766,1398.023,62.648,0.209],
    [1413.966,57.708,1413.536,60.691,0.3],
    [1352.974,51.112,1356.381,40.198,0.245],
    [1372.38,53.617,1375.858,39.992,0.223],
    [1401.864,56.897,1403.546,42.218,0.311],
    [1418.056,58.541,1418.223,43.583,0.295],
    [1384.716,55.25,1385.693,47.062,0.236],
    [1401.374,56.891,1407.979,40.654,0.159]
  ]);
});

test('Мочалина, белые фронтоны. Крыльцо, три машины и узкий проезд у сетки', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  expect(detail.buildings.get(-702)).toMatchObject({front:3,tit:'fanDoor',floors:2});
  expect(detail.buildings.get(-704)).toMatchObject({front:3,tit:'fanBalcony'});
  expect(detail.buildings.get(-717)).toMatchObject({front:1,tit:'slateHip'});
  const cars=w.placements.filter(o=>o.fanParking);
  expect(cars.map(o=>o.shape).sort()).toEqual(['hatch','jeep','saloon']);
  expect(cars.find(o=>o.highLamps)).toMatchObject({longRoof:true,smallHatch:true});
  for(const o of cars){
    expect(w.carPlane(o).warp).toBeLessThan(.008);
    expect(w.hit(o.x,o.z,0,false)).toBeTruthy();
  }
  for(const [x,z] of [[1446.561,51.103],[1472.821,76.776],[1462.513,68.228],[1459.482,43.285],
    [1481.059,75.511],[1455.882,68.103],[1497.463,77.78]]){
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  }
  const stairs=w.placements.find(o=>o.kind==='shopStairs'&&Math.hypot(o.x-point(1429.5,66.7)[0],o.z-point(1429.5,66.7)[1])<.2);
  expect(stairs.counts).toEqual([8,1]);
  const walker={x:stairs.x,z:stairs.z,a:stairs.a,ride:false},base=w.travelHeight(walker);
  for(let i=1;i<=16;i++){
    const dx=Math.sin(walker.a)*.201,dz=Math.cos(walker.a)*.201;
    expect(w.advance(walker,dx,dz)).toBe(true);
    expect(w.travelHeight(walker)-base).toBeCloseTo(1.282*Math.min(1,.201*i/2.678),2);
  }
  // The fourth track fits between a steel post and the rear of the hatchback.
  checkGardenDrives(w,point,[
    [1421.557,58.89,1420.868,67.53,0.261],
    [1439.812,60.431,1439.041,69.671,0.37],
    [1445.125,61.203,1443.693,69.997,0.289],
    [1457.997,62.119,1457.29,71.349,0.075],
    [1498.681,66.773,1497.421,75.842,0.323],
    [1427.687,59.359,1427.638,40.751,0.191],
    [1451.427,61.62,1448.888,44.893,0.295],
    [1463.361,62.797,1461.951,45.627,0.213],
    [1484.878,65.041,1483.098,49.594,0.298]
  ]);
});

test('Шаг до прилавка не теряется на медленных кадрах и останавливается у кассы', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Общий расчёт времени');
  const js=readFileSync(join(__dirname,'../src/city.js'),'utf8');
  const walk=vm.compileFunction(js+'\nreturn advanceShopWalk')();
  for(const time of [0,.013,.087,.1,.2,.3,.4,.5,.518,1.08]){
    const steps=[];
    walk({assisted:true,step(_,dt){steps.push(dt)}},null,time);
    expect(steps.reduce((a,b)=>a+b,0)).toBeCloseTo(Math.min(time,.5),8);
    expect(steps.every(dt=>dt>.001&&dt<=.1)).toBe(true);
  }
  let n=0;
  walk({get assisted(){return n<2},step(){n++}},null,1);
  expect(n).toBe(2);
});

test('Мочалина, 127. Арка, галерея и второй проезд к Нежурам', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  const p=point(1571,70);
  expect(w.numberAt(...p,a,w.nearest(...p).s)).toBe('127');
  expect(detail.buildings.get(-726)).toMatchObject({front:3,tit:'arch127',floors:2,continuousFront:true});
  const track=w.segments.filter(s=>s.id===231218933);
  expect(track.length).toBeGreaterThan(0);
  expect(track.every(s=>s.level===3&&s.width===3.42)).toBe(true);
  for(const id of [1004345731,231218928]){
    const touching=w.segments.filter(s=>s.id===id).some(s=>track.some(t=>
      [[s.x,s.z],[s.X,s.Z]].some(([x,z])=>(x===t.x&&z===t.z)||(x===t.X&&z===t.Z))));
    expect(touching).toBe(true);
  }
  for(const [x,z] of [[1560.936,75.561],[1556.408,94.991],[1566.148,74.327],
    [1559.791,87.702],[1573.567,77.647],[1558.919,81.041]])
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  for(const [x,z] of [[1578.99,80.198],[1552.7,99.9],[1560.834,74.828],[1564.134,70.282]])
    expect(w.hit(...point(x,z),0,false)).toBeFalsy();
  // Include the complete lane, both flares, the garage and the side gate.
  checkGardenDrives(w,point,[
    [1559.465,69.454,1536.114,185.946,0.259],
    [1581.652,71.021,1579.793,81.934,0.371],
    [1561.846,69.648,1561.49,73.523,0.246],
    [1554.23,86.511,1552.896,96.861,0.249],
    [1551.352,68.621,1557.591,74.452,0.19],
    [1568.33,71.53,1558.633,73.742,0.236]
  ]);
});

test('Мочалина, 218 и 222. Пять окон, качели и арки над лозой', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  for(const [x,z,n] of [[1538,70,'218'],[1561,69,'222']]){
    const p=point(x,z);
    expect(w.numberAt(...p,a+Math.PI,w.nearest(...p).s)).toBe(n);
  }
  expect(detail.buildings.get(-729)).toMatchObject({front:3,tit:'mosaicWall',floors:2});
  expect(detail.buildings.get(-730)).toMatchObject({front:3,tit:'horseVane'});
  expect(detail.buildings.get(-737)).toMatchObject({front:1,tit:'fiveBrows'});
  expect(detail.buildings.get(-742)).toMatchObject({front:1,tit:'highBlocks',floors:2});
  const cars=w.placements.filter(o=>o.roofBasket);
  expect(cars).toHaveLength(1);
  const [hatch]=cars;
  expect(hatch).toMatchObject({shape:'hatch',smallHatch:true,l:4.026,w:1.659});
  expect(w.carPlane(hatch).warp).toBeLessThan(.011);
  expect(w.hit(hatch.x,hatch.z,0,false)?.kind).toBe('car');
  for(const [x,z] of [[1525.611,49.172],[1547.859,48.754],[1556.348,62.374],[1511.782,70.68],
    [1547.204,81.774],[1549.733,82.202],[1545.179,74.332]])
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  for(const [x,z] of [[1545.385,71.98],[1544.344,71.84],[1553.434,82.453],[1548.273,83.142]])
    expect(w.hit(...point(x,z),0,false)).toBeFalsy();
  // Include the gaps right beside the parked car and below the pergola.
  checkGardenDrives(w,point,[
    [1506.55,64.717,1505.973,68.971,0.282],
    [1527.072,66.94,1525.262,77.781,0.272],
    [1545.49,67.52,1545.197,72.36,0.259],
    [1510.44,62.242,1510.984,47.43,0.31],
    [1530,63.231,1528.553,48.22,0.169],
    [1529.991,63.231,1531.375,48.677,0.211],
    [1546.127,64.711,1547.515,51.118,0.209],
    [1563.483,66.042,1564.079,51.228,0.255],
    [1574.333,66.431,1574.675,55.933,0.247],
    [1520.982,65.891,1520.885,70.374,0.312],
    [1548.21,67.007,1548.024,56.276,0.247],
    [1554.208,67.751,1553.221,71.331,0.149],
    [1549.157,80.531,1548.193,86.258,0.139]
  ]);
});

test('Мочалина, 131. Въезд между клумбами и сад со скамейкой', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  const address=point(1610.33,74);
  expect(w.numberAt(...address,a,w.nearest(...address).s)).toBe('131');
  expect(detail.buildings.get(-755)).toMatchObject({front:3,tit:'silverDishes'});
  expect(detail.buildings.get(-757)).toMatchObject({front:3,tit:'pairWedges'});
  expect(detail.buildings.get(-763)).toMatchObject({front:1,tit:'blueTriangle'});
  // At both ends of the street concrete aprons must survive the wrapper
  // which adds tyre marks to gravel drives.
  for(const [x,z] of [[1198.245,42.676],[1239.391,49.772],[1505.96,68.762],[1545.069,72.538],
    [1548.21,83.142],[1580.119,79.136],[1585.211,77.211],[1597.38,78.996],
    [1611.22,81.224],[1623.641,59.132]]){
    const p=point(x,z);
    const cover=w.at(...p).areas.filter(o=>w.inPolygon(...p,o.p)).map(o=>o.kind);
    expect(cover).toContain('pavers');
    expect(cover).not.toContain('gravel');
  }
  for(const [x,z] of [[1585.067,79.371],[1590.118,79.065],[1591.987,77.508],
    [1596.55,80.861],[1598.968,83.727],[1609.781,78.731],[1611.857,82.853],
    [1614.861,82.548],[1617.811,78.621],[1622.234,58.396],[1628.311,59.238]])
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  for(const [x,z] of [[1591.841,78.221],[1618.271,60.441],[1599.863,74.028],[1610.521,80.537]])
    expect(w.hit(...point(x,z),0,false)).toBeFalsy();
  checkGardenDrives(w,point,[
    [1585.992,71.62,1585.509,77.162,0.317],
    [1598.24,73.773,1598.144,78.729,0.238],
    [1611.783,73.951,1611.742,80.389,0.316],
    [1616.199,72.811,1617.375,76.282,0.277],
    [1582.428,70.78,1583.873,57.561,0.181],
    [1592.737,71.289,1595.823,57.438,0.277],
    [1607.822,72.374,1608.926,58.913,0.239],
    [1619.786,72.614,1622.567,60.706,0.284],
    [1584.885,81.709,1584.972,89.41,0.331],
    [1597.318,82.924,1597.394,88.462,0.151],
    [1610.769,84.943,1611.381,93.052,0.287],
    [1614.795,73.561,1614.892,77.478,0.194]
  ]);
});

test('Мочалина, «Лукошко». Три выезда, крыльцо и открытая остановка', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  expect(detail.buildings.get(-773)).toMatchObject({front:1,tit:'cornflower'});
  expect(detail.buildings.get(-776)).toMatchObject({front:1,tit:'oakPortal'});
  expect(detail.buildings.get(-779)).toMatchObject({front:3,tit:'porcelain'});
  expect(detail.buildings.get(-781)).toMatchObject({front:3,tit:'mason'});
  expect(detail.buildings.get(-786)).toMatchObject({lukoshko:true,shop:true});
  // Each mouth must have a shared vertex on the through street. The
  // gravel loop reconnects behind the shelter, not on Shishkina.
  for(const [u,v,expected] of [
    [1635.73,71.14,[866328550,1004345731,1004345731]],
    [1678.67,44.29,[866328546,1004345731,1004345731]],
    [1685.98,37.13,[866328549,866328551,1004345731]],
    [1701.53,91.37,[866328546,866328550,866328550]]
  ]){
    const [x,z]=point(u,v);
    const joint=[...w.points].find(([key])=>{
      const [X,Z]=key.split(',').map(Number);
      return Math.hypot(X-x,Z-z)<.199;
    });
    expect(joint?.[1].map(s=>s.id).sort((a,b)=>a-b)).toEqual(expected);
  }
  for(const [x,z] of [[1636.612,57.513],[1639.171,60.822],[1645.817,61.882],
    [1647.771,60.451],[1651.817,59.779],[1658.431,51.016],[1662.163,48.771],
    [1652.53,84.47],[1636.385,78.272],[1660.909,82.817],[1665.9,80.771],
    [1681.82,86.459],[1679.69,49.781],[1674.57,62.52],[1698.83,41.53]])
    expect(w.hit(...point(x,z),0,false)?.kind).toBe('rail');
  expect(w.hit(...point(1661.78,92.27),0,false)).toBeFalsy();
  checkGardenDrives(w,point,[
    [1636.041,70.834,1636.817,59.648,0.221],
    [1649.671,66.093,1650.381,61.722,0.183],
    [1665.611,56.931,1662.617,50.846,0.29],
    [1636.394,71.063,1636.582,76.729,0.351],
    [1658.677,74.39,1657.11,79.726,0.275],
    [1648.333,67.419,1650.742,73.452,0.378],
    [1658.183,61.018,1660.393,72.835,0.334],
    [1663.27,57.483,1671.078,61.736,0.35],
    [1664.581,55.737,1670.273,67.076,0.251],
    [1678.461,44.732,1684.285,48.821,0.118],
    [1684.238,48.847,1689.824,56.325,0.21],
    [1690.056,57.196,1694.748,66.761,0.218],
    [1668.272,75.412,1676.025,72.485,0.22],
    [1673.24,78.211,1680.208,75.914,0.254],
    [1698.78,86.035,1701.378,91.51,0.299],
    [1685.896,36.996,1682.238,4.267,0.128]
  ]);

  const shift=([u,v,angle],x,z)=>{
    const c=Math.cos(angle),s=Math.sin(angle);
    return point(u+x*c+z*s,v-x*s+z*c);
  };
  const front=[1678.941,54.527,-1.968],stop=[1677.548,68.365,-1.152];
  for(const [frame,x,z,u,v] of [
    [front,5.27,5.44,5.27,.291],[front,6.771,1.554,10.504,1.551],
    [stop,3.54,5.24,3.54,-.54],[stop,1.34,.04,4.87,.04],[stop,2.067,1.77,2.067,-.531]
  ]){
    const [X,Z]=shift(frame,x,z),[U,V]=shift(frame,u,v);
    const walker={x:X,z:Z,a:Math.atan2(U-X,V-Z),ride:false};
    for(let i=0;i<80;i++)w.advance(walker,(U-X)/80,(V-Z)/80,0);
    expect(Math.hypot(U-walker.x,V-walker.z)).toBeLessThan(.003);
    if(frame===front&&x===5.27)
      expect(w.travelHeight(walker)-w.ground(U,V)).toBeCloseTo(.364,2);
  }
  expect(w.hit(...shift(front,5.37,-.29),0,false)?.kind).toBe('house');
  for(const [frame,x,z] of [[front,4.18,.66],[stop,.868,.151],[stop,3,-1.112],
    [stop,5.476,.151],[stop,6.59,.316]])
    expect(w.hit(...shift(frame,x,z),0,false)?.kind).toBe('rail');
});

test('Мочалина за переездом. Общий настил, развилка у бора и концы дорог 2013 года', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  // The track crosses the through road, but is not a drivable turn.
  // The service branch and its track share only the junction by the wood.
  const deck=w.levelCrossings.filter(o=>o.road.id===866328551);
  expect(deck).toHaveLength(1);
  expect(deck[0]).toMatchObject({kind:'rail_crossing',foot:false,track:{id:474201707}});
  expect(deck[0].half).toBeGreaterThan(2.7);
  for(const [u,v,expected] of [
    [1740.3,.5,[866328551,866328551]],
    [1771.33,-7.27,[231217073,255254162,866328551]],
    [1833.2,196.5,[231217073,231217073,231217074]],
    [2245.8,458.7,[231217073]],[1673.1,628.6,[231217074]]
  ]){
    const [x,z]=point(u,v);
    const joint=[...w.points].find(([key])=>{
      const [X,Z]=key.split(',').map(Number);
      return Math.hypot(X-x,Z-z)<.15;
    });
    expect(joint?.[1].map(s=>s.id).sort((a,b)=>a-b)).toEqual(expected);
  }
  const both=detail.props.filter(p=>p.kind==='titWestCrossLight');
  expect(both.map(o=>o.first).sort()).toEqual([false,true]);
  for(const o of both)expect(w.hit(o.x,o.z,0,false)?.kind).toBe('rail');
  const shoulder=detail.props.filter(p=>p.bootLip||p.pineHatch);
  expect(shoulder).toHaveLength(2);
  expect(Math.cos(shoulder[0].a-shoulder[1].a)).toBeLessThan(-.81);
  for(const p of shoulder)expect(w.carPlane(p).warp).toBeLessThan(.02);
  expect(detail.props.filter(p=>p.kind==='titWestForestBoard')).toHaveLength(2);
  const road=w.segments.filter(k=>[866328551,231217073,231217074,255254162].includes(k.id));
  const run=road.reduce((length,link)=>length+link.d,0);
  expect(run).toBeGreaterThan(1950);
  let steepest=0;
  for(const b of road){
    let h=w.surface(b.x,b.z);
    const count=Math.ceil(b.d/.5);
    for(let i=1;i<=count;i++){
      const t=b.d*i/count;
      const H=w.surface(b.x+b.dx*t,b.z+b.dz*t);
      steepest=Math.max(steepest,Math.abs((H-h)*count/b.d));h=H;
    }
    for(const dir of [-1,1]){
      const at=t=>w.lanePoint(b,dir===1?t:b.d-t,dir);
      const rider={...at(0),ride:true};
      for(let i=1;i<=count;i++){
        const end=at(b.d*i/count);
        w.advance(rider,end.x-rider.x,end.z-rider.z,0);
        if(Math.hypot(rider.x-end.x,rider.z-end.z)>.035)
          throw new Error(`Проезд у бора ${b.id}, направление ${dir}, шаг ${i}`);
      }
    }
  }
  expect(steepest).toBeLessThan(.11);
  const crest=w.surface(deck[0].x,deck[0].z);
  expect(crest-w.surface(...point(1686,37.13))).toBeGreaterThan(3.9);
  expect(crest-w.surface(...point(1771.33,-7.27))).toBeGreaterThan(1.48);
});

test('Бор. Две стоянки на развилке, открытый поворот и шлагбаумы на просеках', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const spur=w.segments.find(s=>s.id===230625199);
  const links=w.points.get([spur.x,spur.z].join(','));
  expect(links.map(s=>s.id).sort()).toEqual([230625199,255254162,255254162]);
  expect(spur.width).toBeCloseTo(3.04);
  const parked=detail.props.filter(p=>p.pineSedan);
  expect(parked.map(p=>p.pineSedan).sort()).toEqual(['graphite','silver']);
  for(const p of parked){
    expect(w.carPlane(p).warp).toBeLessThan(.02);
    expect(w.hit(p.x,p.z,0,false)?.kind).toBe('car');
  }
  const arms=detail.props.filter(o=>o.kind==='titWestGroveBarrier');
  expect(arms).toHaveLength(2);
  for(const arm of arms)expect(w.hit(arm.x,arm.z,0,false)?.kind).toBe('rail');
  expect(detail.props.filter(o=>o.kind==='titWestGroveHydrant')).toHaveLength(1);
  // Arc between the two kerb tangents. Use the actual asymmetric outfit
  // hull and rotate it continuously in both directions through the turn.
  const approach=w.segments.find(s=>s.id===255254162&&s.X===spur.x&&s.Z===spur.z);
  for(const dir of [1,-1]){
    let p;
    for(let i=0;i<=80;i++){
      const t=dir>0?i/80:1-i/80,u=1-t;
      const dx=u*approach.dx+t*spur.dx,dz=u*approach.dz+t*spur.dz;
      const a=Math.atan2(dir*dx,dir*dz);
      const x=spur.x+6*(t*t*spur.dx-u*u*approach.dx)+.445*Math.cos(a);
      const z=spur.z+6*(t*t*spur.dz-u*u*approach.dz)-.445*Math.sin(a);
      if(!p){p={x,z,a,ride:true};continue}
      const angle=Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a));
      if(!w.advance(p,x-p.x,z-p.z,angle)||Math.hypot(p.x-x,p.z-z)>.002||Math.cos(p.a-a)<.999999)
        throw new Error(`Поворот в бору, направление ${dir}, шаг ${i}`);
    }
  }
  for(const dir of [1,-1]){
    let h,p;
    for(let i=0,n=Math.ceil(spur.d*2);i<=n;i++){
      const q=w.lanePoint(spur,spur.d*(dir>0?i:n-i)/n,dir);
      const height=w.surface(q.x,q.z);
      if(i&&Math.abs(height-h)>.033)throw new Error(`Аномальный уклон на шаге ${i}`);
      if(p&&(!w.advance(p,q.x-p.x,q.z-p.z,0)||Math.hypot(p.x-q.x,p.z-q.z)>.002))
        throw new Error(`Проезд в бору, направление ${dir}, шаг ${i}`);
      if(!p)p={...q,ride:true};
      h=height;
    }
  }
});

test('Бор. Стоянка за просекой, узкая канава и стык двух сеток рельефа', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel();
  const spur=w.segments.find(s=>s.id===230625199);
  const local=(t,v)=>[spur.x+t*spur.dx-v*spur.dz,spur.z+t*spur.dz+v*spur.dx];
  const height=(t,v)=>w.surface(...local(t,v));
  const hatch=detail.props.filter(p=>p.samara);
  expect(hatch).toHaveLength(1);
  const car=hatch[0];
  expect(Math.hypot(car.x-local(395.34,-3.14)[0],car.z-local(395.34,-3.14)[1])).toBeLessThan(.02);
  expect(w.carPlane(car).warp).toBeLessThan(.01);
  expect(w.hit(car.x,car.z,0,false)?.kind).toBe('car');
  const rail=detail.props.find(p=>p.kind==='titWestSpurRail');
  expect(w.hit(rail.x,rail.z,0,false)?.kind).toBe('rail');
  expect(height(476,-5)-height(476,0)).toBeGreaterThan(.82);
  expect(height(476,0)-height(476,11)).toBeGreaterThan(1.23);
  expect(height(449,-5)-height(449,0)).toBeLessThan(.1);
  expect(Math.abs(height(476,1)-height(476,-1))).toBeLessThan(.022);
  const grid=w.fineGrid(...local(476,-4));
  expect(grid.pitch).toBe(1);
  const delta=.0001;
  let jump=0;
  for(let x=grid.x;x<=grid.X;x+=.5)for(const z of [grid.z,grid.Z]){
    jump=Math.max(jump,Math.abs(w.surface(x,z-delta)-w.surface(x,z+delta)));
  }
  for(let z=grid.z;z<=grid.Z;z+=.5)for(const x of [grid.x,grid.X]){
    jump=Math.max(jump,Math.abs(w.surface(x-delta,z)-w.surface(x+delta,z)));
  }
  expect(jump).toBeLessThan(.001);
  for(const t of [439,444,456,469,483,491]){
    for(let i=-32;i<32;i++){
      const [x,z]=local(t,i*.25);
      if(Math.abs(w.travelHeight({x,z})-w.surface(x,z))>.001)throw new Error('Высота у откоса '+t);
    }
  }
});

test('Бор. Асфальт к базе, старая дорога прямо и поворот «Урала» в обе стороны', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel();
  const approach=w.segments.find(s=>s.id===230625199);
  const road=w.segments.find(s=>s.id===230625198);
  const track=w.segments.find(s=>s.id===311490650);
  expect(w.points.get([road.x,road.z].join(',')).map(s=>s.id).sort()).toEqual([230625198,230625199,311490650]);
  expect(road.width).toBeCloseTo(3.17);
  expect(road.d).toBeCloseTo(292.99,1);
  expect(approach.dx*track.dx+approach.dz*track.dz).toBeGreaterThan(.99);
  const classic=detail.props.find(p=>p.pineClassic);
  expect(w.carPlane(classic).warp).toBeLessThan(.02);
  expect(w.hit(classic.x,classic.z,0,false)?.kind).toBe('car');
  const phi=Math.acos(approach.dx*road.dx+approach.dz*road.dz);
  expect(phi*180/Math.PI).toBeCloseTo(61.96,0);
  // Follow the centre of the painted arc. Include the offset of the
  // sidecar and the rotation including a complete reverse journey.
  const R=12.4,start=-R*Math.tan(phi/2);
  for(const dir of [1,-1]){
    let p;
    for(let i=0;i<=120;i++){
      const t=phi*(dir>0?i:120-i)/120,c=Math.cos(t),s=Math.sin(t);
      const u=start+R*s,v=R*(1-c);
      const a=Math.atan2(dir*(approach.dx*c-approach.dz*s),dir*(approach.dz*c+approach.dx*s));
      const x=road.x+approach.dx*u-approach.dz*v+.445*Math.cos(a);
      const z=road.z+approach.dz*u+approach.dx*v-.445*Math.sin(a);
      if(!p){p={x,z,a,ride:true};continue}
      const angle=Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a));
      if(!w.advance(p,x-p.x,z-p.z,angle)||Math.hypot(p.x-x,p.z-z)>.002||Math.cos(p.a-a)<.999999)
        throw new Error(`Уход вправо у базы, направление ${dir}, шаг ${i}`);
    }
    for(const lane of [road,track]){
      let h,last;
      for(let i=0,n=Math.ceil(lane.d*2);i<=n;i++){
        const q=w.lanePoint(lane,lane.d*(dir>0?i:n-i)/n,dir);
        const y=w.surface(q.x,q.z);
        if(i&&Math.abs(y-h)>.043)throw new Error(`Скачок высоты на ${lane.id}, шаг ${i}`);
        if(last&&(!w.advance(last,q.x-last.x,q.z-last.z,0)||Math.hypot(last.x-q.x,last.z-q.z)>.002))
          throw new Error(`Проезд у базы по ${lane.id}, направление ${dir}, шаг ${i}`);
        if(!last)last={...q,ride:true};
        h=y;
      }
    }
  }
});

test('Бор. Створка у «Нежеголи» сдвинута, ворота и парковка проезжаются в обе стороны', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel();
  const road=w.segments.find(s=>s.id===230625198);
  const pos=(t,v=0)=>({x:road.x+t*road.dx-road.dz*v,z:road.z+t*road.dz+road.dx*v});
  for(const suffix of ['Lodge','Slide','Limit']){
    const prop=detail.props.find(p=>p.kind==='titWestSpur'+suffix);
    expect(w.hit(prop.x,prop.z,.015,false)?.kind).toBe('rail');
  }
  expect(detail.props.filter(p=>p.camp&&p.kind==='car')).toHaveLength(5);
  for(const prop of detail.props.filter(p=>p.camp)){
    expect(w.hit(prop.x,prop.z,0,false)?.kind).toBe('car');
    expect(w.carPlane(prop).warp).toBeLessThan(.02);
  }
  for(const dir of [1,-1])for(const offset of [-1,0,1.05]){
    const a=Math.atan2(dir*road.dx,dir*road.dz);
    const from=dir===1?288:316;
    const player={...pos(from,offset),a,ride:true};
    for(let i=1;i<=112;i++){
      const target=pos(from+i*dir*.25,offset);
      if(!w.advance(player,target.x-player.x,target.z-player.z,0)||
         Math.hypot(player.x-target.x,player.z-target.z)>.002)
        throw new Error(`Уход от оси ворот, направление ${dir}, смещение ${offset}, шаг ${i}`);
    }
  }
});

const reversePineRoad=path=>path.slice().reverse().map(({x,z,X,Z,dx,dz,d})=>({x:X,z:Z,X:x,Z:z,dx:-dx,dz:-dz,d}));
function drivePineRoad(w,path,offset=.445){
  let p;
  const go=(u,v,dx,dz)=>{
    const a=Math.atan2(dx,dz),x=u+offset*Math.cos(a),z=v-offset*Math.sin(a);
    if(!p){p={x,z,a,ride:true};return}
    const angle=Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a));
    if(!w.advance(p,x-p.x,z-p.z,angle)||Math.hypot(p.x-x,p.z-z)>.002||Math.cos(p.a-a)<.999999)
      throw new Error(`Застревание на лесной дороге в точке ${x}, ${z}`);
  };
  let from=0;
  for(let i=0;i<path.length;i++){
    const s=path[i],n=path[i+1];
    if(n)expect([s.X,s.Z]).toEqual([n.x,n.z]);
    const cut=n?Math.min(s.d*.45,n.d*.45,5.33):0;
    const end=s.d-cut,count=Math.ceil((end-from)*3);
    for(let j=0;j<=count;j++){
      const d=from+(end-from)*j/count;
      go(s.x+s.dx*d,s.z+s.dz*d,s.dx,s.dz);
    }
    if(!n)break;
    for(let j=1;j<=40;j++){
      const a=j/40,b=1-a;
      go(s.X+(n.dx*a*a-s.dx*b*b)*cut,s.Z+(n.dz*a*a-s.dz*b*b)*cut,
        n.dx*a+s.dx*b,n.dz*a+s.dz*b);
    }
    from=cut;
  }
}

test('Ленина. Три съезда у «Агроснаба», касса, цистерна и дверь седана', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel();
  const way=id=>w.segments.filter(s=>s.id===id);
  const road=way(44948984),gate=way(1004292898),loop=way(1004292899),yard=way(1004292900);
  const end=path=>path.at(-1).atStart+path.at(-1).d;
  expect(end(gate)).toBeCloseTo(56.634,2);
  expect(end(loop)).toBeCloseTo(143.944,2);
  expect(end(yard)).toBeCloseTo(344.51,2);
  expect([road,gate,loop,yard].map(path=>path[0].width)).toEqual([7.3,3.8,3.8,3.8]);
  const pos=(a,b)=>a.findIndex(s=>s.x===b.x&&s.z===b.z);
  const first=pos(road,reversePineRoad(gate)[0]),second=pos(road,loop[0]);
  const third=pos(road,reversePineRoad(loop)[0]),branch=pos(loop,yard[0]);
  expect([first,second,third].map(i=>Math.round(road[i].atStart))).toEqual([165,180,226]);
  expect(loop[branch].atStart).toBeCloseTo(61.54,1);
  // Ride through both branches. The final cross track to the other
  // side of the rails must remain a footpath.
  for(const path of [road.slice(0,third+2),road.slice(0,first).concat(reversePineRoad(gate)),
    road.slice(0,second).concat(loop,road.slice(third,third+2)),
    loop.slice(0,branch).concat(yard),reversePineRoad(loop.slice(branch)).concat(yard)]){
    drivePineRoad(w,path);
    drivePineRoad(w,reversePineRoad(path));
  }
  const foot=way(849577925);
  expect(foot.every(s=>s.level===5)).toBe(true);
  expect(end(foot)).toBeCloseTo(45.77,1);
  expect(pos(yard,foot[0])).toBe(1);
  expect(foot.filter(s=>w.levelCrossings.some(k=>k.foot&&k.x===s.x&&k.z===s.z))).toHaveLength(2);
  // Both track beds share a level. No raster step on the footpath.
  let climb=0;
  for(const s of foot){
    const steps=Math.ceil(s.d/.25);
    let last=w.surface(s.x,s.z);
    for(let i=1;i<=steps;i++){
      const t=s.d*i/steps,h=w.surface(s.x+s.dx*t,s.z+s.dz*t);
      climb=Math.max(climb,Math.abs(h-last)*steps/s.d);
      last=h;
    }
  }
  expect(climb).toBeLessThan(.15);
  expect(w.surface(foot[3].x,foot[3].z)-w.surface(foot[0].x,foot[0].z)).toBeGreaterThan(.85);
  const props=detail.props.filter(p=>p.kind.startsWith('agro')&&p.fenceWidth);
  const each=k=>props.filter(p=>p.kind==='agro'+k);
  for(const name of ['Ticket','Pump','Price','Door','Stock','Store','Lodge','Direction','Cabinet','East'])
    expect(each(name)).toHaveLength(1);
  expect(each('Electric')).toHaveLength(4);
  const east=each('East')[0],dir=w.nearest(east.x,east.z);
  expect(dir.s.id).toBe(44948984);
  expect(dir.t+dir.s.atStart).toBeCloseTo(267.77,1);
  expect(dir.s.dx*Math.sin(east.a)+dir.s.dz*Math.cos(east.a)).toBeGreaterThan(.99);
  expect(each('Steel')).toHaveLength(10);
  expect(each('Stack')).toHaveLength(5);
  for(const p of props)expect(w.hit(p.x,p.z,p.a,false)?.kind).toBe('rail');
  // Project the actual corners and side midpoints. A circular bound
  // would incorrectly report a collision with the long warehouse wall.
  const offsets=[-.5,0,.5];
  expect(Math.min(...props.flatMap(p=>offsets.flatMap(t=>offsets.map(b=>{
    const c=Math.cos(p.a),s=Math.sin(p.a);
    const near=w.nearest(p.x+p.step*t*c+p.fenceWidth*b*s,p.z-p.step*t*s+p.fenceWidth*b*c);
    return near?near.dist-near.s.width*.5:Infinity;
  }))))).toBeGreaterThan(.28);
  const cars=detail.props.filter(p=>p.agroPark);
  expect(cars.map(p=>p.shape)).toEqual(['gasTank','classic','hatch','hatch','saloon','saloon','van','gasTank']);
  for(const p of cars){
    expect(w.carPlane(p).warp).toBeLessThan(.013);
    expect(w.hit(p.x,p.z,p.a,false)?.kind).toBe('car');
  }
  const door=each('Door')[0],saloon=cars.find(p=>p.ajar);
  const hinge=(p,u,v)=>[p.x+u*Math.cos(p.a)+v*Math.sin(p.a),p.z-u*Math.sin(p.a)+v*Math.cos(p.a)];
  const [x,z]=hinge(door,-door.step/2,0),[X,Z]=hinge(saloon,.805,.876);
  expect(Math.hypot(X-x,Z-z)).toBeLessThan(.04);
  expect(w.areaName(door.x,door.z)).toBe('Газовая заправка');
  expect(w.areaName(yard[0].X,yard[0].Z)).toBe('«Агроснаб»');
  const inside=each('Steel')[2];
  const [u,v]=hinge(inside,9.197,0);
  expect(w.areaName(u,v)).toBe('Склад под навесом');
  expect(w.hit(u,v,inside.a,true)).toBeFalsy();
  const A=inside.a;
  const lane={x:u-13*Math.sin(A),z:v-13*Math.cos(A),a:A,ride:true};
  for(let i=0;i<130;i++)expect(w.advance(lane,.2*Math.sin(A),.2*Math.cos(A),0)).toBeTruthy();
  expect(Math.hypot(lane.x-u-13*Math.sin(A),lane.z-v-13*Math.cos(A))).toBeLessThan(.011);
});

test('Бор. Две ветви развязки 14К-3, ограждения, выезд к Ленина и лесная колея', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel();
  const way=id=>w.segments.filter(s=>s.id===id);
  const highway=way(1004345736),spur=way(136993565),rise=way(44948983);
  const street=way(44948984).filter(s=>s.atStart<160),track=way(182828132);
  const end=path=>path.at(-1).atStart+path.at(-1).d;
  expect([highway,spur,rise,street,track].map(path=>path[0].width)).toEqual([8,7.3,7.04,7.3,3.26]);
  expect(end(spur)).toBeCloseTo(144.948,2);
  expect(end(rise)).toBeCloseTo(94.637,2);
  expect(end(track)).toBeCloseTo(210.976,2);
  for(const s of [...spur,...rise,...street]){
    expect(s.flags&2).toBe(0);
    expect(s.openVerge).toBe(true);
  }
  const joins=(s,p)=>s.x===p.x&&s.z===p.z;
  const onHighway=highway.findIndex(s=>joins(s,spur[0]));
  const upper=highway.findIndex(s=>s.x===rise.at(-1).X&&s.z===rise.at(-1).Z);
  const driveway=spur.findIndex(s=>s.x===track.at(-1).X&&s.z===track.at(-1).Z);
  expect([onHighway,upper,driveway].every(i=>i>0)).toBe(true);
  expect(w.points.get(street[0].x+','+street[0].z).map(s=>s.id).sort((a,b)=>a-b))
    .toEqual([44948983,44948984,136993565]);
  // The main road, both links and the track form a continuous ride
  // in both directions. The sidecar clears the steel barriers.
  const before=highway.slice(onHighway-1,onHighway),mid=highway.slice(onHighway,upper);
  const after=highway.slice(upper,upper+2),descend=reversePineRoad(rise);
  for(const path of [before.concat(spur,street),reversePineRoad(mid).concat(spur,street),
    mid.concat(descend,street),rise.concat(after),spur.concat(rise),
    before.concat(spur.slice(0,driveway),reversePineRoad(track)),
    track.concat(spur.slice(driveway),street)]){
    drivePineRoad(w,path);
    drivePineRoad(w,reversePineRoad(path));
  }
  for(const path of [spur,rise]){
    drivePineRoad(w,path,-1.342);
    drivePineRoad(w,reversePineRoad(path),-1.342);
  }
  const at=(path,t,b=0)=>{
    const s=path.find(s=>s.atStart+s.d>t)||path.at(-1);
    return [s.x+(t-s.atStart)*s.dx+b*s.dz,s.z+(t-s.atStart)*s.dz-b*s.dx];
  };
  expect(w.areaName(...at(rise,46))).toBe('Подъём на 14К-3');
  expect(w.areaName(...at(spur,103))).toBe('Съезд к Ленина');
  expect(w.areaName(...at(street,24))).toBe('Улица Ленина');
  expect(w.areaName(...at(track,141))).toBe('Проезд в соснах');
  const height=(path,t,b)=>w.surface(...at(path,t,b));
  expect(height(rise,94)-height(rise,1)).toBeGreaterThan(2.84);
  for(const path of [spur,rise,track]){
    let slope=0,roll=0;
    for(let t=1;t<end(path)-1;t+=.413){
      slope=Math.max(slope,Math.abs(height(path,t+.5)-height(path,t-.5)));
      roll=Math.max(roll,Math.abs(height(path,t,1.2)-height(path,t,-1.2))/2.4);
    }
    expect(slope).toBeLessThan(.078);
    expect(roll).toBeLessThan(.05);
  }
  const pieces=detail.props.filter(p=>p.kind.startsWith('pineFork')&&p.fenceWidth);
  const beam=pieces.filter(p=>p.kind==='pineForkRail');
  expect(beam.length).toBeGreaterThan(250);
  expect(pieces.filter(p=>p.kind==='pineForkMarker')).toHaveLength(8);
  expect(pieces.filter(p=>p.kind==='pineForkYield')).toHaveLength(3);
  let min=Infinity;
  for(const p of pieces){
    expect(w.hit(p.x,p.z,0,false)?.kind).toBe('rail');
    for(const k of [-.5,0,.5]){
      const x=p.x+p.step*k*Math.cos(p.a),z=p.z-p.step*k*Math.sin(p.a);
      const n=w.nearest(x,z);
      min=Math.min(min,n.dist-n.s.width*.5-p.fenceWidth*.5);
    }
  }
  expect(min).toBeGreaterThan(.28);
  const cars=detail.props.filter(p=>p.pineForkParking);
  expect(cars).toHaveLength(1);
  const car=cars[0];
  expect(w.carPlane(car).warp).toBeLessThan(.015);
  expect(w.hit(car.x,car.z,0,false)?.kind).toBe('car');
  expect(w.nearest(car.x,car.z).s.id).toBe(182828132);
  expect([-901,-902,-903].map(id=>detail.buildings.get(id).pineYard)).toEqual([1,2,3]);
  const [x,z]=at(track,0),a=Math.atan2(-track[0].dx,-track[0].dz);
  const bike={x,z,a,ride:true};
  for(let k=0;k<64;k++)expect(w.advance(bike,0,0,Math.PI/64)).toBe(true);
  expect(bike.a-a).toBeCloseTo(Math.PI,5);
});

test('Бор. Колея с шестью тропами, выезд на 14К-3 и две стоянки', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel();
  const way=id=>w.segments.filter(s=>s.id===id);
  const trail=way(589776873),highway=way(1004345736);
  const {x,z}=trail[0],pivot=highway.findIndex(s=>s.x===x&&s.z===z);
  expect(highway[pivot].atStart).toBeCloseTo(809.289,2);
  expect(w.points.get([x,z].join(',')).map(s=>s.id).sort((a,b)=>a-b))
    .toEqual([589776873,1004345736,1004345736]);
  expect([trail[0].width,highway[0].width]).toEqual([3,8]);
  expect(trail.at(-1).atStart+trail.at(-1).d).toBeCloseTo(1345.65,1);
  // Footpaths share survey nodes with the track but stay outside the
  // motorable turn graph.
  const paths=trail.flatMap(s=>w.at(s.x,s.z).roads.filter(p=>p.level===5&&
    (p.x===s.x&&p.z===s.z||p.X===s.x&&p.Z===s.z)).map(p=>p.id));
  expect(paths).toEqual([589793970,589776872,804410716,804410709,804410717,804410718]);
  // Start the return run below the far ramp so that the motorbike
  // reaches the bridge deck under its own power in both directions.
  const approach=highway.concat(way(44948981),way(1004292858).slice(0,2));
  for(const list of [approach,approach.slice(0,pivot).concat(trail),
    reversePineRoad(approach.slice(pivot)).concat(trail)])
    for(const route of [list,reversePineRoad(list)])drivePineRoad(w,route);
  for(const [road,lo,hi,limit] of [[trail,13.7,1322.5,.022],[highway,123,1171,.006]]){
    let roll=0,rise=0;
    for(const s of road)for(let t=0;t<s.d;t+=.812){
      if(t+s.atStart<lo||t+s.atStart>hi)continue;
      const y=(a,b)=>w.surface(s.x+(t+a)*s.dx+s.dz*b,s.z+(t+a)*s.dz-s.dx*b);
      roll=Math.max(roll,Math.abs(y(0,-1.2)-y(0,1.2))/2.4);
      rise=Math.max(rise,Math.abs(y(.5,0)-y(-.5,0)));
    }
    expect(roll).toBeLessThan(limit);
    expect(rise).toBeLessThan(.099);
  }
  const cars=detail.props.filter(p=>p.forestParking);
  expect(cars.map(p=>p.forestParking).sort()).toEqual(['hatch','saloon']);
  for(const car of cars){
    expect(w.carPlane(car).warp).toBeLessThan(.01);
    expect(w.hit(car.x,car.z,0,false)?.kind).toBe('car');
  }
  const posts=detail.props.filter(p=>/^pineTrail(Truck|Stop|Basket|Pole)$/.test(p.kind));
  expect(posts.length).toBeGreaterThanOrEqual(9);
  for(const p of posts)expect(w.hit(p.x,p.z,0,false)?.kind).toBe('rail');
  expect(w.areaName(x,z)).toBe('Трасса 14К-3');
  expect(w.areaName(-2590.122,3392.413)).toBe('Трасса 14К-3');
  expect(w.areaName(trail[12].x,trail[12].z)).toBe('Бор у улицы Шишкина');
});

test('Шишкина. Поворот у переезда, лесные тропы, двор и проезд на восток', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Карта одинакова в обоих браузерах');
  const {world:w,detail}=loadModel();
  const way=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.segments.filter(s=>s.x===x&&s.z===z||s.X===x&&s.Z===z)
    .map(s=>s.id).sort((a,b)=>a-b);
  const bend=way(866328549),street=way(446901350),last=street.at(-1),rail=way(866328551);
  expect(links(bend[0].x,bend[0].z)).toEqual([866328549,866328551,1004345731]);
  expect(links(street[0].x,street[0].z)).toEqual([446901350,589776873,866328549]);
  expect(links(last.X,last.Z)).toEqual([446901350,867289124,1004345736,1004345736]);
  const paths=street.flatMap(s=>links(s.x,s.z).filter(n=>n===804410716||n===589776872));
  expect(paths).toEqual([804410716,589776872]);
  for(const id of paths){
    const trail=way(id);
    expect(trail[0].level).toBe(5);
    let slope=0;
    for(const s of trail)for(let t=.5;t<s.d;t+=.5){
      const y=u=>w.surface(s.x+u*s.dx,s.z+u*s.dz);
      slope=Math.max(slope,Math.abs(y(t+.5)-y(t-.5)));
    }
    expect(slope).toBeLessThan(.19);
  }
  expect(bend.at(-1).atStart+bend.at(-1).d).toBeCloseTo(78.73,0);
  expect(last.atStart+last.d).toBeCloseTo(761.61,1);
  expect([bend[0].width,street[0].width]).toEqual([3.56,4.5]);
  // The fork and the west end of Mochalina all share one continuous
  // surface. Test the sidecar through both turns, in both directions.
  const west=way(1004345731).slice(-5),east=way(867289124);
  for(const route of [west.concat(bend,street,east),reversePineRoad(rail.slice(0,2)).concat(bend,street),
    bend.concat(reversePineRoad(way(589776873).slice(-2)))])
    for(const path of [route,reversePineRoad(route)])drivePineRoad(w,path);
  let roll=0,rise=0;
  for(const s of street)for(let t=0;t<s.d;t+=.61){
    if(s.atStart+t<9||s.atStart+t>731)continue;
    const x=s.x+t*s.dx,z=s.z+t*s.dz;
    const y=(a,b)=>w.surface(x+s.dx*a-s.dz*b,z+s.dz*a+s.dx*b);
    roll=Math.max(roll,Math.abs(y(0,-1.6)-y(0,1.6))/3.2);
    rise=Math.max(rise,Math.abs(y(.5,0)-y(-.5,0)));
  }
  expect(roll).toBeLessThan(.012);
  expect(rise).toBeLessThan(.075);
  for(const [id,tit] of [[-777,'chalkEnd'],[-784,'peachLoft'],[-787,'rearWorkshop'],
    [-788,'brickAttic'],[-791,'whiteLoft'],[-795,'silverRoof'],[-798,'greenSlate'],[-799,'stoneWing']])
    expect(detail.buildings.get(id)).toMatchObject({tit,shishkina:true,shape:'gabled'});
  const parts=name=>detail.props.filter(p=>p.kind==='titWestShish'+name);
  expect(parts('Lamp').filter(p=>p.stay)).toHaveLength(1);
  expect(parts('Mesh').some(p=>p.twin)).toBe(true);
  for(const item of [...parts('Sign'),...parts('Lamp'),...parts('Locker')])
    expect(w.hit(item.x,item.z,0,false)?.kind).toBe('rail');
  const a=-2.482894656329236,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>[-2429.301904540591+c*u+s*v,2266.5259479496713-s*u+c*v];
  expect(w.hit(...point(1697.205,119.331),0,false)).toBeFalsy();
  for(const [u,v] of [[1674.855,-.69],[1673.123,-8.7],[1670.513,-24.553],[1682.044,-24.213],
    [1683.779,-23.899],[1698.773,115.601],[1718.73,155.257]])
    expect(w.hit(...point(u,v),0,false)?.kind).toBe('rail');
});

test('Бор. Две ветви у серебристой машины, петля в пойме и возврат через стоянку', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel();
  const way=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.points.get([x,z].join(',')).map(s=>s.id).sort();
  const main=way(311490650),branch=way(301248745),through=way(301248709);
  const tail=branch.at(-1),trunk=main[0],end=main.at(-1);
  expect(links(tail.X,tail.Z)).toEqual([301248745,311490650,311490650]);
  expect(links(through[0].x,through[0].z)).toEqual([301248709,301248745]);
  expect(links(through.at(-1).X,through.at(-1).Z)).toContain(230625198);
  expect(links(end.X,end.Z)).toEqual([311490650,492286207]);
  const car=detail.props.find(p=>p.pineCompact);
  expect(w.hit(car.x,car.z,0,false)?.kind).toBe('car');
  const {warp,dx,dz}=w.carPlane(car);
  expect(warp).toBeLessThan(.011);
  expect(Math.hypot(dx,dz)).toBeGreaterThan(.054);
  const turn=Math.acos(-trunk.dx*tail.dx-trunk.dz*tail.dz);
  expect(turn*180/Math.PI).toBeCloseTo(32.71,1);
  const R=42,start=-R*Math.tan(turn/2);
  for(const dir of [1,-1]){
    let p;
    for(let i=0;i<=150;i++){
      const t=turn*(dir>0?i:150-i)/150,c=Math.cos(t),s=Math.sin(t);
      const u=start+R*s,v=R*(1-c);
      const a=Math.atan2(dir*(trunk.dx*c-trunk.dz*s),dir*(trunk.dz*c+trunk.dx*s));
      const x=tail.X+trunk.dx*u-trunk.dz*v+.445*Math.cos(a);
      const z=tail.Z+trunk.dz*u+trunk.dx*v-.445*Math.sin(a);
      if(!p){p={x,z,a,ride:true};continue}
      const angle=Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a));
      if(!w.advance(p,x-p.x,z-p.z,angle)||Math.hypot(p.x-x,p.z-z)>.002||Math.cos(p.a-a)<.999999)
        throw new Error(`Уход вправо у развилки, направление ${dir}, шаг ${i}`);
    }
  }
  // A continuous lap includes the sharp elbow in the floodplain and the
  // parked cars. Round each corner without jumping from one lane to the next.
  const route=main.slice(0,main.findIndex(s=>s.x===tail.X&&s.z===tail.Z))
    .concat(reversePineRoad(branch),through,reversePineRoad(way(230625198)));
  expect([route[0].x,route[0].z]).toEqual([route.at(-1).X,route.at(-1).Z]);
  drivePineRoad(w,route);drivePineRoad(w,reversePineRoad(route));
  for(const [path,length] of [[main,923.92],[branch,576.87],[through,540.88]]){
    expect(path.at(-1).atStart+path.at(-1).d).toBeCloseTo(length,1);
    for(const dir of [1,-1])for(const lane of path){
      let h,last;
      for(let i=0,n=Math.ceil(lane.d*2);i<=n;i++){
        const q=w.lanePoint(lane,lane.d*(dir>0?i:n-i)/n,dir);
        const y=w.surface(q.x,q.z);
        if(i&&Math.abs(y-h)>.068)throw new Error(`Скачок высоты на ${lane.id}, шаг ${i}`);
        if(last&&(!w.advance(last,q.x-last.x,q.z-last.z,0)||Math.hypot(last.x-q.x,last.z-q.z)>.002))
          throw new Error(`Проезд по ${lane.id} от ${lane.atStart}, направление ${dir}, шаг ${i}`);
        if(!last)last={...q,ride:true};
        h=y;
      }
    }
  }
});

test('Бор. Весь периметр каждого пруда горизонтален, за водой остаётся подъём', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const w=loadWorld(),ponds=w.survey.areas.filter(o=>o[2]?.pond);
  expect(ponds.map(p=>p[2].pond).sort((a,b)=>a-b)).toEqual([866328547,1098857474,1098857475,1098858578]);
  for(const [kind,p,{seat}] of ponds){
    expect(kind).toBe('water');
    const [cx,cz,,,,,level]=seat;
    expect(w.surface(cx,cz)).toBeCloseTo(level,4);
    expect(w.hit(cx,cz,0,false)?.kind).toBe('water');
    for(let j=0;j<p.length;j+=2){
      const x=p[j],z=p[j+1],dx=p[(j+2)%p.length]-x,dz=p[(j+3)%p.length]-z;
      for(let i=0,n=Math.ceil(Math.hypot(dx,dz)*2);i<n;i++){
        if(Math.abs(w.surface(x+dx*i/n,z+dz*i/n)-level)>.001)
          throw new Error(`Меняется уровень воды у ${x}, ${z} на шаге ${i}`);
      }
    }
  }
  const route=w.segments.filter(s=>s.id===301248709);
  const foot=route.find(s=>s.atStart>242),gate=route.at(-1);
  expect(w.surface(gate.X,gate.Z)-w.surface(foot.x,foot.z)).toBeGreaterThan(16);
});

test('Бор. Две отдельные развилки, поворот к тополям и круг по просекам', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail}=loadModel(),way=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.points.get([x,z].join(',')).map(s=>s.id).sort();
  const pine=way(255254162),west=way(255254169),first=way(867516432);
  const south=way(600561269),second=way(866328553).filter(s=>s.atStart<865.5);
  const cross=first.at(-1),end=pine.at(-1);
  expect(links(cross.X,cross.Z)).toEqual([255254162,255254162,867516432]);
  expect(links(end.X,end.Z)).toEqual([255254162,255254169,600561269]);
  expect(Math.hypot(end.X-cross.X,end.Z-cross.Z)).toBeCloseTo(6.58,2);
  expect(links(first[0].x,first[0].z)).toEqual([866328553,867516432]);
  expect(links(second.at(-1).X,second.at(-1).Z)).toEqual([600561269,866328553,866328553]);
  const lane=pine.filter(s=>s.atStart>619);
  expect(lane.every(s=>s.width===3.21)).toBe(true);
  for(const [path,length] of [[pine,1148.93],[west,1110.70],[first,619.26],[south,215.72],[second,865.53]]){
    expect(path.at(-1).atStart+path.at(-1).d).toBeCloseTo(length,1);
    for(const dir of [1,-1])for(const s of path){
      let last;
      for(let j=0,n=Math.ceil(s.d*2);j<=n;j++){
        const u=(dir>0?j:n-j)*s.d/n,{x,z,a}=w.lanePoint(s,u,dir);
        const h=w.surface(x,z);
        if(Math.abs(h-last)>.055||w.hit(x,z,a,true))
          throw new Error(`Обрыв или преграда на ${s.id} в ${u+s.atStart} м, направление ${dir}`);
        last=h;
      }
    }
  }
  const i=lane.findIndex(s=>s.x===cross.X&&s.z===cross.Z);
  const paved=lane.concat(reversePineRoad(west));
  const loop=lane.slice(i).concat(south,reversePineRoad(second),first);
  for(const path of [paved,loop.concat(loop[0]),lane.slice(0,i).concat(reversePineRoad(first))]){
    drivePineRoad(w,path);
    drivePineRoad(w,reversePineRoad(path));
  }
  const parts=name=>detail.props.filter(p=>p.kind==='titWestGroveSouth'+name);
  expect(parts('Marker')).toHaveLength(4);
  expect(parts('Warning')).toHaveLength(1);
  expect(parts('Twist')).toHaveLength(6);
  const cars=detail.props.filter(p=>p.forestPair);
  expect(cars).toHaveLength(2);
  const [a,b]=cars.map(p=>w.nearest(p.x,p.z));
  expect(cars.every(p=>p.longRoof&&p.shape==='wagon')).toBe(true);
  expect([a.s.id,b.s.id]).toEqual([255254169,255254169]);
  expect(Math.cos(cars[0].a-cars[1].a)).toBeLessThan(-.98);
  expect(a.dist-cars[0].w/2).toBeGreaterThan(a.s.width/2);
  expect(b.dist-cars[1].w/2).toBeLessThan(b.s.width/2);
  for(const p of cars)expect(w.hit(p.x,p.z,p.a,false)?.kind).toBe('car');
  const log=parts('Windfall').find(p=>p.roots);
  expect(log.step).toBeGreaterThan(6.5);
  for(const p of [log,...parts('Warning'),...parts('Marker'),...parts('Twist')]){
    expect(w.hit(p.x,p.z,0,false)?.kind).toBe('rail');
    expect(w.nearest(p.x,p.z).dist).toBeGreaterThan(1.7);
  }
});

test('Бор. Подъезд к «Двум рекам» под аркой и отдельная калитка в ограде', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Одни данные для обоих движков');
  const {world:w,detail,riversWalks}=loadModel();
  const way=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.segments.filter(s=>s.x===x&&s.z===z||s.X===x&&s.Z===z).map(s=>s.id).sort();
  const forecourt=way(-166),wicket=way(-167);
  const poplars=way(255254169),turn=forecourt[0];
  const junction=poplars.findIndex(s=>s.x===turn.x&&s.z===turn.z);
  expect(links(turn.x,turn.z)).toEqual([-166,255254169,255254169]);
  expect(links(wicket[0].x,wicket[0].z)).toEqual([-166,-166,-167]);
  expect([turn.width,forecourt.at(-1).width,wicket[0].width]).toEqual([2.98,2.37,1.12]);
  // Use the physical motorcycle and sidecar along the tangent of
  // each bend, including the transition across the old Y junction.
  const approach=reversePineRoad(poplars.slice(junction)).concat(forecourt);
  for(const path of [approach,reversePineRoad(approach)])drivePineRoad(w,path);
  const parts=name=>detail.props.filter(p=>p.kind==='titWestGroveSouthHotel'+name);
  const [mast]=parts('Arch'),[sign]=parts('Direction'),[barrier]=parts('Stop');
  const distance=o=>w.nearest(o.x,o.z,undefined,s=>s.id===-166).dist;
  expect(distance(mast)).toBeCloseTo(2.62,1);
  expect(distance(sign)).toBeGreaterThan(1.63);
  const gate=parts('Gate');
  expect(gate.filter(p=>p.open)).toHaveLength(1);
  expect(gate).toHaveLength(3);
  const feet=wicket[2];
  const p={x:feet.x,z:feet.z,a:Math.atan2(feet.dx,feet.dz),ride:false};
  expect(w.hit(p.x,p.z,p.a,false)).toBeFalsy();
  expect(w.hit(p.x,p.z,p.a,true)?.kind).toBe('rail');
  for(const direction of [wicket,reversePineRoad(wicket)]){
    Object.assign(p,{x:direction[0].x,z:direction[0].z});
    for(const s of direction){
      const n=Math.ceil(s.d*4);
      for(let j=1;j<=n;j++){
        const x=s.x+s.dx*j*s.d/n,z=s.z+s.dz*j*s.d/n;
        if(!w.advance(p,x-p.x,z-p.z,0)||Math.hypot(p.x-x,p.z-z)>.003)
          throw Error('Закрыта калитка между парковкой и дорожкой');
      }
    }
  }
  for(const o of [mast,sign,barrier,...gate,...parts('Cabin')]){
    expect(w.hit(o.x,o.z,0,false)?.kind).toBe('rail');
    expect(distance(o)).toBeGreaterThan(1.6);
  }
  // Three paved paths are pedestrian spurs drawn over the paving,
  // not through lanes in the road graph. Follow their actual vertices.
  expect(riversWalks).toHaveLength(3);
  const point=(u,v)=>({x:-4471.51-.989521*u+.144319*v,z:4294.48-.144319*u-.989521*v});
  for(const path of riversWalks){
    Object.assign(p,point(path[0],path[1]));
    for(let i=2;i<path.length;i+=2){
      const U=path[i-2],V=path[i-1],du=path[i]-U,dv=path[i+1]-V,n=Math.ceil(Math.hypot(du,dv)*3);
      for(let j=1;j<=n;j++){
        const {x,z}=point(U+du*j/n,V+dv*j/n);
        if(!w.advance(p,x-p.x,z-p.z,0)||Math.hypot(p.x-x,p.z-z)>.003)
          throw Error('Преграда на внутренней дорожке «Двух рек»');
      }
    }
  }
  const cars=detail.props.filter(o=>o.hotelBay);
  expect(cars.map(o=>o.shape)).toEqual(['wagon','classic']);
  expect(Math.cos(cars[0].a-cars[1].a)).toBeLessThan(-.88);
  for(const o of cars){
    expect(w.hit(o.x,o.z,o.a,false)?.kind).toBe('car');
    expect(distance(o)).toBeGreaterThan(10);
  }
});

test('Бор. Дорога на юг замыкает петлю, на песчаной развилке расходятся две тропы', ({},testInfo)=>{
  test.skip(testInfo.project.name!=='chrome','Общая геометрия');
  const {world:w,detail}=loadModel();
  const way=id=>w.segments.filter(s=>s.id===id);
  const links=(x,z)=>w.segments.filter(s=>s.x===x&&s.z===z||s.X===x&&s.Z===z).map(s=>s.id).sort();
  const west=way(255254169),tail=way(255265943),loop=way(866328553),cut=way(600561269);
  const spur=way(492286207),fork=way(866328552),walk=way(378280094),south=way(589846123);
  expect(links(tail[0].x,tail[0].z)).toEqual([255254169,255265943]);
  expect(links(tail.at(-1).X,tail.at(-1).Z)).toEqual([255265943,866328553]);
  expect(links(south[0].x,south[0].z)).toEqual([255265943,255265943,589846123]);
  expect(links(fork[0].x,fork[0].z)).toEqual([255254169,255254169,378280094,866328552]);
  expect(links(walk[0].x,walk[0].z)).toEqual([311490650,311490650,378280094]);
  expect(links(spur[0].x,spur[0].z)).toEqual([492286207,866328552]);
  expect(links(spur.at(-1).X,spur.at(-1).Z)).toEqual([311490650,492286207]);
  const start=loop.findIndex(s=>s.x===cut.at(-1).X&&s.z===cut.at(-1).Z);
  const path=reversePineRoad(west).concat(tail,reversePineRoad(loop.slice(start)),reversePineRoad(cut));
  const lap=path.concat(path[0]);
  drivePineRoad(w,lap);drivePineRoad(w,reversePineRoad(lap));
  const extra=way(311490650).slice(-3).concat(reversePineRoad(spur));
  drivePineRoad(w,extra);drivePineRoad(w,reversePineRoad(extra));
  for(const route of [walk,south,fork]){
    for(const s of route){
      expect(s.level).toBe(5);
      for(let i=0,n=Math.ceil(s.d*2);i<=n;i++){
        const x=s.x+s.dx*s.d*i/n,z=s.z+s.dz*s.d*i/n;
        if(w.contact(x,z,.345))throw Error('Закрыта тропа '+s.id);
      }
    }
  }
  // Check that the warning can be read from the mouth, not through
  // the board from behind it.
  for(const key of ['Poster','Red']){
    const panel=detail.props.find(p=>p.kind==='titWestGroveSouthHotel'+key);
    const dx=fork[0].x-panel.x,dz=fork[0].z-panel.z;
    expect((dx*Math.sin(panel.a)+dz*Math.cos(panel.a))/Math.hypot(dx,dz)).toBeGreaterThan(.9);
  }
});
