#!/usr/bin/env node
// Build registry item JSON files from registry.json
// Usage: node scripts/build-registry.js
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { resolve, dirname } from 'path';

const ROOT = resolve(import.meta.dirname, '..');
const REGISTRY_JSON = resolve(ROOT, 'src/lib/registry/registry.json');
const OUT_DIR = resolve(ROOT, 'src/lib/registry');

function main() {
	const reg = JSON.parse(readFileSync(REGISTRY_JSON, 'utf-8'));
	if (!reg.items?.length) {
		console.error('No items in registry.json');
		process.exit(1);
	}

	// Ensure output dir
	mkdirSync(OUT_DIR, { recursive: true });

	for (const item of reg.items) {
		const out = resolve(OUT_DIR, `${item.name}.json`);
		writeFileSync(out, JSON.stringify(item, null, 2) + '\n', 'utf-8');
		console.log(`generated ${item.name}.json`);
	}

	// Write index.json with all items
	const index = resolve(OUT_DIR, 'index.json');
	writeFileSync(index, JSON.stringify({ items: reg.items }, null, 2) + '\n', 'utf-8');
	console.log('generated index.json');
}

main();
