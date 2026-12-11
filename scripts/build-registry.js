#!/usr/bin/env node
/**
 * Build shadcn-svelte compatible registry item JSON from registry.json.
 *
 * Each emitted `<name>.json` embeds the source of every file it declares, so a
 * consumer CLI can install the component without fetching anything else.
 * `index.json` lists the items for discovery.
 *
 * Usage: node scripts/build-registry.js
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const REGISTRY_JSON = resolve(ROOT, 'src/lib/registry/registry.json');
const OUT_DIR = resolve(ROOT, 'src/lib/registry');

/** Map a source path to the shadcn registry file type. */
function fileType(path) {
	if (path.endsWith('.svelte')) return 'registry:component';
	if (path.endsWith('.ts') || path.endsWith('.js')) return 'registry:lib';
	if (path.endsWith('.css')) return 'registry:style';
	return 'registry:file';
}

function main() {
	const registry = JSON.parse(readFileSync(REGISTRY_JSON, 'utf-8'));
	const items = registry.items ?? [];
	if (!items.length) {
		console.error('registry.json has no items');
		process.exit(1);
	}

	mkdirSync(OUT_DIR, { recursive: true });

	const built = [];
	for (const item of items) {
		const files = (item.files ?? []).map((file) => {
			const absolute = resolve(ROOT, file.path);
			let content;
			try {
				content = readFileSync(absolute, 'utf-8');
			} catch {
				console.error(`${item.name}: cannot read ${file.path}`);
				process.exit(1);
			}
			return {
				path: file.path,
				type: file.type ?? fileType(file.path),
				content
			};
		});

		if (!files.length) {
			console.error(`${item.name}: declares no files`);
			process.exit(1);
		}

		const out = {
			$schema: 'https://shadcn-svelte.com/schema/registry-item.json',
			name: item.name,
			type: item.type,
			title: item.title,
			description: item.description,
			dependencies: item.dependencies ?? [],
			devDependencies: item.devDependencies ?? [],
			registryDependencies: item.registryDependencies ?? [],
			files
		};

		writeFileSync(resolve(OUT_DIR, `${item.name}.json`), JSON.stringify(out, null, 2) + '\n', 'utf-8');
		built.push(item.name);
		console.log(`built ${item.name}.json (${files.length} file(s))`);
	}

	// Discovery index: metadata only, no file bodies.
	const index = {
		$schema: 'https://shadcn-svelte.com/schema/registry.json',
		name: registry.name,
		homepage: registry.homepage,
		items: items.map(({ name, type, title, description }) => ({ name, type, title, description }))
	};
	writeFileSync(resolve(OUT_DIR, 'index.json'), JSON.stringify(index, null, 2) + '\n', 'utf-8');
	console.log(`built index.json (${built.length} item(s))`);
}

main();
