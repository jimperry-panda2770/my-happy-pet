'use strict';
// The walkthrough's read aloud button, and short messages that never cover a button. game.spec.js walks through all the steps.
const { test, expect, saved } = require('./site.js'), { data, LOOK } = require('../samples.js');
// Counts the recordings that play.
const listen = page => page.addInitScript(() => { self.played = 0; const start = self.AudioBufferSourceNode.prototype.start; self.AudioBufferSourceNode.prototype.start = function (...a) { if (!this.loop) self.played++; return start.apply(this, a); }; }), played = page => page.evaluate(() => self.played);

test('every step has read aloud, and it speaks with the sound off, only when asked', async ({ page, site }) => {
  await listen(page); await site.open(page, data({ home: false, sound: false })); await page.evaluate(() => Kit.ACTIONS.tour()); const hear = page.locator('#tour').getByRole('button', { name: 'Read this aloud' });
  for (let i = 0; i < 14; i++) { await expect(hear).toBeVisible(); await expect(hear.locator('path')).toHaveAttribute('fill', 'currentColor'); await page.waitForTimeout(60); const was = await played(page); expect(was, `step ${i + 1} is silent until asked`).toBe(i); await hear.click(); await expect.poll(() => played(page), `step ${i + 1} speaks`).toBe(i + 1); await page.locator('#tn').click(); }
  expect((await saved(page)).sound, 'the sound stays off').toBe(false);
});
test('the bubble shows the letter A with sound waves, not a speaker', async ({ page, site }) => {
  await site.open(page); const [bubble, icon] = await page.evaluate(() => [getComputedStyle(document.querySelector('#say'), '::after').backgroundImage, document.querySelector('#ta path').getAttribute('d')]); expect(decodeURIComponent(bubble)).toContain(icon);
});
for (const [width, height] of [[320, 568], [360, 640], [390, 760], [740, 360], [844, 390], [820, 1180], [1440, 900]]) for (const text of ['normal', 'xxl']) test(`short messages never cover a button, ${width} by ${height}, ${text} words`, async ({ page, site }) => {
  await page.addInitScript(() => { self.speechSynthesis.getVoices = () => [{ localService: true, lang: 'en-US', name: 'Made up' }]; }); // as on a phone with its own voice
  await page.setViewportSize({ width, height }); await site.open(page, data(), { more: { 'my-happy-pet.look': JSON.stringify({ ...LOOK, text }) } });
  const under = (box, where) => page.evaluate(([b, w]) => { const m = document.querySelector(b).getBoundingClientRect(), out = [...document.querySelectorAll(w)].filter(e => e.getClientRects().length).filter(e => { const r = e.getBoundingClientRect(); return Math.min(r.right, m.right) - Math.max(r.left, m.left) > 2 && Math.min(r.bottom, m.bottom) - Math.max(r.top, m.top) > 2; }).map(e => e.id || e.innerText); return m.left < 0 || m.right > innerWidth || m.top < 0 || m.bottom > innerHeight ? [...out, 'past the edge'] : out; }, [box, where]);
  const check = async (name, where, back) => {
    for (const words of ['Your pets are back.', 'Backup saved to your downloads.']) { await page.evaluate(t => Kit.toast(t), words); await expect(page.locator('#ktoast')).toHaveClass('on'); await page.waitForTimeout(80); expect(await under('#ktoast', where), `${name}: ${words}`).toEqual([]); }
    await page.evaluate(() => document.querySelector('#ktoast').click()); if (back) { await page.evaluate(() => history.back()); await expect(page.locator('#backnote')).toHaveClass('on'); expect(await under('#backnote', where), `${name}: Press back again`).toEqual([]); }
  };
  await check('the room', '#bar button, #pz, #acts button', false); await page.locator('#pz').click(); await check('Pause', '#rest button', true); await page.locator('#on').click(); await page.locator('#swap').click(); await check('choosing a pet', '#pick button, #pick input', true);
});
