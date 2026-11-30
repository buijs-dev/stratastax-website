// Bundles the OpenAPI specs of stratastax-contract into public/openapi/ (npm run openapi, and before every build).
//
// stratastax-contract is the only source of the specs: they are split into a file per path and component there, and
// each root document is bundled here into one file, with the same tool the contract uses (Redocly). The result is not
// committed, so the site always shows what the contract holds. Linting stays in the contract's own CI.
//
// The contract is found in STX_CONTRACT_DIR, else in _sources/stratastax-contract (CI, see .github/workflows/pages.yml),
// else in ../../stratastax-contract (a local checkout next to the stratastax folder).
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

/** The specs that the site publishes, by their root document in stratastax-openapi/src/. */
const specs = [
    { name: 'platform', file: 'stratastax.platform.api-v1.yaml' },
    { name: 'catalog', file: 'stratastax.catalog.api-v1.yaml' },
    { name: 'i18n', file: 'stratastax.i18n.api-v1.yaml' },
];

const candidates = [process.env.STX_CONTRACT_DIR, join(root, '_sources/stratastax-contract'), join(root, '../../stratastax-contract')]
    .filter(Boolean)
    .map((dir) => resolve(root, dir));
const contract = candidates.find((dir) => existsSync(join(dir, 'stratastax-openapi/src')));
if (!contract) {
    console.error('stratastax-contract not found. Set STX_CONTRACT_DIR, or check it out at one of:');
    for (const dir of candidates) console.error(`  ${dir}`);
    process.exit(1);
}

const sources = join(contract, 'stratastax-openapi');
const out = join(root, 'public/openapi');
const redocly = join(root, 'node_modules/.bin/redocly');
console.log(`OpenAPI from ${contract}`);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const index = specs.map(({ name, file }) => {
    const input = join(sources, 'src', file);
    if (!existsSync(input)) {
        console.error(`${file} is missing in ${join(sources, 'src')}`);
        process.exit(1);
    }
    const target = join(out, file);
    // Run in stratastax-openapi, so Redocly reads the contract's own redocly.yaml, as the contract's build does.
    execFileSync(redocly, ['bundle', input, '-o', target], { cwd: sources, stdio: ['ignore', 'ignore', 'inherit'] });

    const text = readFileSync(target, 'utf8');
    const info = (key) => text.match(new RegExp(`^  ${key}: (.+)$`, 'm'))?.[1]?.replace(/^['"]|['"]$/g, '');
    const entry = {
        name,
        file,
        title: info('title'),
        version: info('version'),
        sha256: createHash('sha256').update(text).digest('hex'),
    };
    if (!entry.title || !entry.version) {
        console.error(`${file}: no info.title or info.version in the bundle`);
        process.exit(1);
    }
    console.log(`  ${file}: ${entry.title} ${entry.version}`);
    return entry;
});

writeFileSync(join(out, 'index.json'), `${JSON.stringify(index, null, 2)}\n`);
