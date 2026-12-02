import { copyFile, cp, readFile, readdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const readJson = async path => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const [lockfile, inventory] = await Promise.all([
  readJson('package-lock.json'),
  readJson('sbom.npm-lock.cdx.json'),
]);

const reviewed = new Map();
for (const component of inventory.components) {
  const digest = Buffer.from(component.hashes[0].content, 'hex').toString('base64');
  for (const property of component.properties) {
    reviewed.set(property.value, { version: component.version, integrity: `sha512-${digest}` });
  }
  const notices = await readdir(new URL(`LICENSES/${component['bom-ref']}/`, root));
  if (!notices.length) throw new Error(`Missing licence notice for ${component['bom-ref']}`);
}

for (const [path, pin] of Object.entries(lockfile.packages)) {
  if (!path || pin.dev) continue;
  const entry = reviewed.get(path);
  if (entry?.version !== pin.version || entry.integrity !== pin.integrity) {
    throw new Error(`Update the licence evidence and notices for ${path}@${pin.version}`);
  }
}

await Promise.all([
  cp(new URL('LICENSES/', root), new URL('dist/LICENSES/', root), { recursive: true }),
  copyFile(new URL('THIRD_PARTY_NOTICES.md', root), new URL('dist/THIRD_PARTY_NOTICES.md', root)),
]);
