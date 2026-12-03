// Reads price, currency and stock of each product from the dagcidogal.com product page (Product JSON-LD)
// and updates src/data/fiyat.json. Dependency-free, Node 22. Exit code 1 if any product could not be read.
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/fiyat.json', import.meta.url);
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
const ATTEMPTS = 3;
const TIMEOUT_MS = 15000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchHtml(url) {
  let lastError;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml', 'Accept-Language': 'tr-TR,tr;q=0.9' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        redirect: 'follow',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (error) {
      lastError = error;
      if (attempt < ATTEMPTS) await sleep(2000 * attempt);
    }
  }
  throw lastError;
}

// Flattens a parsed JSON-LD value (object, array or @graph) into a list of nodes.
function nodesOf(value) {
  if (Array.isArray(value)) return value.flatMap(nodesOf);
  if (value && typeof value === 'object') return [value, ...nodesOf(value['@graph'] ?? [])];
  return [];
}

function isProduct(node) {
  const type = node['@type'];
  return Array.isArray(type) ? type.includes('Product') : type === 'Product';
}

function findProduct(html) {
  const blocks = html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const [, body] of blocks) {
    let parsed;
    try {
      parsed = JSON.parse(body.trim());
    } catch {
      continue;
    }
    const product = nodesOf(parsed).find(isProduct);
    if (product) return product;
  }
  return null;
}

function parse(html) {
  const product = findProduct(html);
  if (!product) throw new Error('no Product JSON-LD found');
  const offers = [product.offers].flat().find(Boolean);
  if (!offers) throw new Error('Product has no offers');
  const fiyat = Number(String(offers.price).replace(',', '.'));
  if (!Number.isFinite(fiyat) || fiyat < 50 || fiyat > 10000) throw new Error(`invalid price: ${offers.price}`);
  if (offers.priceCurrency !== 'TRY') throw new Error(`unexpected currency: ${offers.priceCurrency}`);
  const availability = String(offers.availability ?? '')
    .split('/')
    .pop();
  if (!availability) throw new Error('missing availability');
  return { fiyat, paraBirimi: 'TRY', stok: availability, mpn: product.mpn ? String(product.mpn) : undefined };
}

const data = JSON.parse(await readFile(FILE, 'utf8'));
let changed = false;
let failed = 0;

for (const [slug, current] of Object.entries(data.urunler)) {
  try {
    const next = parse(await fetchHtml(current.url));
    const diff = ['fiyat', 'paraBirimi', 'stok'].filter((key) => current[key] !== next[key]);
    if (next.mpn && current.gtin && next.mpn !== current.gtin) {
      console.warn(`WARN ${slug}: mpn ${next.mpn} differs from gtin ${current.gtin} (not changed)`);
    }
    if (diff.length) {
      changed = true;
      console.log(`CHANGED ${slug}: ${diff.map((key) => `${key} ${current[key]} -> ${next[key]}`).join(', ')}`);
      Object.assign(current, { fiyat: next.fiyat, paraBirimi: next.paraBirimi, stok: next.stok });
    } else {
      console.log(`OK ${slug}: ${current.fiyat} ${current.paraBirimi} ${current.stok}`);
    }
  } catch (error) {
    failed++;
    console.error(`FAIL ${slug}: ${error.message}`);
  }
}

if (changed) {
  data.guncelleme = new Date().toISOString().slice(0, 10);
  await writeFile(FILE, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`fiyat.json updated (${data.guncelleme})`);
} else {
  console.log('No changes.');
}

if (failed) {
  console.error(`${failed} product(s) could not be read.`);
  process.exit(1);
}
