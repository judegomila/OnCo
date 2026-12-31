#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);

const VALUE_FLAGS = new Set([
  '--name',
  '--locales-dir',
  '--source',
  '--model',
  '--batch-size',
  '--pace-ms',
]);

function getFlagArg(name) {
  const idx = args.indexOf(name);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')
    ? args[idx + 1].trim()
    : null;
}

const isAudit = args.includes('--audit');
const isSyncAll = args.includes('--sync');
const skipTranslate = args.includes('--skip-translate');
const overwrite = args.includes('--overwrite') || process.env.OVERWRITE === '1';

let targetCode = '';
for (let i = 0; i < args.length; i++) {
  if (VALUE_FLAGS.has(args[i])) {
    i++;
    continue;
  }
  if (!args[i].startsWith('--')) {
    targetCode = args[i].toLowerCase();
    break;
  }
}

function loadEnvLocal() {
  for (const envFile of ['.env.local', '.env', '.env.production', '.env.development']) {
    if (!fs.existsSync(envFile)) continue;
    for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
      }
    }
  }
}

function resolveLocalesLayout(explicitDir, sourceLocale) {
  const candidates = explicitDir
    ? [explicitDir]
    : ['public/locales', 'locales', 'src/locales', 'src/i18n/locales', 'i18n/locales', 'messages', 'translations'];

  for (const dir of candidates) {
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) continue;
    const enDir = path.join(dir, sourceLocale);
    const enFile = path.join(dir, sourceLocale + '.json');
    if (fs.existsSync(enDir) && fs.statSync(enDir).isDirectory()) {
      return { root: dir, mode: 'directory' };
    }
    if (fs.existsSync(enFile) && fs.statSync(enFile).isFile()) {
      return { root: dir, mode: 'single-file' };
    }
  }

  throw new Error(
    'Could not find a locales directory containing "' + sourceLocale + '/" or "' + sourceLocale + '.json". ' +
    'Pass --locales-dir <path> to specify it explicitly.'
  );
}

function discoverLocales(layout, sourceLocale) {
  const entries = fs.readdirSync(layout.root, { withFileTypes: true });
  if (layout.mode === 'directory') {
    return entries
      .filter((e) => e.isDirectory() && /^[a-z]{2,3}(-[a-z0-9]{2,4})?$/i.test(e.name))
      .map((e) => e.name)
      .sort((a, b) => (a === sourceLocale ? -1 : b === sourceLocale ? 1 : a.localeCompare(b)));
  }
  return entries
    .filter((e) => e.isFile() && /^[a-z]{2,3}(-[a-z0-9]{2,4})?\.json$/i.test(e.name))
    .map((e) => e.name.replace(/\.json$/i, ''))
    .sort((a, b) => (a === sourceLocale ? -1 : b === sourceLocale ? 1 : a.localeCompare(b)));
}

function walkJsonFiles(dir, base = '') {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? base + '/' + e.name : e.name;
    if (e.isDirectory()) {
      out = out.concat(walkJsonFiles(path.join(dir, e.name), rel));
    } else if (e.name.endsWith('.json')) {
      out.push(rel);
    }
  }
  return out.sort();
}

function encodeToken(seg) {
  return String(seg).replace(/~/g, '~0').replace(/\//g, '~1');
}

function flattenStrings(node, pointer = '', out = {}) {
  if (typeof node === 'string') {
    out[pointer] = node;
  } else if (Array.isArray(node)) {
    node.forEach((item, idx) => flattenStrings(item, pointer + '/' + idx, out));
  } else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      flattenStrings(v, pointer + '/' + encodeToken(k), out);
    }
  }
  return out;
}

function applyFlatStrings(template, flatMap, pointer = '') {
  if (typeof template === 'string') {
    return Object.prototype.hasOwnProperty.call(flatMap, pointer) ? flatMap[pointer] : template;
  }
  if (Array.isArray(template)) {
    return template.map((item, idx) => applyFlatStrings(item, flatMap, pointer + '/' + idx));
  }
  if (template && typeof template === 'object') {
    const clone = {};
    for (const [k, v] of Object.entries(template)) {
      clone[k] = applyFlatStrings(v, flatMap, pointer + '/' + encodeToken(k));
    }
    return clone;
  }
  return template;
}

function getAtPointer(obj, pointer) {
  if (pointer === '') return obj;
  const parts = pointer.slice(1).split('/').map((s) => s.replace(/~1/g, '/').replace(/~0/g, '~'));
  let cur = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[p];
  }
  return cur;
}

function getSourceFiles(layout, sourceLocale) {
  if (layout.mode === 'single-file') {
    return [sourceLocale + '.json'];
  }
  return walkJsonFiles(path.join(layout.root, sourceLocale));
}

function readJsonPair(layout, sourceLocale, targetLocale, relFile) {
  if (layout.mode === 'single-file') {
    const srcPath = path.join(layout.root, sourceLocale + '.json');
    const dstPath = path.join(layout.root, targetLocale + '.json');
    const srcJson = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
    const dstJson = fs.existsSync(dstPath) ? JSON.parse(fs.readFileSync(dstPath, 'utf8')) : null;
    return { srcJson, dstJson, dstPath };
  }
  const srcPath = path.join(layout.root, sourceLocale, relFile);
  const dstPath = path.join(layout.root, targetLocale, relFile);
  const srcJson = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
  const dstJson = fs.existsSync(dstPath) ? JSON.parse(fs.readFileSync(dstPath, 'utf8')) : null;
  return { srcJson, dstJson, dstPath };
}

function auditLocale(layout, sourceLocale, code) {
  const files = getSourceFiles(layout, sourceLocale);
  let missingFiles = 0;
  let totalKeys = 0;
  let missingKeys = 0;
  let untranslatedKeys = 0;

  for (const rel of files) {
    const { srcJson, dstJson } = readJsonPair(layout, sourceLocale, code, rel);
    const srcFlat = flattenStrings(srcJson);
    const srcEntries = Object.entries(srcFlat);
    totalKeys += srcEntries.length;

    if (!dstJson) {
      missingFiles++;
      missingKeys += srcEntries.length;
      continue;
    }

    for (const [ptr, srcVal] of srcEntries) {
      const dstVal = getAtPointer(dstJson, ptr);
      if (typeof dstVal !== 'string' || dstVal.trim() === '') {
        missingKeys++;
      } else if (code !== sourceLocale && dstVal === srcVal && srcVal.trim().length > 2) {
        untranslatedKeys++;
      }
    }
  }

  return {
    locale: code,
    files: files.length,
    missingFiles,
    totalKeys,
    missingKeys,
    untranslated: code === sourceLocale ? 0 : untranslatedKeys,
  };
}

const LATIN_LOCALES = new Set([
  'en', 'es', 'fr', 'de', 'nl', 'id', 'gd', 'pt', 'it', 'sw', 'tr', 'vi', 'pl', 'sv', 'no', 'da', 'fi', 'cs', 'ro', 'hu',
]);

function collectPlaceholders(str, acc = new Set()) {
  for (const m of String(str).matchAll(/\{\{[^}]+\}\}|\{[a-zA-Z0-9_]+\}/g)) {
    acc.add(m[0]);
  }
  return acc;
}

async function callGeminiBatch(batchObj, label, activeModel, localeCode, languageName, apiKey, paceMs) {
  const keys = Object.keys(batchObj);
  if (keys.length === 0) return {};

  const properties = {};
  for (const k of keys) properties[k] = { type: 'STRING' };
  const responseSchema = { type: 'OBJECT', properties, required: keys };

  const prompt =
    'Translate each string value from English into ' + languageName + ' (' + localeCode + ') ' +
    'for an oncology intelligence and cancer research platform. ' +
    'Output pure ' + languageName + ' only (never mix characters from unrelated scripts). ' +
    'Keep every {{variable}} or {variable} placeholder, HTML tag, URL, gene/protein symbol, ' +
    'clinical trial ID, and scientific unit unchanged. Do not change any JSON keys.\n\n' +
    JSON.stringify(batchObj, null, 2);

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(activeModel) + ':generateContent?key=' + encodeURIComponent(apiKey);

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0,
        responseMimeType: 'application/json',
        responseSchema,
      },
    }),
  });

  if (!res.ok) {
    throw new Error('HTTP ' + res.status + ' on ' + label + ' (' + activeModel + '): ' + (await res.text()).slice(0, 220));
  }

  const data = await res.json();
  const parsed = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || '');

  for (const k of keys) {
    if (typeof parsed[k] !== 'string') {
      throw new Error('Missing key ' + k + ' in ' + label);
    }
    for (const ph of collectPlaceholders(batchObj[k])) {
      if (!parsed[k].includes(ph)) {
        throw new Error('Missing placeholder ' + ph + ' on ' + k + ' in ' + label);
      }
    }
    if (
      LATIN_LOCALES.has(localeCode.split('-')[0]) &&
      /[\u3040-\u30ff\u4e00-\u9fff\u0600-\u06ff\u0900-\u097f\u0400-\u04ff]/.test(parsed[k])
    ) {
      throw new Error('Foreign script bleed on ' + k + ' in ' + label);
    }
  }

  if (paceMs > 0) {
    await new Promise((r) => setTimeout(r, paceMs));
  }
  return parsed;
}

async function withRetryBatch(batchObj, label, opts) {
  const delays = new Array(3000, 6000, 12000, 20000, 30000, 45000);
  const fallbackModels = [opts.model, 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];
  for (let i = 0; i < delays.length; i++) {
    const activeModel = fallbackModels[Math.min(i, fallbackModels.length - 1)];
    try {
      return await callGeminiBatch(
        batchObj,
        label,
        activeModel,
        opts.localeCode,
        opts.languageName,
        opts.apiKey,
        opts.paceMs
      );
    } catch (e) {
      if (i === delays.length - 1) throw e;
console.warn('  Retry ' + (i + 1) + '/' + delays.length + ' (' + activeModel + '): ' + e.message.slice(0, 115));
await new Promise((r) => setTimeout(r, delays[i]));
}
}
}
async function syncLocale(layout, sourceLocale, localeCode, languageName, opts) {
const files = getSourceFiles(layout, sourceLocale);
let filesUpdated = 0;
let keysTranslated = 0;
let keysSeeded = 0;
for (const rel of files) {
const { srcJson, dstJson, dstPath } = readJsonPair(layout, sourceLocale, localeCode, rel);
const srcFlat = flattenStrings(srcJson);
const existingFlat = {};
const toTranslate = {};
for (const [ptr, srcVal] of Object.entries(srcFlat)) {
const existingVal = dstJson ? getAtPointer(dstJson, ptr) : undefined;
const hasExisting = typeof existingVal === 'string' && existingVal.trim() !== '';
const isUntranslatedCopy = hasExisting && existingVal === srcVal && srcVal.trim().length > 2;
if (hasExisting && !overwrite && (!isUntranslatedCopy || !opts.translateUntranslated)) {
existingFlat[ptr] = existingVal;
} else if (srcVal.trim() === '') {
existingFlat[ptr] = srcVal;
} else {
toTranslate[ptr] = srcVal;
}
}
const pendingKeys = Object.keys(toTranslate);
let resolvedFlat = { ...existingFlat };
if (pendingKeys.length > 0) {
if (opts.canTranslate) {
const batchSize = opts.batchSize;
for (let i = 0; i < pendingKeys.length; i += batchSize) {
const sliceKeys = pendingKeys.slice(i, i + batchSize);
const batch = {};
for (const k of sliceKeys) batch[k] = toTranslate[k];
const batchLabel =
pendingKeys.length > batchSize
? rel + '[' + i + '..' + (i + sliceKeys.length - 1) + ']'
: rel;
const translated = await withRetryBatch(batch, batchLabel, {
...opts,
localeCode,
languageName,
});
Object.assign(resolvedFlat, translated);
keysTranslated += sliceKeys.length;
}
} else {
Object.assign(resolvedFlat, toTranslate);
keysSeeded += pendingKeys.length;
}
}
const mergedTree = applyFlatStrings(srcJson, resolvedFlat);
const nextContent = JSON.stringify(mergedTree, null, 2) + '\n';
const prevContent = fs.existsSync(dstPath) ? fs.readFileSync(dstPath, 'utf8') : '';
if (nextContent !== prevContent) {
fs.mkdirSync(path.dirname(dstPath), { recursive: true });
fs.writeFileSync(dstPath, nextContent, 'utf8');
filesUpdated++;
}
}
return { filesUpdated, keysTranslated, keysSeeded };
}
function printUsage() {
console.error(
'Usage:\n' +
'  node scripts/onco-add-locale.mjs --audit [code] [--locales-dir ]\n' +
'  node scripts/onco-add-locale.mjs --sync [--skip-translate] [--overwrite] [--locales-dir ]\n' +
'  node scripts/onco-add-locale.mjs  [--name "Japanese"] [--skip-translate] [--overwrite] [--locales-dir ]'
);
}
async function main() {
loadEnvLocal();
const sourceLocale = (getFlagArg('--source') || 'en').toLowerCase();
const layout = resolveLocalesLayout(getFlagArg('--locales-dir'), sourceLocale);
const apiKey = process.env.GEMINI_API_KEY || '';
const model = getFlagArg('--model') || process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
const batchSize = Number(getFlagArg('--batch-size') || 35);
const paceMs = Number(getFlagArg('--pace-ms') || process.env.PACE_MS || 2000);
const canTranslate = !skipTranslate && Boolean(apiKey);
if (isAudit) {
const discovered = discoverLocales(layout, sourceLocale);
const codes = targetCode ? [targetCode] : discovered;
console.log('Locales root: ' + layout.root + ' (' + layout.mode + ' layout)');
console.table(codes.map((c) => auditLocale(layout, sourceLocale, c)));
process.exit(0);
}
if (isSyncAll) {
const codes = discoverLocales(layout, sourceLocale).filter((c) => c !== sourceLocale);
if (codes.length === 0) {
console.log('No non-' + sourceLocale + ' locales found in ' + layout.root + '. Pass a locale code (e.g. "es") to create one.');
process.exit(0);
}
console.log('Syncing ' + codes.length + ' locale(s) in ' + layout.root + ' (' + (canTranslate ? 'Gemini translation enabled' : 'schema seed mode') + ')...');
for (const code of codes) {
const res = await syncLocale(layout, sourceLocale, code, code.toUpperCase(), {
canTranslate,
apiKey,
model,
batchSize,
paceMs,
translateUntranslated: true,
});
console.log('  [' + code + '] filesUpdated=' + res.filesUpdated + ', translated=' + res.keysTranslated + ', seeded=' + res.keysSeeded);
}
console.table(discoverLocales(layout, sourceLocale).map((c) => auditLocale(layout, sourceLocale, c)));
process.exit(0);
}
if (!targetCode || !/^[a-z]{2,3}(-[a-z0-9]{2,4})?$/.test(targetCode)) {
printUsage();
process.exit(1);
}
if (targetCode === sourceLocale) {
console.error('Target locale "' + targetCode + '" matches source locale "' + sourceLocale + '". Nothing to do.');
process.exit(1);
}
const languageName = getFlagArg('--name') || targetCode.toUpperCase();
console.log(
'[1/2] Extending & ' +
(canTranslate ? 'translating into ' + languageName + ' (' + targetCode + ')' : 'seeding ' + targetCode + ' from ' + sourceLocale) +
' in ' + layout.root + ' (' + layout.mode + ')...'
);
const res = await syncLocale(layout, sourceLocale, targetCode, languageName, {
canTranslate,
apiKey,
model,
batchSize,
paceMs,
translateUntranslated: true,
});
console.log(
'      Done: filesUpdated=' + res.filesUpdated + ', keysTranslated=' + res.keysTranslated + ', keysSeeded=' + res.keysSeeded
);
console.log('[2/2] Audit summary:');
console.table([auditLocale(layout, sourceLocale, targetCode)]);
}
main().catch((err) => {
console.error(err);
process.exit(1);
});
