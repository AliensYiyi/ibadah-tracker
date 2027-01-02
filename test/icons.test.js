import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../public/', import.meta.url);
const appUrl = new URL('https://example.com/ibadah-tracker/');

async function checkIcon(path, size) {
  const url = new URL(path, appUrl);
  assert.ok(url.href.startsWith(appUrl.href), 'Icon must stay inside the Pages project');
  const png = await readFile(new URL(path, root));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), size);
  assert.equal(png.readUInt32BE(20), size);
  assert.equal(png[25], 2, 'Use an opaque RGB PNG');
}

for (const [rel, size] of [['apple-touch-icon', 180], ['icon', 48]]) {
  test(`${rel} is a project-relative ${size}px PNG`, async () => {
    const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
    const link = html.match(new RegExp(`<link\\b[^>]*rel="${rel}"[^>]*>`))?.[0];
    assert.ok(link?.includes(`sizes="${size}x${size}"`));
    assert.match(link, /type="image\/png"/);
    await checkIcon(link.match(/href="([^"]+)"/)[1], size);
  });
}

test('The web manifest points to 192px and 512px PNGs', async () => {
  const manifest = JSON.parse(await readFile(new URL('manifest.webmanifest', root), 'utf8'));
  for (const size of [192, 512]) {
    const icon = manifest.icons.find(item => item.sizes === size + 'x' + size);
    assert.equal(icon?.type, 'image/png');
    await checkIcon(icon.src, size);
  }
});
