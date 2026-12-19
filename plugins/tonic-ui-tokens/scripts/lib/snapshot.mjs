import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const recordPath = new URL('../inventory-freshness.json', import.meta.url);
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

// Lookup exposes the provenance of the last delivered token change, not the latest build.
function provenance({ themeVersion, reactVersion, sourceRevision, sourceHashes }) {
  return { themeVersion, reactVersion, sourceRevision, sourceHashes };
}

function content(inventory) {
  const meta = { ...inventory.meta };
  for (const key of Object.keys(provenance(meta))) delete meta[key];
  return { ...inventory, meta };
}

function sameInventory(snapshot, current, standalone) {
  if (!snapshot?.meta || !isDeepStrictEqual(content(snapshot), content(current))) return false;
  const previous = provenance(snapshot.meta);
  const latest = provenance(current.meta);
  // Alternate outputs can be generated at a different Git revision.
  if (typeof previous.sourceRevision === 'string') previous.sourceRevision = latest.sourceRevision;
  if (standalone && typeof previous.reactVersion === 'string') previous.reactVersion = latest.reactVersion;
  if (isDeepStrictEqual(previous, latest)) return true;
  // Only the installed snapshot can rely on the repository's delivery record.
  return !standalone && readRecord()?.delivered === digest(provenance(snapshot.meta));
}

function readRecord() {
  if (!existsSync(recordPath)) return null;
  const text = readFileSync(recordPath, 'utf8');
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// Keep CI fingerprints outside the installed skill. Git HEAD and React releases
// alone must not dirty this record. Never use fingerprints instead of comparing tokens.
function freshness(snapshot, current) {
  const { themeVersion, sourceHashes } = current.meta;
  return {
    delivered: digest(provenance(snapshot.meta)),
    inputs: digest({ themeVersion, sourceHashes }),
  };
}

function recordFreshness(snapshot, current) {
  const next = freshness(snapshot, current);
  if (!isDeepStrictEqual(readRecord(), next)) writeFileSync(recordPath, JSON.stringify(next, null, 2) + '\n');
}

export function isFresh(snapshot, current, standalone = false) {
  if (!sameInventory(snapshot, current, standalone)) return false;
  return standalone || isDeepStrictEqual(readRecord(), freshness(snapshot, current));
}

export function updateSnapshot(output, inventoryPath, snapshot, current) {
  const unchanged = sameInventory(snapshot, current, output !== inventoryPath);
  if (!unchanged) {
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, JSON.stringify(current, null, 2) + '\n');
  }
  if (output === inventoryPath) recordFreshness(unchanged ? snapshot : current, current);
  return !unchanged;
}
