'use strict';
// Offline use, the service worker and installing.
const fs = require('node:fs'), { test, expect, FOLDER, saved, sheet, care, wait, grown } = require('./site.js'), { data } = require('../samples.js'), { offlineFiles } = require('../../scripts/project.js');

test('every file is kept on the device, in this app’s own folder, and the voices apart from the rest', async ({ page, site }) => {
  await site.open(page); await site.ready(page); const state = await page.evaluate(async () => { const r = await navigator.serviceWorker.ready, kept = {}; for (const n of await caches.keys()) kept[n] = (await (await caches.open(n)).keys()).map(q => new URL(q.url).pathname).sort(); return { scope: new URL(r.scope).pathname, kept }; });
  const sw = fs.readFileSync(`${site.root}/sw.js`, 'utf8'), at = f => `/${FOLDER}/${f === './' ? '' : f}`; expect(state.scope).toBe(at('./')); expect(state.kept).toEqual({ [`my-happy-pet-${site.app.version}`]: offlineFiles(sw).map(at).sort(), 'my-happy-pet-voice-1': [...sw.matchAll(/'(voice-[\w-]+\.json)'/g)].map(m => at(m[1])).sort() });
});

test('without a signal it opens, saves, talks, and shows every screen', async ({ page, context, site }) => {
  await site.open(page); await site.ready(page); await context.setOffline(true); await page.reload(); await care(page, 'food', 'treat'); await wait(page, 4000); await page.reload(); await expect(page.locator('#meter')).toHaveAttribute('aria-label', '3 of 5 hearts until a present'); await care(page, 'fun', 'puzzle'); await expect(page.locator('#pgr button')).toHaveCount(8); await page.locator('#pbk').click();
  for (const name of [/Help and privacy/, 'Text size and backup', 'Feedback and rating', 'Share this app', 'Put it on your phone', 'What’s new', 'About this app']) { await grown(page, name); await expect(sheet(page).locator('h2')).toBeVisible(); await page.keyboard.press('Escape'); }
  const second = await context.newPage(); await second.goto(`${site.url}?from=home`); await expect(second.locator('#title')).toHaveText('Zoë'); expect(await page.evaluate(async () => (await Promise.all(['qr.svg', 'icon-512.png', 'voice-common.json', 'voice-pinto.json', 'fredoka-600.woff2'].map(f => fetch(f)))).every(r => r.ok))).toBe(true);
});

test('a backup can be saved and brought back without a signal', async ({ page, context, site }) => {
  await site.open(page, data({ home: false })); await site.ready(page); await context.setOffline(true); await page.reload(); await grown(page, 'Text size and backup'); const [file] = await Promise.all([page.waitForEvent('download'), sheet(page).getByRole('button', { name: 'Save a backup' }).click()]), text = fs.readFileSync(await file.path());
  await page.locator('#nm').fill('Other'); await grown(page, 'Text size and backup'); await sheet(page).locator('input[type=file]').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: text }); await expect(page.locator('#ktoast')).toHaveText('Your pets are back.'); expect(await saved(page)).toEqual(data({ home: false }));
});

test('Chromium says the app can be installed', async ({ page, context, site }) => {
  await site.open(page); await site.ready(page); const tools = await context.newCDPSession(page), { errors, data: text } = await tools.send('Page.getAppManifest'); expect(errors).toEqual([]); expect(JSON.parse(text).name).toBe('My happy pet');
  const { installabilityErrors } = await tools.send('Page.getInstallabilityErrors'); expect(installabilityErrors.map(e => e.errorId).filter(id => id !== 'in-incognito')).toEqual([]); // tests always run in a private window
});

test('nothing is loaded from outside the app’s folder', async ({ page, site }) => { const asked = []; page.on('request', r => { if (r.url().startsWith('http')) asked.push(new URL(r.url()).pathname); }); await site.open(page); await site.ready(page); expect(asked.length).toBeGreaterThan(5); expect(asked.filter(p => !p.startsWith(`/${FOLDER}/`))).toEqual([]); });
