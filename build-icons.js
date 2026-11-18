// Builds icons/index.ts from the SVG files in icons/base.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const SRC = 'icons/base';
const OUT = 'icons/index.ts';
const GREY = /#6B7280/gi; // Figma color/icon/default -> follows the text color
const RESERVED = new Set(['delete', 'package', 'import', 'export', 'switch', 'case', 'default', 'new', 'class', 'function', 'return', 'var', 'let', 'const', 'type']);

const toId = (name) => {
    let id = name.replace(/-+([a-z0-9])/g, (_, c) => c.toUpperCase());
    if (/^[0-9]/.test(id)) id = 'icon' + id[0].toUpperCase() + id.slice(1);
    if (RESERVED.has(id)) id += 'Icon';
    return id;
};

const files = readdirSync(SRC).filter((f) => f.endsWith('.svg')).sort();
const used = new Map();
const exports = [];
const entries = [];

for (const file of files) {
    const name = file.replace(/\.svg$/, '');
    const id = toId(name);
    if (used.has(id)) throw new Error(`Name clash: "${name}" and "${used.get(id)}" both become "${id}"`);
    used.set(id, name);

    const svg = readFileSync(`${SRC}/${file}`, 'utf8')
        .replace(GREY, 'currentColor')
        .replace(/<svg([^>]*)>/, (m, attrs) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, '')}>`)
        .replace(/\s*\n\s*/g, '')
        .trim()
        .replace(/'/g, "\\'");

    exports.push(`export const ${id} = '${svg}';`);
    entries.push(`  '${name}': ${id},`);
}

const out = `// Generated from icons/base by build-icons.js. Do not edit by hand.
${exports.join('\n')}

export const icons = {
${entries.join('\n')}
} as const;

export type IconName = keyof typeof icons;
`;

writeFileSync(OUT, out);
console.log(`icons/index.ts  ${files.length} icons`);