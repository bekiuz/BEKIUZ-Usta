import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)?.[1];
assert.ok(script, 'Usta calculator script should exist');

function createApp() {
  const ids = ['l','w','f','h','t','p','openings','msg','area','budget','wall','volume','per','mwall','bricks','brickprice','reserve','brickcount','bricktotal','house','materials','copy'];
  const elements = Object.fromEntries(ids.map(id => [id, { value: '', textContent: '', hidden: false, onclick: null }]));
  Object.assign(elements.l, { value: '10' });
  Object.assign(elements.w, { value: '8' });
  Object.assign(elements.f, { value: '1' });
  Object.assign(elements.h, { value: '3' });
  Object.assign(elements.t, { value: '0.3' });
  Object.assign(elements.p, { value: '3500000' });
  Object.assign(elements.openings, { value: '0' });
  Object.assign(elements.mwall, { value: '108' });
  Object.assign(elements.bricks, { value: '51' });
  Object.assign(elements.brickprice, { value: '1200' });
  Object.assign(elements.reserve, { value: '1.1' });
  const context = {
    document: { getElementById: id => elements[id], querySelectorAll: () => [] },
    navigator: { clipboard: { writeText: async () => {} } },
  };
  vm.createContext(context);
  vm.runInContext(script, context);
  return { context, elements };
}

test('calculates a valid one-floor house estimate', () => {
  const { elements } = createApp();
  assert.equal(elements.area.textContent, '80 m²');
  assert.equal(elements.wall.textContent, '108 m²');
  assert.equal(elements.volume.textContent, '32.40 m³');
  assert.equal(elements.budget.textContent.replaceAll(String.fromCharCode(160), ' '), '280 000 000 so‘m');
});

test('rejects non-numeric dimensions instead of displaying NaN', () => {
  const app = createApp();
  app.elements.l.value = 'not-a-number';
  app.context.calc();
  assert.match(app.elements.msg.textContent, /Qiymatlarni tekshiring/);
  assert.notEqual(app.elements.area.textContent, 'NaN m²');
});

test('rejects a non-numeric opening area', () => {
  const app = createApp();
  app.elements.openings.value = 'unknown';
  app.context.calc();
  assert.match(app.elements.msg.textContent, /Eshik va deraza/);
});

test('rejects invalid material inputs without overwriting the previous result', () => {
  const app = createApp();
  app.elements.brickcount.textContent = 'old result';
  app.elements.mwall.value = 'unknown';
  app.context.materialCalc();
  assert.equal(app.elements.brickcount.textContent, 'old result');
});


test('rejects finite dimensions whose multiplication overflows', () => {
  const app = createApp();
  app.elements.l.value = '1e308';
  app.elements.w.value = '10';
  app.context.calc();
  assert.match(app.elements.msg.textContent, /diapazondan tashqarida/);
  assert.equal(app.elements.area.textContent, '80 m²');
});

test('rejects a budget that overflows after multiplying area and price', () => {
  const app = createApp();
  app.elements.p.value = '1e308';
  app.context.calc();
  assert.match(app.elements.msg.textContent, /diapazondan tashqarida/);
  assert.equal(app.elements.budget.textContent.replaceAll(String.fromCharCode(160), ' '), '280 000 000 so‘m');
});

test('rejects material totals that overflow', () => {
  const app = createApp();
  app.elements.brickcount.textContent = 'old count';
  app.elements.bricktotal.textContent = 'old total';
  app.elements.mwall.value = '1e308';
  app.context.materialCalc();
  assert.match(app.elements.msg.textContent, /Material hisobida/);
  assert.equal(app.elements.brickcount.textContent, 'old count');
  assert.equal(app.elements.bricktotal.textContent, 'old total');
});
