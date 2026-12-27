const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
async function ink(page){
 await page.locator('#closeLayers').click();
 const b=await page.locator('#view').boundingBox();
 await page.mouse.move(b.width*.35,b.height*.45); await page.mouse.down();
 await page.mouse.move(b.width*.65,b.height*.60,{steps:12}); await page.mouse.up();
 await expect(page.locator('#undo')).toBeEnabled();
}
async function png(page){
 await page.locator('[data-pop="pSave"]').click();
 const wait=page.waitForEvent('download');await page.locator('#png').click();
 const d=await wait;const data=fs.readFileSync(await d.path());
 expect(data.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');
 expect(data.readUInt32BE(16)).toBe(2048);expect(data.readUInt32BE(20)).toBe(1536);
 await page.locator('[data-pop="pSave"]').click();return data;
}
test.beforeEach(async({page})=>{await page.goto('/',{waitUntil:'load'});await expect(page.locator('#view')).toBeVisible();});
test('RC-01 @smoke startup, controls and viewport fit',async({page})=>{
 await expect(page.locator('#undo')).toBeDisabled();await expect(page.locator('#redo')).toBeDisabled();
 await expect(page.locator('#brushBtn')).toContainText('Ink pen');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test('RC-02 @functional draw, export pixel content, undo and redo',async({page})=>{
 const blank=await png(page);await ink(page);const drawn=await png(page);expect(drawn.equals(blank)).toBe(false);
 await page.locator('#undo').click();expect((await png(page)).equals(blank)).toBe(true);
 await page.locator('#redo').click();expect((await png(page)).equals(drawn)).toBe(true);
});
test('RC-03 @functional all brush, shape and symmetry choices update state',async({page})=>{
 for(const tool of ['Pencil','Marker','Airbrush','Paintbrush','Chalk','Fine pen','Ink pen','Technical pen','Brush pen','Calligraphy']){
 await page.locator('#brushBtn').click();await page.locator('#pBrush').getByRole('button',{name:tool,exact:true}).click();await expect(page.locator('#brushBtn')).toContainText(tool);}
 for(const name of ['Line','Rectangle','Square','Oval','Circle','Triangle','Freehand']){await page.locator('#shapeBtn').click();await page.locator('#pShape').getByRole('button',{name,exact:true}).click();}
 for(const name of ['Left and right','Top and bottom','Four ways','Off']){await page.locator('#symBtn').click();await page.locator('#pSym').getByRole('button',{name,exact:true}).click();}
 await page.locator('#eraser').click();await expect(page.locator('#eraser')).toHaveAttribute('aria-pressed','true');
 await page.locator('#eraser').click();await expect(page.locator('#eraser')).toHaveAttribute('aria-pressed','false');
});
test('RC-04 @functional layer visibility, selection and reversible clear',async({page})=>{
 await ink(page);const drawing=await png(page);await page.locator('#layerBtn').click();
 await page.getByRole('button',{name:'Layer 2',exact:true}).click();await expect(page.getByRole('button',{name:'Layer 2',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Layer 1',exact:true}).click();
 await page.getByRole('button',{name:'Hide layer 1',exact:true}).click();
 await expect(page.getByRole('button',{name:'Show layer 1',exact:true})).toBeVisible();
 expect((await png(page)).equals(drawing)).toBe(false);
 await page.getByRole('button',{name:'Show layer 1',exact:true}).click();
 expect((await png(page)).equals(drawing)).toBe(true);
 await page.locator('#clear').click();
 await page.locator('#closeLayers').click();const cleared=await png(page);expect(cleared.equals(drawing)).toBe(false);
 await page.locator('#undo').click();expect((await png(page)).equals(drawing)).toBe(true);
});
test('RC-05 @smoke hide/show tools and break-mode return',async({page})=>{
 await page.locator('#hide').click();await expect(page.locator('#show')).toBeVisible();await page.locator('#show').click();
 await page.locator('#koiBtn').click();await expect(page.locator('#pond')).toBeVisible();
 await page.locator('#back').click();await expect(page.locator('#pond')).toBeHidden();await expect(page.locator('#view')).toBeVisible();
});
test('RC-06 @functional new drawing cancel preserves content and confirm clears history',async({page})=>{
 await ink(page);const before=await png(page);await page.locator('#new').click();await page.locator('#cancelNew').click();expect((await png(page)).equals(before)).toBe(true);
 await page.locator('#new').click();await page.locator('#justNew').click();await expect(page.locator('#undo')).toBeDisabled();expect((await png(page)).equals(before)).toBe(false);
});
test('RC-07 @functional invalid image import provides recovery feedback',async({page})=>{
 await page.locator('#file').setInputFiles({name:'broken.png',mimeType:'image/png',buffer:Buffer.from('not an image')});
 await expect(page.locator('#msg')).toContainText('could not be opened');await ink(page);
});
test('RC-08 @functional recording start/stop enables video preparation',async({page})=>{
 await page.locator('#rec').click();await expect(page.locator('#rec')).toContainText('Stop');await ink(page);
 await page.locator('#rec').click();await page.locator('[data-pop="pSave"]').click();await expect(page.locator('#video')).toBeEnabled();
});

test('RC-09 @functional saved drawing survives reload after IndexedDB commit',async({page})=>{
 await ink(page);const expected=await png(page);
 await expect.poll(()=>page.evaluate(()=>new Promise(resolve=>{const q=indexedDB.open('sketch',1);q.onsuccess=()=>{const d=q.result;const r=d.transaction('l').objectStore('l').get(0);r.onsuccess=()=>{resolve(r.result?.size||0);d.close()};r.onerror=()=>resolve(0)};q.onerror=()=>resolve(0)}))).toBeGreaterThan(0);
 await page.reload();await page.locator('#closeLayers').click();
 await expect.poll(async()=> (await png(page)).equals(expected)).toBe(true);
});
test('RC-10 @functional real touch input creates a visible mark',async({page,hasTouch})=>{
 test.skip(!hasTouch,'Tablet touch check');await page.locator('#closeLayers').click();const before=await png(page);
 const b=await page.locator('#view').boundingBox();await page.touchscreen.tap(b.width*.5,b.height*.5);
 await expect(page.locator('#undo')).toBeEnabled();expect((await png(page)).equals(before)).toBe(false);
});
test('RC-11 @functional cached app reloads offline and remains drawable',async({page,context})=>{
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload({waitUntil:'load'});
 try{await context.setOffline(true);await page.reload({waitUntil:'load'});await ink(page);await expect(page.locator('#undo')).toBeEnabled();}
 finally{await context.setOffline(false);}
});
