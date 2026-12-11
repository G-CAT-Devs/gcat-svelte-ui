#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const registry = JSON.parse(readFileSync(resolve(root, 'src/lib/registry/registry.json'), 'utf8'));
const errors = [];
const names = new Set();
for (const item of registry.items ?? []) {
	if (!item.name || names.has(item.name)) errors.push(`missing or duplicate item name: ${item.name}`);
	names.add(item.name);
	if (!item.type?.startsWith('registry:')) errors.push(`${item.name}: invalid type`);
	if (!item.files?.length) errors.push(`${item.name}: has no files`);
	for (const file of item.files ?? []) {
		if (!existsSync(resolve(root, file.path))) errors.push(`${item.name}: missing ${file.path}`);
	}
	const generated = resolve(root, `src/lib/registry/${item.name}.json`);
	if (!existsSync(generated)) errors.push(`${item.name}: generated JSON not found (run pnpm registry:build)`);
}
if (errors.length) {
	console.error(errors.join('\n'));
	process.exit(1);
}
console.log(`registry valid: ${registry.items.length} items`);
