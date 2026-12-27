const { test, expect } = require('@playwright/test');
const fs = require('node:fs');

test.describe('Sketch Lab critical journeys @smoke', () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.goto('/', { waitUntil: 'load' });
    expect(response.status()).toBe(200);
    await expect(page.locator('#view')).toBeVisible();
  });

  test('essential tool panels open and a brush selection is usable', async ({ page }) => {
    await page.locator('#brushBtn').click();
    await expect(page.locator('#pBrush')).toBeVisible();
    await page.locator('#pBrush').getByRole('button', { name: 'Pencil', exact: true }).click();
    await expect(page.locator('#brushBtn')).toContainText('Pencil');
    await expect(page.locator('#pBrush')).toBeHidden();
    await page.locator('#shapeBtn').click();
    await expect(page.locator('#pShape')).toBeVisible();
    await page.locator('#symBtn').click();
    await expect(page.locator('#pShape')).toBeHidden();
    await expect(page.locator('#pSym')).toBeVisible();
    await page.locator('#symBtn').click();
    await page.locator('#colour').click();
    await expect(page.locator('#pColour')).toBeVisible();
    await page.locator('#closeCol').click();
    await expect(page.locator('#pColour')).toBeHidden();
  });

  test('draw, undo and redo work without uncaught errors', async ({ page, hasTouch }) => {
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    await page.locator('#closeLayers').click();
    const canvas=page.locator('#view');
    const before=await canvas.evaluate(e=>e.toDataURL());
    const box=await canvas.boundingBox();
    const x=box.x+box.width*.45,y=box.y+box.height*.5;
    if(hasTouch) await page.touchscreen.tap(x,y);
    else {await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+60,y+30,{steps:5});await page.mouse.up();}
    await expect(page.locator('#undo')).toBeEnabled();
    await expect.poll(()=>canvas.evaluate(e=>e.toDataURL())).not.toBe(before);
    await page.locator('#undo').click();
    await expect(page.locator('#redo')).toBeEnabled();
    await expect.poll(()=>canvas.evaluate(e=>e.toDataURL())).toBe(before);
    await page.locator('#redo').click();
    await expect.poll(()=>canvas.evaluate(e=>e.toDataURL())).not.toBe(before);
    expect(errors).toEqual([]);
  });

  test('save picture produces a valid full-size PNG download', async ({ page }) => {
    await page.locator('[data-pop="pSave"]').click();
    await expect(page.locator('#png')).toBeEnabled();
    const pending=page.waitForEvent('download');await page.locator('#png').click();
    const download=await pending;
    expect(download.suggestedFilename()).toBe('sketch.png');
    expect(await download.failure()).toBeNull();
    const bytes=fs.readFileSync(await download.path());
    expect(bytes.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');
    expect(bytes.readUInt32BE(16)).toBe(2048);
    expect(bytes.readUInt32BE(20)).toBe(1536);
  });
});
