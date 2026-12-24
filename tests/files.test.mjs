// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const exists = (path) => existsSync(new URL(`../${path}`, import.meta.url));

test('the gift loads nothing from another server', () => {
    for (const page of ['index.html', 'qr-menu.html']) {
        const loaded = [...read(page).matchAll(/<(?:script|link|img|audio)[^>]*(?:src|href)="(https?:[^"]*)"/g)].map((m) => m[1]);
        assert.deepEqual(loaded, [], page);
    }
    assert.doesNotMatch(read('css/styles.css'), /url\(['"]?https?:/);
});

test('every file it asks for is in the folder', () => {
    const page = [...read('index.html').matchAll(/(?:src|href)="((?:assets|js|css)\/[^"]+)"/g)].map((m) => m[1]);
    const style = [...read('css/styles.css').matchAll(/url\('\.\.\/([^']+)'\)/g)].map((m) => m[1]);
    const config = [...read('js/config.js').matchAll(/'(assets\/[^']+)'/g)].map((m) => m[1]);
    assert.ok(page.length > 5 && style.length > 5 && config.length > 5);
    for (const file of [...page, ...style, ...config]) assert.ok(exists(file), file);
});

test('there is a bouquet picture for every choice of flowers', () => {
    const flowers = [...read('index.html').matchAll(/data-flower="(\w+)"/g)].map((m) => m[1]).sort();
    for (let choice = 1; choice < 2 ** flowers.length; choice++) {
        const key = flowers.filter((_, i) => choice & (1 << i)).join('_');
        assert.ok(exists(`assets/images/bouquets/${key}.webp`), key);
    }
});
