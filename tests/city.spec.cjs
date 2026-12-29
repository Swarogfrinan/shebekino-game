const { test, expect } = require('@playwright/test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function loadWorld() {
  const sources = ['city-data', 'city-world', 'city-streets'].map(key =>
    readFileSync(join(__dirname, '../src/', key + '.js'), 'utf8'));
  return vm.runInNewContext(sources.join('\n') +
    '\ncreateStreetWorld(townSurvey, shebekinoStreetDetails())');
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

test('Открыть город из «Мест», найти улицу, сменить транспорт и вернуться', async ({page, isMobile}, testInfo) => {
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
