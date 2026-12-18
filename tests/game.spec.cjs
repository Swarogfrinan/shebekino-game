const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { test: base, expect } = require('@playwright/test');

const standalone = pathToFileURL(path.resolve(__dirname, '../build/shebekino.html')).href;

const test = base.extend({
  game: async ({ page, isMobile }, use, testInfo) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.stack ?? error.message));
    const activate = locator => isMobile ? locator.tap() : locator.click();

    await use({
      async open(url = '/index.html') {
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        await expect(page.locator('html')).toHaveClass(/\bgameReady\b/, { timeout: 60_000 });
        await expect(page.locator('canvas#view')).toBeVisible();
        await expect(page.locator('#failure')).toBeHidden();
        await page.evaluate(() => {
          setEvening(false);
          if (typeof setWeather === 'function') setWeather('clear');
        });
      },

      async place(id, search) {
        await activate(page.locator('#open'));
        const card = page.locator(`[data-place="${id}"]`);
        if (search) {
          const field = page.locator('#placeSearch');
          await field.fill(search.query);
          await field.blur();
          await expect(card).toBeVisible();
          await expect(card.locator('small')).toHaveText(search.address);
          await expect(page.locator('.stop[data-place]:visible')).toHaveCount(1);
        }
        await activate(card);
        await expect(page.locator('dialog[open]')).toHaveCount(0);
      },

      async screenshot(name) {
        const file = testInfo.outputPath(`${name}.png`);
        await page.screenshot({ path: file, animations: 'disabled' });
        await testInfo.attach(name, { path: file, contentType: 'image/png' });
      },
    });

    expect(errors, 'Необработанные ошибки игры').toEqual([]);
  },
});

async function player(page) {
  return page.evaluate(() => ({ x: hero.position.x, z: hero.position.z }));
}

async function walkTo(page, target) {
  // Point the camera at the waypoint. Movement and collisions run through the
  // same W event and frame loop as they do for a player.
  await page.evaluate(({ x, z }) => {
    if (!walkable(x, z)) throw new Error(`Blocked waypoint (${x}, ${z})`);
    yaw = Math.atan2(hero.position.x - x, hero.position.z - z);
    dirty = true;
  }, target);
  await page.keyboard.down('w');
  try {
    // Drive the normal frame loop with a fixed clock while the key is held.
    // The screenshots before and after each walk still use the real renderer.
    await page.evaluate(({ x, z }) => {
      const schedule = window.requestAnimationFrame;
      const render = renderer.render;
      const start = performance.now();
      try {
        window.requestAnimationFrame = () => 0;
        renderer.render = () => {};
        for (let tick = 1; tick <= 900; tick++) {
          if (Math.hypot(hero.position.x - x, hero.position.z - z) < .24) return;
          yaw = Math.atan2(hero.position.x - x, hero.position.z - z);
          frame(start + tick * 32);
        }
        throw new Error(`Walk blocked at (${hero.position.x}, ${hero.position.z}) en route to (${x}, ${z})`);
      } finally {
        // Stop movement in the same frame. A slow render can otherwise advance
        // the character again before Playwright delivers the physical keyup.
        window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyW', key: 'w' }));
        window.requestAnimationFrame = schedule;
        renderer.render = render;
        last = 0;
        lastMobileDraw = -Infinity;
        lastActionScan = -Infinity;
        dirty = true;
      }
    }, target);
  } finally {
    await page.keyboard.up('w');
  }
}

async function expectCafe(page, inside) {
  await page.waitForFunction(expected => inCafe(hero.position.x, hero.position.z) === expected, inside);
  const action = page.locator('#worldAction');
  await expect(action).toBeVisible();
  await expect(action).toHaveAttribute('data-action', 'door-cafe');
  await expect(action).toContainText(inside ? 'Выйти из кафе' : 'Войти в «Добрый дядя»');
}

test('сайт: пройти по тротуару, войти в кафе по E и вернуться', async ({ game, page }) => {
  await game.open();
  await game.place('coffeeStreet');
  await expectCafe(page, false);
  await game.screenshot('cafe-street');

  const entrance = await player(page);
  const sidewalk = await page.evaluate(() => {
    const { x, z } = cafeStreetPoint(2.65);
    return { x, z };
  });
  await walkTo(page, sidewalk);
  const outside = await player(page);
  expect(Math.hypot(outside.x - entrance.x, outside.z - entrance.z)).toBeGreaterThan(.6);
  await walkTo(page, entrance);
  await expectCafe(page, false);

  await page.keyboard.press('KeyE');
  await expectCafe(page, true);
  await game.screenshot('cafe-interior');
  await page.keyboard.press('KeyE');
  await expectCafe(page, false);
  const returned = await player(page);
  expect(Math.hypot(returned.x - entrance.x, returned.z - entrance.z)).toBeLessThan(1.4);
});

test('сайт: найти школу и пройти с тротуара к её ступеням', async ({ game, page }) => {
  await game.open();
  await game.place('artsSchool', {
    query: 'музыкальная Ленина 1',
    address: 'улица Ленина, 1',
  });
  await game.screenshot('school-street');

  const junction = await page.evaluate(() => {
    const stations = [6, 12, 18, 24];
    return stations.every(m => {
      const p = leninAt(m);
      return Math.abs(p.x - leninMouthX) < .02 && Math.abs(p.dx) < .005 &&
        [-.65, 0, .65].every(offset => v34Streets.driveAt(p.x + offset, p.z));
    }) && !v34Streets.driveAt(leninMouthX, 7.3);
  });
  expect(junction, 'Ленина прямо примыкает к Московской и заканчивается на перекрёстке').toBe(true);
  const start = await player(page);
  const entrance = await page.evaluate(() => {
    const { front } = moscowHousesById.get('60236643');
    const behind = doorView(front, 0, -.3);
    if (walkable(behind.x, behind.z)) throw new Error('Можно пройти сквозь фасад школы');
    return doorView(front, -.2, .49);
  });
  await walkTo(page, entrance);
  const atSteps = await player(page);
  expect(Math.hypot(atSteps.x - start.x, atSteps.z - start.z)).toBeGreaterThan(2);
  await expect.poll(() => page.evaluate(() => {
    const p = hero.position;
    const steps = artsSchoolWalkSurface(p.x, p.z);
    return steps !== null && Math.abs(p.y - steps) < .08;
  }), { message: 'Герой стоит на ступенях школы' }).toBe(true);
  await expect(page.locator('#loc')).toHaveText('Детская школа искусств');
  await game.screenshot('school-steps');
});

test('пройти от Ленина до дома № 13 и вернуться через мостик в парк', async ({ game, page }) => {
  await game.open();
  await game.place('bogdanStreet');
  const interiors = await page.evaluate(() => bogdanHomes.map(home => {
    const corners = home.wings ? home.wings[0].map(i => home.outline[i]) : home.outline.slice(0, -1);
    const x = corners.reduce((sum, p) => sum + p[0], 0) / corners.length;
    const z = corners.reduce((sum, p) => sum + p[1], 0) / corners.length;
    return { number: home.number, open: walkable(x, z) };
  }));
  expect(interiors.filter(home => home.open)).toEqual([]);
  expect(interiors.map(home => home.number)).toEqual(['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13']);
  const blockedPavements = await page.evaluate(() => {
    const blocked = [];
    for (const [side, end] of [[-1, 32], [1, 38]]) {
      for (let station = 4; station <= end; station += .25) {
        const p = bogdanAxis.sample(station, side * (bogdanWalkEdge(station, side) + .39));
        if (!walkable(p.x, p.z)) blocked.push({ side, station });
      }
    }
    return blocked;
  });
  expect(blockedPavements, 'Оба тротуара от Ленина до площади свободны').toEqual([]);
  const bay = await page.evaluate(() => [0, -1.94, -3.36].map(offset => {
    const p = bogdanAxis.sample(12.36, offset);
    return walkable(p.x, p.z);
  }));
  expect(bay, 'У дома № 4 дорога и тротуар за припаркованной машиной проходимы').toEqual([true, false, true]);
  const street = await page.evaluate(() => parkLeninApproach.map(([x, z]) => ({ x, z })));
  await walkTo(page, street[1]);
  await walkTo(page, street[0]); // Start this walk at the actual Lenin Street intersection.
  for (const point of street.slice(1)) await walkTo(page, point);
  const extension = await page.evaluate(() => bogdanToThirteen.map(([x, z]) => ({ x, z })));
  for (const point of extension.slice(1)) await walkTo(page, point);
  const end = await player(page);
  expect(Math.hypot(end.x - extension.at(-1).x, end.z - extension.at(-1).z)).toBeLessThan(.42);
  for (const point of extension.slice(0, -1).reverse()) await walkTo(page, point);
  const toPark = await page.evaluate(() => parkWaterLink.walk.slice(1).map(([x, z]) => ({ x, z })));
  for (const point of toPark) await walkTo(page, point);
  const park = await player(page);
  expect(Math.hypot(park.x - toPark.at(-1).x, park.z - toPark.at(-1).z)).toBeLessThan(.42);
  const gates = await page.evaluate(() => {
    const canCross = x => [-.4, 0, .4].every(z => {
      const p = doorView(parkGatePlot, x, z);
      return walkable(p.x, p.z);
    });
    return { closedCentre: canCross(0), bridgeWicket: canCross(parkGateWicketX) };
  });
  expect(gates).toEqual({ closedCentre: false, bridgeWicket: true });
  const alley = await page.evaluate(() => {
    const start = entranceAlley.point(.1);
    const level = parkGround(start.x, start.z);
    for (let d = .1; d < entranceAlley.length; d += .25) {
      const p = entranceAlley.point(d);
      if (Math.abs(parkGround(p.x, p.z) - level) > .005 || !walkable(p.x, p.z)) return { blockedAt: d };
    }
    return { bench: entranceAlley.point(12) };
  });
  expect(alley.blockedAt).toBeUndefined();
  await walkTo(page, alley.bench);
  await walkTo(page, toPark.at(-1));
  for (const point of toPark.slice(-3, -1).reverse()) await walkTo(page, point);
  const blocked = await page.evaluate(() => {
    for (let m = avenueLength - 18; m < avenueLength; m += .2) {
      const { x, z } = leninSidewalk(m, 1);
      if (!walkable(x, z)) return { x, z, m };
    }
    return null;
  });
  expect(blocked, 'Тротуар на подходе к музейному кольцу свободен').toBeNull();

  for (const id of ['bogdanSquare', 'bogdan13']) {
    await game.place(id);
    const arrived = await page.evaluate(id => {
      const stop = stops.find(place => place.id === id);
      return Math.hypot(hero.position.x - stop.x, hero.position.z - stop.z) < .3
        && walkable(hero.position.x, hero.position.z);
    }, id);
    expect(arrived, id).toBe(true);
  }
});

test('пройти от Свободы по Ленина к ступеням «Айсберга»', async ({ game, page }) => {
  await game.open();
  await game.place('leninFreedom');
  const route = await page.evaluate(() => {
    const avenue = [71, 76, 82, 88, 92].map(m => leninAt(m));
    return [...avenue, ...icebergWalk.map(([x, z]) => ({ x, z })), doorView(icebergDoor, 0, .51)];
  });
  for (const point of route) await walkTo(page, point);
  const position = await player(page);
  expect(Math.hypot(position.x - route.at(-1).x, position.z - route.at(-1).z)).toBeLessThan(.25);
});

test('пройти от остановки у «Космоса» до кинотеатра, киоска и следующего перехода', async ({ game, page }) => {
  await game.open();
  await game.place('leninKosmos');
  const route = await page.evaluate(() => [
    leninAt(91.4, .1), doorView(kosmosPlazaSite, 5.50, 5.29), doorView(kosmosFront, -.65, 3.60),
    doorView(kosmosFront, -.65, .56), doorView(kosmosFront, -.65, 3.17),
    doorView(kosmosPlazaSite, 4.50, 5.29), doorView(kosmosPlazaSite, -3.39, 5.29),
    doorView(kosmosPlazaSite, -3.39, 3.17), doorView(kosmosPlazaSite, -3.39, 2.17),
    doorView(kosmosPlazaSite, -3.83, 2.99), leninAt(103, 3.30), leninAt(bogdanCrossingM, 3.10),
    leninAt(bogdanCrossingM, -3.84 * leninProfileFactor(bogdanCrossingM)),
    leninAt(112, -3.84 * leninProfileFactor(112)),
  ]);
  for (const point of route) await walkTo(page, point);
  const position = await player(page);
  expect(Math.hypot(position.x - route.at(-1).x, position.z - route.at(-1).z)).toBeLessThan(.25);
});

test('с Богдана через зебру к серому фасаду и дальше по Ленина', async ({ game, page }) => {
  await game.open();
  await game.place('leninBogdan');
  const view = await page.evaluate(() => {
    const p = bogdanAxis.sample(7);
    hero.position.set(p.x,parkGround(p.x,p.z),p.z);
    yaw = Math.atan2(p.dx,p.dz);
    hero.rotation.y = yaw+Math.PI;
    pitch=.06; zoom=3; dirty=true;
    updateCamera(); camera.updateMatrixWorld();
    return [schoolFourFront,kosmosFront].map(site=>V(site.x,1.9,site.z).project(camera).x);
  });
  expect(Math.abs(view[0])).toBeLessThan(.10);
  expect(view[1]).toBeGreaterThan(view[0]+.3);
  await game.screenshot('school-ahead-cinema-right');
  const route = await page.evaluate(() => {
    const m = bogdanCrossingM, b = bogdanAxis.sample(7, 0), mouth = bogdanAxis.sample(1.0, 0);
    return [b, mouth, leninAt(m, -.9), leninAt(m, 2.45), leninAt(m, 6.53),
      leninAt(m, 7.84), leninAt(m, 5.91), leninAt(111.15, 5.91),
      leninAt(112.6, 3.75), leninAt(114.9, 3.5), leninAt(117.1, 2.70),
      leninAt(120.5, 1.12), leninAt(125.1, 1.12), leninAt(131.5, .82), leninAt(137.0, .82)];
  });
  const garden = await page.evaluate(() =>
    [-1.12, 0, 1.12].map(offset => {
      const p = leninAt(bogdanCrossingM + offset, 6.51);
      return walkable(p.x, p.z);
    }));
  expect(garden).toEqual([false, true, false]);
  const clearPath = await page.evaluate(() => {
    for (const n of [5.68, 5.91, 6.14]) {
      for (let m = bogdanCrossingM; m < 111.15; m += .1) {
        const p = leninAt(m, n);
        if (!walkable(p.x, p.z)) return false;
      }
    }
    return true;
  });
  expect(clearPath).toBe(true);
  for (const point of route) await walkTo(page, point);
  const position = await player(page);
  expect(Math.hypot(position.x - route.at(-1).x, position.z - route.at(-1).z)).toBeLessThan(.25);
});

test('панорамы загружаются при открытии из атласа', async ({ game, page }) => {
  const requests = [];
  await page.route('https://www.google.com/maps/embed?**', route => {
    requests.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<html lang="ru"></html>' });
  });
  await game.open();
  await page.locator('#open').click();
  await page.locator('#showAtlas').click();
  const frame = page.locator('#streetArchive iframe');
  expect(await frame.getAttribute('src')).toBeNull();
  expect(requests).toHaveLength(0);
  await page.locator('#streetArchive summary').click();
  await expect.poll(() => requests.length).toBe(1);
  const place = page.locator('#archivePlace');
  for (const label of ['Богдана Хмельницкого, 5', 'У площади «на Богдана», дом № 9', 'У музея на Ленина, 93']) {
    await place.selectOption({ label });
    const id = await place.locator('option:checked').getAttribute('data-pano');
    await expect.poll(() => requests.at(-1)).toContain(id);
    await expect(page.locator('#archiveLink')).toHaveAttribute('href', new RegExp(id));
  }
  await page.locator('#listPlaces').click();
  await expect(frame).not.toHaveAttribute('src', /.+/);
});

test('найти храм Масловой Пристани в атласе и подойти ко двору', async ({ game, page }) => {
  await game.open();
  await game.place('maslovaChurch', {
    query: 'Маслова Пристань',
    address: 'Архивный вид · сентябрь 2017 года',
  });
  await expect(page.locator('#loc')).toHaveText('Маслова Пристань · храм Михаила Архангела');
  await game.screenshot('maslova-church');
  const start = await player(page);
  await walkTo(page, { x: start.x, z: start.z - 3 });
  expect((await player(page)).z).toBeLessThan(start.z - 2);
  const surfaces = await page.evaluate(() => ({
    wall: walkable(2096, -450),
    fence: walkable(2096, -441),
    gate: walkable(2102, -441),
  }));
  expect(surfaces).toEqual({ wall: false, fence: false, gate: true });
  await game.place('artsSchool');
  await expect(page.locator('#loc')).toHaveText('Детская школа искусств');
});

test('войти в Ржавец из атласа и пройти от грунтовой улицы к трассе', async ({ game, page }) => {
  await game.open();
  await game.place('rzhavets', {
    query: 'Ржавец грунтовая',
    address: 'Грунтовая улица у садов · по панораме 2013 года',
  });
  await expect(page.locator('#loc')).toHaveText('Хутор Ржавец');
  await game.screenshot('rzhavets-lane');
  const lane = await player(page);
  const road = await page.evaluate(() => {
    const pin = belgorodRoad.hamletStop, m = belgorodRoad.startX - pin.x;
    return { x: pin.x, z: belgorodRoad.center(m) };
  });
  // The atlas destination and the drive share the same ground, including the grassy verge.
  expect(lane.z - road.z).toBeGreaterThan(6);
  await page.keyboard.down('Shift');
  try {
    await walkTo(page, road);
  } finally {
    await page.keyboard.up('Shift');
  }
  await expect(page.locator('#loc')).toHaveText('Хутор Ржавец');
});

// Step the regular driving simulation with its gas, steering and collision checks.
async function ride(page, to, direction) {
  return page.evaluate(({ to, direction }) => {
    const road = belgorodRoad, root = bike.root;
    const lane = road.hamletStop, laneOffset = lane.z - road.center(road.startX - lane.x);
    for (let frame = 0; frame < 9000; frame++) {
      const m = road.startX - root.position.x;
      if ((m - to) * direction >= 0) return true;
      const aim = m + direction * 3;
      // Take the dirt lane on the outbound leg and the asphalt on the return.
      const detour = direction>0 ? T.MathUtils.smoothstep(aim,520,560)*(1-T.MathUtils.smoothstep(aim,764,800)) : 0;
      const divided = T.MathUtils.smoothstep(aim,232,272)*(1-T.MathUtils.smoothstep(aim,464,504));
      const roadZ = road.center(aim) + divided*(direction>0 ? -1.6 : 8.9);
      const heading = Math.atan2(-direction * 3, roadZ+laneOffset*detour-root.position.z);
      const delta = Math.atan2(Math.sin(heading-root.rotation.y), Math.cos(heading-root.rotation.y));
      driveBike(1/30, 1, clamp(-delta*2, -1, 1));
    }
    return false;
  }, { to, direction });
}

test('одной поездкой от городского выезда до садов Ржавца', async ({ game, page }) => {
  await game.open();
  await game.place('rzhavetsRide');
  const status = page.locator('#bikeStatus');
  await expect(status).toContainText('Выезд из Шебекино');
  expect(await ride(page, 118, 1)).toBe(true);
  await expect(status).toContainText('Ржавец ·');
  expect(await ride(page, 493, 1)).toBe(true);
  await expect(status).toContainText('съезд налево');
  expect(await ride(page, 596, 1)).toBe(true);
  await expect(status).toContainText('Приехали · сады Ржавца');
  await page.keyboard.press('KeyE');
  await expect(status).toBeHidden();
  await expect(page.locator('#loc')).toHaveText('Хутор Ржавец');
  await game.screenshot('rzhavets-trip-arrival');
});

test('проехать на Урале через Ржавец до Белгорода и вернуться через стык с картой v34', async ({ game, page }) => {
  await game.open();
  await game.place('belgorodRide', {
    query: 'железнодорожного вокзала Белгорода',
    address: 'До железнодорожного вокзала Белгорода · 2,53 км в игре · около 35–37 км по картам',
  });
  await expect(page.locator('#bikeStatus')).toBeVisible();
  await expect(page.locator('#bikeStatus')).toContainText('от выезда 0,01 км');
  await expect(page.locator('#worldAction')).toBeVisible();
  const gauge = await page.locator('#bikeStatus').boundingBox();
  const action = await page.locator('#worldAction').boundingBox();
  expect(gauge.y + gauge.height).toBeLessThanOrEqual(action.y);
  await game.screenshot('road-departure');
  const {museumAt,length}=await page.evaluate(()=>({museumAt:belgorodRoad.museumAt,length:belgorodRoad.length}));
  expect(await ride(page, 116, 1)).toBe(true);
  await game.screenshot('birch-verge-outbound');
  expect(await ride(page, 302, 1)).toBe(true);
  const median = await page.evaluate(() => {
    const r=belgorodRoad,m=312,x=r.startX-m,z=r.center(m);
    return {driveAcross:bikeFits(x,z+3.79,-Math.PI/2),farLane:bikeFits(x,z+8.9,Math.PI/2)};
  });
  expect(median).toEqual({driveAcross:false,farLane:true});
  await game.screenshot('divided-road-september');
  expect(await ride(page, 598, 1)).toBe(true);
  await expect(page.locator('#loc')).toHaveText('Хутор Ржавец');
  expect(await page.evaluate(() => {
    const p = bike.root.position;
    return p.z - belgorodRoad.center(belgorodRoad.startX-p.x);
  })).toBeGreaterThan(10);
  await game.screenshot('rzhavets-outbound');
  expect(await ride(page, museumAt-18, 1)).toBe(true);
  await expect(page.locator('#loc')).toContainText('художественный музей');
  await game.screenshot('art-museum-outbound');
  expect(await ride(page, length-25, 1)).toBe(true);
  await expect(page.locator('#bikeStatus')).toContainText(/от выезда 2,5[0-3] км/);
  await expect(page.locator('#loc')).toHaveText('Белгород · железнодорожный вокзал');
  await page.keyboard.press('KeyE');
  await expect(page.locator('#bikeStatus')).toBeHidden();
  await game.screenshot('belgorod-arrival');
  await page.keyboard.press('KeyE');
  await expect(page.locator('#bikeStatus')).toBeVisible();
  // Turn in the widened forecourt under power.
  await page.evaluate(() => {
    driver.speed=0;
    const target=bike.root.rotation.y+Math.PI;
    for(let i=0;i<600 && bike.root.rotation.y<target;i++) driveBike(1/60,1,-1);
  });
  expect(await ride(page, museumAt+18, -1)).toBe(true);
  await expect(page.locator('#bikeStatus')).toContainText(/от выезда 2,[23]\d км/);
  await expect(page.locator('#loc')).toContainText('художественный музей');
  await game.screenshot('art-museum-inbound');
  expect(await ride(page, 740, -1)).toBe(true);
  await expect(page.locator('#loc')).toHaveText('Хутор Ржавец');
  expect(await ride(page, -2, -1)).toBe(true);
  await expect(page.locator('#bikeStatus')).not.toContainText('от выезда');
});

test('вечерний концерт Юрия Хоя на площади Химиков', async ({ game, page, isMobile }) => {
  await game.open();
  await game.place('hoy', { query: 'Юрий Хой', address: 'Площадь Химиков · вечером звучит «Лирика»' });
  const click = locator => isMobile ? locator.tap() : locator.click();
  const playing = () => page.evaluate(() => !bardSong.paused && bardSong.currentTime > .1 && bardMix > .3);
  const scene = await page.evaluate(() => ({
    soloist: yuriHoy.root.visible && !minstrel.root.visible,
    listeners: audience.filter(a => {
      const towards = new T.Vector3(bardSpot.x-a.group.position.x, 0, bardSpot.z-a.group.position.z).normalize();
      return a.group.getWorldDirection(new T.Vector3()).dot(towards) > .98;
    }).length,
    file: bardSong.getAttribute('src'),
  }));
  expect(scene).toEqual({ soloist: true, listeners: 7, file: 'assets/lirika.m4a' });
  await expect.poll(playing).toBe(true);
  await expect(page.locator('#nowPlaying')).toContainText('Юрий Хой · «Лирика»');
  await expect.poll(() => page.evaluate(() => audience.filter(a => {
    const p = a.group.position.clone();
    p.y += 1.4;
    p.project(camera);
    return Math.abs(p.x) < .96 && Math.abs(p.y) < .9 && p.z > -1 && p.z < 1;
  }).length)).toBeGreaterThanOrEqual(2);
  await game.screenshot('yuri-hoy-evening');
  await click(page.locator('#music'));
  await expect.poll(() => page.evaluate(() => bardSong.paused && bardMix === 0)).toBe(true);
  await click(page.locator('#music'));
  await expect.poll(playing).toBe(true);
  await click(page.locator('#timeOfDay'));
  await expect.poll(() => page.evaluate(() => minstrel.root.visible && !yuriHoy.root.visible && bardSong.getAttribute('src') === 'assets/bard.wav')).toBe(true);
  await click(page.locator('#timeOfDay'));
  await expect.poll(playing).toBe(true);
  await game.place('leninBogdan');
  await expect.poll(() => page.evaluate(() => bardSong.paused && bardMix === 0)).toBe(true);
});

test('автономный HTML открывается без сети и реагирует на E', async ({ game, page }) => {
  await page.route(/^https?:\/\//, route => route.abort());
  await game.open(standalone);
  await game.place('coffeeStreet');
  await expectCafe(page, false);
  await page.keyboard.press('KeyE');
  await expectCafe(page, true);
  await page.keyboard.press('KeyE');
  await expectCafe(page, false);
  await game.place('hoy');
  expect(await page.evaluate(() => bardSong.dataset.eveningSrc.startsWith('data:audio/mp4;base64,'))).toBe(true);
  await expect.poll(() => page.evaluate(() => /^(data:audio\/mp4|file:)/.test(bardSong.currentSrc) &&
    Math.abs(bardSong.duration-260.32) < 1 && bardSong.currentTime > .1 && !bardSong.paused)).toBe(true);
});

test('Урал проходит узкий зазор и объезжает припаркованный седан у дома № 4', async ({ game, page }) => {
  await game.open();
  await game.place('motorbike');
  await page.keyboard.press('KeyE');
  await expect(page.locator('#bikeStatus')).toBeVisible();
  const result = await page.evaluate(() => {
    const p = bogdanAxis.sample(9, .18);
    const heading = Math.atan2(p.dx, p.dz);
    const root = bike.root;
    root.position.set(p.x, parkGround(p.x,p.z), p.z);
    root.rotation.y = heading;
    yaw = heading + Math.PI;
    for (let i=0; i<85; i++) driveBike(1/60,1,0);
    const progress = (root.position.x-p.x)*p.dx + (root.position.z-p.z)*p.dz;
    const sedan = bogdanAxis.sample(12.36,-1.94);
    const hitsSedan = !bikeFits(sedan.x,sedan.z,heading);
    const parked = bogdanAxis.sample(12.36,.18);
    root.position.set(parked.x,parkGround(parked.x,parked.z),parked.z);
    driver.speed=0; poseRider(); updateCamera(); dirty=true;
    return { progress, hitsSedan };
  });
  expect(result.progress).toBeGreaterThan(5);
  expect(result.hitsSedan).toBe(true);
  await game.screenshot('ural-by-bogdan-sedan');
  const gaps = await page.evaluate(() => {
    const start=bogdanAxis.sample(8,.20);
    const heading=Math.atan2(start.dx,start.dz);
    const results=[];
    // Parallel barriers along the real street. First allow 2 cm at each side,
    // then move the sidecar wall 4 cm inside the visible outer mudguard.
    for(const clearance of [.02,-.04]){
      const added=[];
      for(const offset of [-.50-.02,1.33+clearance]){
        const mid=bikePoint(start.x,start.z,heading,offset+Math.sign(offset)*.05,3);
        const b={x:mid.x,z:mid.z,w:3,d:3,localWidth:.05*streetMetre,localDepth:1.75,
          plotCos:Math.cos(heading),plotSin:Math.sin(heading)};
        for(let i=Math.floor((b.x-3)/8);i<=Math.floor((b.x+3)/8);i++)
          for(let j=Math.floor((b.z-3)/8);j<=Math.floor((b.z+3)/8);j++){
            const k=cellIndex(i,j);
            if(!cells.has(k))cells.set(k,[]);
            cells.get(k).push(b);added.push([cells.get(k),b]);
          }
      }
      bike.root.position.set(start.x-1.6*start.dx,.15,start.z-1.6*start.dz);
      bike.root.rotation.y=heading; driver.speed=0;driver.steer=0;
      for(let i=0;i<100;i++)driveBike(1/60,1,0);
      results.push((bike.root.position.x-start.x)*start.dx+(bike.root.position.z-start.z)*start.dz);
      for(const [cell,b] of added)cell.splice(cell.indexOf(b),1);
    }
    return results;
  });
  expect(gaps[0]).toBeGreaterThan(4);
  expect(gaps[1]).toBeLessThan(1);
});

test('от мостика через правую калитку до поляны Димончика', async ({ game, page }) => {
  await game.open();
  await game.place('forestGate');
  const route = await page.evaluate(() => [
    ...parkWaterLink.walk.slice(2).map(([x, z]) => ({ x, z })),
    ...gladeWaymarksPath.slice(1).map(([x, z]) => forestToCity(x, z)),
  ]);
  for (const point of route.slice(0, 4)) await walkTo(page, point);
  await walkTo(page, await page.evaluate(() => entranceAlley.point(17)));
  await game.screenshot('park-turn');
  for (const point of route.slice(4)) await walkTo(page, point);
  expect(await page.evaluate(() => Math.hypot(hero.position.x - grove.x, hero.position.z - grove.z))).toBeLessThan(.42);
  await game.screenshot('glade');
});

test('Кирова от Московской до 50 лет Октября проходима в обе стороны', async ({ game, page }) => {
  await game.open();
  await game.place('kirovStreet');
  const blocked = await page.evaluate(() => {
    const { axis, width, walk } = civicRoadById.get('60082797');
    const hits = [];
    for (let m = 0; m < axis.length; m += .125) {
      for (const side of [-1, 0, 1]) {
        // Allow a slight detour within a pavement at a projecting corner.
        const offsets = side ? [.5, .25, .75].map(t => side * (width + walk * t)) : [0];
        if (!offsets.some(offset => {
          const p = axis.sample(m, offset);
          return walkable(p.x, p.z);
        })) hits.push({ m, side });
      }
    }
    return hits;
  });
  expect(blocked).toEqual([]);
  await game.screenshot('kirova-street');
});

test('двор Кирова, 18, жители и рельеф поляны', async ({ game, page }) => {
  await game.open();
  await game.place('kirovYard18');
  const survey = await page.evaluate(() => {
    const lanes = [];
    for (let u = 2.65; u < 17.31; u += .1) {
      const { x, z } = doorView(yard18, u, 2.1);
      if (!walkable(x, z) || Math.abs(parkGround(x, z) - yard18.y) > .02) lanes.push(u);
    }
    for (let i = 0; i < 35; i++) updateGuild(.2);
    const residents = guildPool.filter(c => c.path && guildRoutes.slice(0, 2).includes(c.path));
    let high = -Infinity;
    for (let dx = -15; dx <= 15; dx++) for (let dz = -15; dz <= 15; dz++) {
      const x = gladeCenter.x + dx, z = gladeCenter.z + dz;
      high = Math.max(high, civicGrade(x, z) - parkGround(x, z));
    }
    return { lanes, residents: residents.length, high };
  });
  expect(survey.lanes).toEqual([]);
  expect(survey.residents).toBe(2);
  expect(survey.high).toBeLessThan(.05);
  await game.screenshot('kirova-18');
});

test('школьный двор и проходы к ТЦ на Луговой', async ({ game, page }) => {
  await game.open();
  await game.place('schoolGarden');
  const blocked = await page.evaluate(() => {
    const failures = [];
    for (const [index, path] of [...yardPaths, icebergWalk].entries()) {
      for (let j = 1; j < path.length; j++) {
        const [x, z] = path[j - 1], [u, v] = path[j];
        const steps = Math.ceil(Math.hypot(u - x, v - z) / .08);
        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          if (!walkable(x + (u - x) * t, z + (v - z) * t)) {
            failures.push({index, j, t});
            break;
          }
        }
      }
    }
    return failures;
  });
  expect(blocked).toEqual([]);
  await game.screenshot('school-yard');
});

test('две тихие темы прогулки чередуются без включения старых треков', async ({ game, page }) => {
  await game.open();
  const tune = page.locator('#tune');
  for (const file of ['willow', 'lantern', 'willow']) {
    await expect(tune).toHaveAttribute('src', new RegExp(file + '[.]m4a$'));
    await tune.evaluate(audio => audio.dispatchEvent(new Event('ended')));
    await expect(tune).toHaveAttribute('src', new RegExp(file + '[.]m4a$'));
    await tune.evaluate(audio => {
      Object.defineProperty(audio, 'ended', { configurable: true, value: true });
      audio.dispatchEvent(new Event('ended'));
      delete audio.ended;
    });
  }
});

test('соседи на Кирова и площади помнят поручения и выдают награду один раз', async ({ game, page }) => {
  await game.open();
  const result = await page.evaluate(() => {
    const initial = purse.coins;
    function approach(n, dest) {
      const who = dest ? recipient(n).who : n;
      const q = who ? who.path : recipient(n).point;
      hero.position.set(q.x, parkGround(q.x, q.z), q.z);
      for (let k = 0; k < 60; k++) updateGuild(.2);
      if (who) {
        if (who.actor.path !== q) throw Error(who.name + ' не вышел на маршрут');
        updateWalker(who.actor, .02);
      }
      const point = who ? who.actor.group.position : q;
      for (let k = 0; k < 24; k++) {
        const a = k * Math.PI / 12;
        const x = point.x + 1.24 * Math.sin(a), z = point.z + 1.24 * Math.cos(a);
        if (!walkable(x, z)) continue;
        hero.position.set(x, parkGround(x, z), z);
        const action = resolveWorldAction();
        if (action?.id === (dest ? 'give-' : 'hello-') + n.id) return action;
      }
      throw Error('Нет подхода к ' + (who?.name || n.to));
    }
    for (const n of townsfolk) {
      const talk = approach(n, false);
      useWorldAction(talk.id);
      if (invitation !== n) throw Error(n.name);
      document.querySelector('#chronicle [data-accept]').click();
      if (parcelOwner !== n) throw Error(n.parcel);
      const handoff = approach(n, true);
      useWorldAction(handoff.id);
      handoff.run();
      if (parcelOwner || !keepsakes.get(n.id).scale.x) throw Error(n.parcel);
    }
    return [finishedVisits.size, purse.coins - initial];
  });
  expect(result).toEqual([6, 18]);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveClass(/\bgameReady\b/, { timeout: 60000 });
  expect(await page.evaluate(() => [finishedVisits.size, parcelOwner, keepsakes.get('asya').scale.x])).toEqual([6, null, 1]);
});

test('соседи проходят дневные маршруты, встречаются вечером и зовут Рыжика', async ({ game, page }) => {
  await game.open();
  const report = await page.evaluate(() => {
    // The dance must restore an owned blade, even though new saves start unarmed.
    earned.add('sword'); wear('sword', true);
    const { groups, tick, sample } = neighbourhood;
    const visited = groups.map(() => new Set());
    const errors = [];
    // Advance the same simulation without waiting for five real minutes.
    for (let frame = 0; frame < 4300; frame++) {
      if (frame === 3750) setEvening(true);
      const old = groups.map(g => g.m);
      tick(.08, false);
      for (const [i, g] of groups.entries()) {
        if (g.ready) visited[i].add(g.task);
        if (g.bought) visited[i].add('carrying');
        if (Math.abs(old[i] - g.m) > .11) errors.push([frame, g.id, 'jump']);
        if (g.m === old[i]) continue;
        for (const m of [g.m, g.m + 1.28]) {
          const p = sample(g, m);
          if (!walkable(p.x, p.z)) errors.push([frame, g.id, 'blocked']);
        }
      }
    }
    for (const g of groups) {
      let found = false;
      for (let k = 0; k < 32; k++) {
        const a = k * Math.PI / 16, x = g.x + Math.sin(a) * 1.8, z = g.z + Math.cos(a) * 1.8;
        if (!walkable(x, z)) continue;
        hero.position.set(x, parkGround(x, z), z);
        tick(.02, false);
        const id = 'daily-' + g.id;
        if (resolveWorldAction()?.id !== id) continue;
        useWorldAction(id);
        found = g.activity > 0;
        if (g.id === 'square') {
          if (sword.visible) errors.push('dancing with sword');
          tick(.05, true);
          if (!sword.visible) errors.push('missing sword after movement');
        }
        break;
      }
      if (!found) errors.push([g.id, 'no evening action']);
    }
    return { errors, visited: visited.map(set => Array.from(set)), bed: localStorage.getItem('shebekino.flowerbed') };
  });
  expect(report.errors).toEqual([]);
  expect(report.visited).toEqual(Array(5).fill(['work', 'shop', 'carrying', 'night']));
  expect(report.bed).toBe('yes');
});

test('восемь уличных квестов доступны пешком, с метками, сохранением и одной наградой', async ({ game, page }) => {
  await game.open();
  const report = await page.evaluate(() => {
    const coins = purse.coins;
    const marks = () => {
      updateQuestMarks(500);
      return questMarks.filter(m => m.visible).map(m => m.geometry === questGlyphs[0].geometry ? '!' : '?');
    };
    function interact(id) {
      const action = resolveWorldAction();
      if (action?.id !== id) throw Error(id + ' вместо ' + action?.id);
      useWorldAction(id);
      return action;
    }
    for (const [i,j] of streetJobs.entries()) {
      setEvening(i >= 4);
      const [x,z] = j.a, [u,v] = j.b;
      hero.position.set(x,parkGround(x,z),z);
      for (let k=0;k<80;k++) updateGuild(.2);
      for (const c of [j.giver,j.helper]) {
        if (!c.path) throw Error('Нет маршрута у ' + c.name);
        updateWalker(c,.02);
      }
      if (!marks().includes('!')) throw Error(j.title);
      const id = 'resident-' + j.id;
      interact(id);
      document.querySelector('#chronicle [data-accept]').click();
      for (let k=0;k<=200;k++) {
        const a=x+(u-x)*k/200,b=z+(v-z)*k/200;
        if (!actionStepAllowed(a,b)||!walkable(a,b)) throw Error(j.area+' '+k);
        hero.position.set(a,parkGround(a,b),b);
        if (k===64||k===136) {
          const step=k===64?0:1;
          drawStreetJobs(500);
          if (!j.props[step].spark.visible) throw Error('Нет цели');
          interact('task-'+j.id+'-'+step).run();
          if (jobStep!==step+1) throw Error('Двойное действие');
          if (i===7&&step===0) return [completedJobs.size,purse.coins-coins,jobStep];
        }
      }
      if (!marks().includes('?')) throw Error(j.helper.name);
      interact(id+'-end').run();
      if (activeJob||!completedJobs.has(j.id)) throw Error(j.title);
    }
  });
  expect(report).toEqual([7,28,1]);
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('html')).toHaveClass(/\bgameReady\b/, {timeout:60000});
  expect(await page.evaluate(() => [completedJobs.size,activeJob?.id,jobStep])).toEqual([7,'books',1]);
});

test('пустая сумка, три истории и экипировка не дублируют награды', async ({ game, page }) => {
  await game.open();
  const state = () => page.evaluate(() => [
    purse.coins, earned.size, equipped.size, healthLimit(), sword.visible, guardShield.visible, cloak.visible,
  ]);
  expect(await state()).toEqual([0,0,0,6,false,false,false]);
  const proof = await page.evaluate(() => {
    const results=[];
    guildUI.open('shop');
    if (!document.querySelector('[data-item=sword]').disabled) throw Error('Бесплатный клинок');
    document.querySelector('#chronicle .dismiss').click();
    for (const [i,s] of sagas.slice(0,3).entries()) {
      for (const [k,ch] of s.chapters.entries()) {
        const [x,z]=ch.at;
        hero.position.set(x,parkGround(x,z),z);
        for(let j=0;j<90;j++) updateGuild(.2);
        if (!ch.actor.path) throw Error('Не вышел на улицу '+ch.name);
        updateWalker(ch.actor,.01);
        if(k===1){
          const [u,v]=trails[i].vector;
          for(let j=0;j<=140;j++){
            if(!walkable(x+j*u/10,z+j*v/10)) throw Error('Закрыт путь '+s.title);
          }
        }
      }
      // Restore the final chapter at the end of the field search.
      chapters[i]=2;trails[i].step=2;
      if(fieldTarget(i)) throw Error('Не найдено');
      useWorldAction('chapter-'+i+'-2');
      document.querySelector('#chronicle [data-accept]').click();
      const trial=document.querySelector('#trial');
      if(!trial) throw Error(s.title);
      const buttons=[...trial.querySelectorAll('button')];
      const sequence=s.chapters[2].sequence;
      if(sequence){
        for(const n of sequence)buttons[n].click();
      }else{
        // Timed scissors use the animation clock. Feed the first, second and third golden passes.
        let now=performance.now();
        const previous=window.requestAnimationFrame;
        const clock=performance.now.bind(performance);
        document.querySelector('#chronicle .dismiss').click();
        try{
          let tick;
          window.requestAnimationFrame=fn=>{tick=fn;return 0};
          performance.now=()=>now;
          useWorldAction('chapter-'+i+'-2');
          const start=now;
          for(let h=0;h<3;h++){
            now=start+Math.PI*(.5+h)/(.0027+.00035*h);
            tick(now);
            document.querySelector('#trial button').click();
          }
        }finally{window.requestAnimationFrame=previous;performance.now=clock}
      }
      if(!earned.has(s.prize))throw Error(s.prize);
      document.querySelector('#chronicle .dismiss').click();
      useWorldAction('chapter-'+i+'-2');
      results.push(purse.coins);
    }
    return results;
  });
  expect(proof).toEqual([6,12,18]);
  await page.locator('#heroSeal').click();
  await page.locator('[data-menu=shop]').click();
  await page.locator('[data-item=sword]').click();
  await expect(page.locator('[data-item=sword]')).toBeDisabled();
  await expect(page.locator('[data-item=helm]')).toBeDisabled();
  expect(await state()).toEqual([6,4,4,6,true,true,true]);
  await page.locator('[data-menu=bag]').click();
  await page.locator('[data-item=sword]').click();
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('html')).toHaveClass(/\bgameReady\b/, {timeout:60000});
  expect(await state()).toEqual([6,4,3,6,false,true,true]);
});

test('мини-карта, портрет и сумка оставляют обзор и управление свободными', async ({ game, page, isMobile }) => {
  await game.open();
  const press = async selector => isMobile ? page.locator(selector).tap() : page.locator(selector).click();
  for (const [width, height] of isMobile ? [[320,568],[390,844],[840,440]] : [[1280,720]]) {
    await page.setViewportSize({width,height});
    await expect(page.locator('#open canvas')).toBeVisible();
    await expect(page.locator('#heroSeal canvas')).toBeVisible();
    const covered = await page.evaluate(() => {
      const buttons = document.querySelectorAll('#journey button, .tools button, #mobileControls > *');
      return [...buttons].filter(b => {
        const {x,y,width:w,height:h}=b.getBoundingClientRect();
        if (!w || !h) return false;
        return x<0 || y<0 || x+w>innerWidth || y+h>innerHeight ||
          !b.contains(document.elementFromPoint(x+w/2,y+h/2));
      }).map(b => b.id || b.dataset.pane);
    });
    expect(covered).toEqual([]);
    await press('[data-pane=bag]');
    await expect(page.locator('.mannequin')).toBeVisible();
    await expect(page.locator('[data-item]')).toHaveCount(6);
    await press('#chronicle .dismiss');
  }
  // Compare pixels in the browser. Under SwiftShader a single frame plus
  // a round trip for a full PNG can exceed the default assertion timeout.
  const rotated = await page.evaluate(async () => {
    const canvas = document.querySelector('#open canvas');
    const before = canvas.toDataURL();
    yaw += 1;
    dirty = true;
    for (let frame = 0; frame < 60; frame++) {
      await new Promise(resolve => requestAnimationFrame(resolve));
      if (canvas.toDataURL() !== before) return true;
    }
    return false;
  });
  expect(rotated).toBe(true);
  await press('#open');
  await expect(page.locator('#placeSearch')).toBeVisible();
});

test('новые истории, отказ, обереги и раскат против гоблина', async ({ game, page }) => {
  await game.open();
  const outcome = await page.evaluate(() => {
    const click=selector=>{
      const b=document.querySelector('#chronicle '+selector);
      if(!b)throw Error(selector);
      b.click();
    };
    function near(i,k){
      const ch=sagas[i].chapters[k], [x,z]=ch.at;
      hero.position.set(x,parkGround(x,z),z);
      for(let j=0;j<90;j++)updateGuild(.2);
      if(!ch.actor.path)throw Error(ch.name);
      updateWalker(ch.actor,.01);
      if(k===1){
        const [u,v]=trails[i].vector;
        for(let j=0;j<=140;j++)if(!walkable(x+j*u/10,z+j*v/10))throw Error(ch.area);
      }
    }
    const rewards=[];
    for(const i of [3,4,5]){
      near(i,0);
      useWorldAction('chapter-'+i+'-0');
      click('[data-decline]');
      if(accepted[i]!==-1||chapters[i]!==0)throw Error('Отказ засчитан');
      near(i,1);
      chapters[i]=1;
      useWorldAction('chapter-'+i+'-1');click('[data-accept]');
      const pads=document.querySelectorAll('#trial button');
      for(const j of [[1],[2],[0,0,1,0]][i-3])pads[j].click();
      if(chapters[i]!==2)throw Error(sagas[i].title);
      click('.dismiss');
      for(let step=0;step<2;step++){
        const point=fieldTarget(i);
        hero.position.set(point.x,parkGround(point.x,point.z),point.z);
        useWorldAction('relic-'+i+'-'+step);
        if(trails[i].step!==step+1)throw Error('Пропала улика');
      }
      near(i,2);useWorldAction('chapter-'+i+'-2');click('[data-accept]');
      const seq=document.querySelectorAll('#trial button');
      for(const j of sagas[i].chapters[2].sequence)seq[j].click();
      click('.dismiss');
      useWorldAction('chapter-'+i+'-2');
      rewards.push([purse.coins,ownedCharms.size]);
    }
    const choose=id=>{
      guildUI.open('pack');click('[data-charm="'+id+'"]');click('.dismiss');
      if(charm!==id||!brooch.visible)throw Error(id);
    };
    const foe=crowd[0];
    hero.position.set(-128,parkGround(-128,-12),-12);foe.model.position.set(-128,.05,-11);
    function attack(counter,runic=false){
      battle.foe=foe;foe.state=counter?'recoil':'follow';foe.exposed=counter;
      battle.lock=battle.slash=battle.parry=0;battle.combo=0;foe.hp=30;
      heroAttack(runic);
      return 30-foe.hp;
    }
    energy=100;battle.foe=foe;dodge();const left=energy;releaseBattle();
    choose('lens');const bonus=attack(true);releaseBattle();
    choose('wheel');battle.hp=3;attack(true);attack(false);
    energy=0;paintCombatCommands(foe);
    const charge=resolvePips,burstDamage=attack(false,true);
    const answer={rewards,left,bonus,hp:battle.hp,charge,burstDamage,spent:resolvePips,energy};
    releaseBattle();return answer;
  });
  expect(outcome).toEqual({rewards:[[8,1],[20,2],[32,3]],left:88,bonus:4,hp:4,charge:3,burstDamage:6,spent:0,energy:0});
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('html')).toHaveClass(/\bgameReady\b/,{timeout:60000});
  expect(await page.evaluate(()=>[charm,ownedCharms.size,brooch.visible])).toEqual(['wheel',3,true]);
});

test('письмо на Московской можно принять и пройти с клавиатуры', async ({ game, page }) => {
  await game.open();
  await page.evaluate(()=>{
    const ch=sagas[3].chapters[0],[x,z]=ch.at;
    hero.position.set(x,parkGround(x,z),z);
    for(let n=0;n<80;n++)updateGuild(.2);
    updateWalker(ch.actor,.01);
    // The resident's rig offsets its origin while walking. Start on the
    // player's floor so closing the dialog cannot produce a settling frame.
    const point = ch.actor.group.position;
    hero.position.set(point.x,parkGround(point.x,point.z),point.z);
    refreshWorldAction();
  });
  await page.keyboard.press('e');
  await expect(page.locator('[data-accept]')).toBeVisible();
  await expect(page.locator('.speaker h3')).toContainText('Тася');
  await page.keyboard.press('e');
  await expect(page.locator('#trial button')).toHaveCount(3);
  const before = await page.evaluate(() => hero.position.toArray());
  await page.keyboard.press('3');
  await expect(page.locator('.next')).toBeVisible();
  await page.keyboard.press('e');
  await expect(page.locator('#chronicle')).toBeHidden();
  expect(await page.evaluate(()=>[chapters[3],purse.coins])).toEqual([1,4]);
  expect(await page.evaluate(() => hero.position.toArray())).toEqual(before);
  await page.keyboard.press('j');
  await page.locator('[data-details="3"]').click();
  await expect(page.locator('.speaker h3')).toContainText('Лука');
  await expect(page.locator('.bounty')).toContainText('2 серебряные монеты');
  await expect(page.locator('[data-accept]')).toHaveCount(0);
  await page.locator('[data-pin]').click();
  expect(await page.evaluate(() => hero.position.toArray())).toEqual(before);
  expect(await page.evaluate(() => accepted[3])).toBe(-1);
  await expect(page.locator('#trailCard')).toContainText('Потерянная стая');
});

test('тротуары жилых кварталов и проход у «Айсберга» свободны', async ({ game, page }) => {
  await game.open();
  const blocked = await page.evaluate(() => {
    const ids = ['60082791','201776844','147248700','60228845','154319935','201776877','60228861',
      '270221513','1548047996','364460501','248990141','1004292833','150077401','150596532','1140664449','60236644'];
    const roads = [...civicRoads,...museumDistrictRoads,...stationRoads,...marketSideRoads];
    const failures = [];
    for (const id of ids) {
      const r = roads.find(road => road.id === id);
      for (let m = 0; m < r.axis.length; m += .08) {
        const p = r.axis.sample(m), scale = r.widthAt?.(p.x,p.z) ?? 1;
        // The narrow shared lane between the school and the cinema has one walking line.
        const shared = id === '60228861' && p.x < -94 && p.x > -100.5;
        for (const side of shared || !r.walk ? [0] : [-1,0,1]) {
          const q = r.axis.sample(m,side*(r.width+r.walk/2)*scale);
          if (!walkable(q.x,q.z)) failures.push({id,m,side});
        }
      }
    }
    for (const line of michurinaWalks) {
      const axis = surveyedLine(line);
      for (let m = 0; m < axis.length; m += .08) {
        const {x,z} = axis.sample(m);
        if (!walkable(x,z)) failures.push({x,z});
      }
    }
    return failures.slice(0,10);
  });
  expect(blocked).toEqual([]);
  const heights = await page.evaluate(() => {
    const west = leninAt(38, -4);
    return [parkGround(-92, -69), parkGround(west.x, west.z)];
  });
  for (const height of heights) expect(height).toBeCloseTo(.219, 3);
  await game.place('michurinaCourt');
  await walkTo(page, {x:-322.5, z:-245.9});
  await expect(page.locator('#worldAction')).toHaveAttribute('data-action', /^bench-/);
  await page.keyboard.press('KeyE');
  await expect(page.locator('#worldAction')).toHaveAttribute('data-action', 'stand');
  await expect.poll(() => page.evaluate(() => Math.cos(yaw-hero.rotation.y))).toBeGreaterThan(.8);
  await page.keyboard.press('KeyE');
  await walkTo(page, {x:-322.5, z:-242.5});
  await game.screenshot('michurina-court');
});

test('маршрут от башни до вокзала Белгорода без смены локации', async ({ game, page }) => {
  await game.open();
  await game.place('towerRide');
  await expect(page.locator('#bikeStatus')).toBeVisible();
  const result = await page.evaluate(() => {
    const root = bike.root, road = belgorodRoad;
    const link = id => museumDistrictRoads.find(r => r.id === id).route;
    const points = [
      ...towerRoad.court.slice(1), ...towerRoad.route.slice(5),
      ...link('1004345736').slice(1), railBridgeRoute.route.at(-1), link('1004292858').at(-1),
    ];
    for (let m = 4; m < road.length - 9; m += 4) points.push([road.startX - m, road.center(m)]);
    let frames = 0, jump = 0;
    for (const [x,z] of points) {
      while (Math.hypot(x - root.position.x, z - root.position.z) > 2.35) {
        const d = Math.atan2(x - root.position.x, z - root.position.z) - root.rotation.y;
        const y = root.position.y;
        driveBike(1/30, 1, clamp(-Math.atan2(Math.sin(d), Math.cos(d))*2.2, -1, 1));
        jump = Math.max(jump, Math.abs(y - root.position.y));
        if (!driver.speed || ++frames > 16000) throw Error('Нет проезда у ' + root.position.toArray());
      }
    }
    return { jump, mounted:driver.mounted, name:road.placeName(road.startX - root.position.x) };
  });
  expect(result.jump).toBeLessThan(.2);
  expect(result.mounted).toBe(true);
  expect(result.name).toContain('вокзал');
});

test('выбор в атласе ведёт к жителю без телепорта и принятия задания', async ({ game,page }) => {
  await game.open();
  const start = await player(page);
  await expect(page.locator('#trailCard')).toBeHidden();
  for (const [name, expected] of [['Ветер на Московской','Лида'], ['Почта на крыльях','Тася']]) {
    await page.locator('#open').click();
    await page.locator('#placeSearch').fill(name);
    await page.locator('#placeSearch').blur();
    await page.locator('.stop:visible').filter({hasText:name}).first().click();
    await expect(page.locator('#trailCard')).toContainText(expected);
    expect(await player(page)).toEqual(start);
    expect(await page.evaluate(() => !activeJob && !parcelOwner && accepted.every(k => k === -1))).toBe(true);
  }
});

test('входы на Пугачёва и Ленина соединены с тротуаром и свободны от преград', async ({ game, page }) => {
  await game.open();
  const result = await page.evaluate(()=>{
    const failures=[];
    for(const {m,side,site,door,run,w,depth,deck} of pugaHomes){
     let rails=0;
     for(let i=0;i<=48;i++){
      const distance=1.22+(run-1.22)*i/48;
      for(const offset of [-.24,0,.24]){
       const {x,z}=doorView(site,door+offset,distance);
       if(!walkable(x,z)||Math.abs(parkGround(x,z)-.19)>.03)failures.push(['P',m,side,i,offset]);
       if(visitRailTrack(x,z))rails++;
      }
     }
     if(!!rails!==!!deck)failures.push(['crossing',m,side]);
     for(let u=-w/2;u<=w/2;u+=.33){
      for(let v=0;v>=-depth;v-=.33){
       const {x,z}=doorView(site,u,v);
       if(visitRailTrack(x,z))failures.push(['rails',m,side,u,v]);
      }
     }
    }
    for(const {no,gate,reach,level,localWidth} of leninShopWalks){
     const site=leninSurvey.addresses[no].site;
     for(const u of [-localWidth,0,localWidth]){
      const {x,z}=doorView(site,gate+u,reach),gap=leninPavementGap(x,z);
      if(Math.abs(gap)>.23)failures.push(['paving',no,u,gap]);
     }
     for(let i=0;i<=20;i++){
      const {x,z}=doorView(site,gate,.5+(reach-.5)*i/20);
      if(!walkable(x,z)||Math.abs(parkGround(x,z)-level)>.035)failures.push(['L',no,i]);
     }
    }
    return [pugaHomes.length,leninShopWalks.length,failures.length,failures.slice(0,6)];
  });
  expect(result).toEqual([13, 6, 0, []]);
  await game.place('pugaStreet');
  await game.place('leninShop78');
});

test('проход у ДК и оба выезда со двора Кирова, 18 остаются свободными', async ({ game, page }) => {
  await game.open();
  const blocked = await page.evaluate(() => {
    const failures = [];
    function check(name, path) {
      for (let i = 1; i < path.length; i++) {
        const [u,v] = path[i-1], [a,b] = path[i];
        const steps = Math.ceil(Math.hypot(a-u,b-v)*12);
        for (let j = 0; j <= steps; j++) {
          const {x,z} = doorView(yard18, u+(a-u)*j/steps, v+(b-v)*j/steps);
          if (!walkable(x,z)) {
            failures.push({name,x,z});
            return;
          }
        }
      }
    }
    check('вдоль № 18', [[23.45,-6],[23.41,-.35],[18.62,1.58],[-1.46,1.75],[-1.4,-6]]);
    check('вдоль № 20', [[-1.46,1.75],[-1.61,13.8]]);
    for (let i = 0; i < 6; i++) {
      const u = .08+(i+.5)*19.07/6;
      check('№ 18, подъезд '+(i+1), [[u,2.1],[u,.39]]);
    }
    for (let i = 0; i < 4; i++) {
      const v = 7.92-i*2.96;
      check('№ 20, подъезд '+(i+1), [[-1.5,v],[-3.05,v]]);
    }
    for (const z of [-18.5,-18.1,-17.7]) {
      for (let x = -149.5; x <= -147.5; x += .1) {
        if (!walkable(x,z)) failures.push({name:'ДК',x,z});
      }
    }
    if (walkable(-148.64,-11)) failures.push('ограда у ДК');
    return failures;
  });
  expect(blocked).toEqual([]);
});
