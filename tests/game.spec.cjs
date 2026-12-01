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

  const start = await player(page);
  const entrance = await page.evaluate(() => {
    const { front } = moscowHousesById.get('60236643');
    if (walkable(front.x, front.z - .3)) throw new Error('Можно пройти сквозь фасад школы');
    return { x: front.x - .2, z: front.z + .49 };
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

test('автономный HTML открывается без сети и реагирует на E', async ({ game, page }) => {
  await page.route(/^https?:\/\//, route => route.abort());
  await game.open(standalone);
  await game.place('coffeeStreet');
  await expectCafe(page, false);
  await page.keyboard.press('KeyE');
  await expectCafe(page, true);
  await page.keyboard.press('KeyE');
  await expectCafe(page, false);
});
