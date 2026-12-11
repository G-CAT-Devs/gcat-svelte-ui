#!/usr/bin/env node
/**
 * Validate the built registry output before it is published.
 *
 * Checks that every item in registry.json produced a JSON file, that each item
 * embeds at least one file with non-empty content, and that the discovery index
 * lists exactly the same items.
 *
 * Usage: node scripts/validate-registry.js
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const REGISTRY = resolve(ROOT, 'src/lib/registry');

const errors = [];
const source = JSON.parse(readFileSync(resolve(REGISTRY, 'registry.json'), 'utf-8'));
const items = source.items ?? [];

if (!items.length) errors.push('registry.json has no items');

const names = new Set();
for (const item of items) {
	if (!item.name) errors.push('an item has no name');
	if (names.has(item.name)) errors.push(`${item.name}: duplicate item name`);
	names.add(item.name);

	const builtPath = resolve(REGISTRY, `${item.name}.json`);
	if (!existsSync(builtPath)) {
		errors.push(`${item.name}: ${item.name}.json not found (run registry:build)`);
		continue;
	}

	const built = JSON.parse(readFileSync(builtPath, 'utf-8'));
	if (built.name !== item.name) errors.push(`${item.name}: built name mismatch`);
	if (!built.type?.startsWith('registry:')) errors.push(`${item.name}: invalid type`);
	if (!built.files?.length) errors.push(`${item.name}: built item has no files`);

	for (const file of built.files ?? []) {
		if (!file.path) errors.push(`${item.name}: a file has no path`);
		if (!file.content?.trim()) errors.push(`${item.name}: ${file.path} has empty content`);
		if (!file.type?.startsWith('registry:')) errors.push(`${item.name}: ${file.path} has invalid type`);
	}
}

const indexPath = resolve(REGISTRY, 'index.json');
if (!existsSync(indexPath)) {
	errors.push('index.json not found (run registry:build)');
} else {
	const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
	const listed = new Set((index.items ?? []).map((i) => i.name));
	for (const name of names) if (!listed.has(name)) errors.push(`${name}: missing from index.json`);
	for (const name of listed) if (!names.has(name)) errors.push(`${name}: in index.json but not registry.json`);
}

if (errors.length) {
	console.error(errors.join('\n'));
	process.exit(1);
}
console.log(`registry valid: ${items.length} item(s)`);
