// Builds @cg/tokens from the Tokens Studio export (tokens.json).
// Output: dist/tokens.css, dist/text.css, dist/tokens.ts, dist/tokens.json
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import StyleDictionary from 'style-dictionary';
import { register } from '@tokens-studio/sd-transforms';

const PREFIX = 'cg';
const MOBILE_MAX = '767px'; // mobile values apply below 768px
const FONT_FALLBACK = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

register(StyleDictionary);

// ---------- custom transforms ----------
const PX_GROUPS = ['space', 'radius', 'border-width', 'progress-circle', 'date-picker'];
const isPxToken = (t) =>
    PX_GROUPS.includes(t.path[0]) ||
    (t.path[0] === 'font' && ['size', 'line-height', 'letter-spacing'].includes(t.path[1]));

// Variable name = the Figma "Web" code syntax, e.g. "var(--cg-color-brand-primary)" -> "cg-color-brand-primary".
// (Style Dictionary's css/variables format adds the leading "--" itself.)
// Tokens without a code syntax (elevations, gradients, generated font styles) fall back to the token path.
const CODE_SYNTAX_RE = /^var\(\s*--([\w-]+)\s*\)$/;
StyleDictionary.registerTransform({
    name: 'cg/name',
    type: 'name',
    transform: (t) => {
        const web = t.$extensions?.['com.figma.codeSyntax']?.Web;
        if (web === undefined) return [PREFIX, ...t.path].join('-').toLowerCase();
        const m = String(web).trim().match(CODE_SYNTAX_RE);
        if (!m) throw new Error(`${t.path.join('.')}: codeSyntax.Web must look like "var(--${PREFIX}-...)", got "${web}"`);
        if (!m[1].startsWith(`${PREFIX}-`))
            throw new Error(`${t.path.join('.')}: codeSyntax.Web "${web}" does not start with --${PREFIX}-`);
        return m[1];
    },
});

StyleDictionary.registerTransform({
    name: 'cg/px',
    type: 'value',
    filter: isPxToken,
    transform: (t) => (typeof t.$value === 'number' ? `${t.$value}px` : t.$value),
});

StyleDictionary.registerTransform({
    name: 'cg/fontFamily',
    type: 'value',
    filter: (t) => t.path[0] === 'font' && t.path[1] === 'family',
    transform: (t) => `"${t.$value}", ${FONT_FALLBACK}`,
});

StyleDictionary.registerTransformGroup({
    name: 'cg/css',
    transforms: [
        'ts/opacity',
        'ts/size/lineheight',
        'ts/typography/fontWeight',
        'ts/color/modifiers',
        'ts/color/css/hexrgba',
        'attribute/cti',
        'cg/name',
        'cg/px',
        'cg/fontFamily',
    ],
});

// ---------- read and prepare the token sets ----------
const raw = JSON.parse(readFileSync('./tokens.json', 'utf8'));

// ---------- font weight + style ----------
// Figma stores one value such as "Bold Italic". CSS needs two: font-weight 700 and font-style italic.
const WEIGHTS = {
    thin: 100, extralight: 200, light: 300, regular: 400, normal: 400,
    medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900,
};
const isItalic = (name) => /italic/i.test(name);

function weightNumber(name) {
    if (/^[1-9]00$/.test(String(name))) return Number(name);
    const key = String(name).toLowerCase().replace(/italic/g, '').replace(/[\s_-]+/g, '');
    const w = WEIGHTS[key || 'regular'];
    if (!w) throw new Error(`Unknown font weight "${name}". Add it to WEIGHTS in build.js or fix it in Figma.`);
    return w;
}

// 1) font.weight.*: "Bold Italic" is two things, so split it. Weights keep only the number
//    (bold = 700). The italic variants are dropped: italic is not a weight, it is a font style.
const fontWeights = raw['font/default'].font.weight;
for (const key of Object.keys(fontWeights)) {
    const token = fontWeights[key];
    if (isItalic(token.$value) || /italic$/.test(key)) {
        delete fontWeights[key];
    } else {
        token.$value = String(weightNumber(token.$value));
    }
}

// 2) Two shared font-style tokens that typography styles point at.
raw['font/default'].font.style = {
    normal: { $value: 'normal', $type: 'text' },
    italic: { $value: 'italic', $type: 'text' },
};

// 3) typography.<name>.font-weight may point at "bold-italic". Point it at "bold" instead,
//    and set typography.<name>.font-style to the normal/italic token.
for (const setName of ['typography/desktop', 'typography/mobile']) {
    for (const [name, group] of Object.entries(raw[setName].typography)) {
        const w = group['font-weight']?.$value;
        if (w === undefined) continue;
        const ref = String(w).match(/^\{font\.weight\.(.+)\}$/);
        const italic = ref ? /italic$/.test(ref[1]) : isItalic(w);
        if (ref) {
            const plainKey = ref[1].replace(/-?italic$/, '') || 'regular';
            if (!fontWeights[plainKey])
                throw new Error(`typography.${name}: "${ref[1]}" needs font.weight.${plainKey}, which does not exist in Figma.`);
            group['font-weight'].$value = `{font.weight.${plainKey}}`;
        } else {
            group['font-weight'].$value = `{font.weight.${[...Object.keys(fontWeights)].find((k) => Number(fontWeights[k].$value) === weightNumber(w))}}`;
        }
        group['font-style'] = { $value: italic ? '{font.style.italic}' : '{font.style.normal}', $type: 'text' };
    }
}


function merge(target, source) {
    for (const [k, v] of Object.entries(source)) {
        if (v && typeof v === 'object' && !Array.isArray(v) && !('$value' in v)) {
            target[k] = merge(target[k] ?? {}, v);
        } else {
            target[k] = v;
        }
    }
    return target;
}
const combine = (...parts) => parts.reduce((acc, p) => merge(acc, p), {});

// 8-digit hex (#rrggbbaa) -> rgba()
function toRgba(hex) {
    const h = hex.replace('#', '');
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    const a = h.length === 8 ? +(n(6) / 255).toFixed(2) : 1;
    return `rgba(${n(0)}, ${n(2)}, ${n(4)}, ${a})`;
}

// Figma shadows are stored as x / y / blur / spread / color pieces.
// Turn each elevation into one CSS box-shadow value (layers "0", "1" are joined with commas).
function buildElevations(elevation) {
    const layerToCss = (l) =>
        `${l.type.$value === 'innerShadow' ? 'inset ' : ''}${l.x.$value}px ${l.y.$value}px ` +
        `${l.blur.$value}px ${l.spread.$value}px ${toRgba(l.color.$value)}`;
    const out = {};
    for (const [name, group] of Object.entries(elevation)) {
        const layers = group.color ? [group] : Object.keys(group).sort().map((k) => group[k]);
        out[name] = { $value: layers.map(layerToCss).join(', '), $type: 'shadow-css' };
    }
    return out;
}

// color/light also holds Figma "text style" exports (text, fontWeights, fontSize ...).
// Those are not design tokens (typography/* replaces them), so only keep these parts:
const lightSet = raw['color/light'];
const lightColors = { color: lightSet.color, gradient: lightSet.gradient };
const elevation = { elevation: buildElevations(lightSet.elevation) };

const base = combine(
    raw['palette/default'], raw['font/default'], raw['radius/default'],
    raw['border-width/default'], raw['component/default'],
);

const sets = {
    light: combine(base, lightColors, elevation, raw['typography/desktop'], raw['space/desktop']),
    dark: combine(base, lightColors, raw['color/dark']),
    mobile: combine(base, raw['typography/mobile'], raw['space/mobile']),
};

// ---------- run Style Dictionary for one set ----------
const everything = () => true;

async function cssVars(tokens, filter) {
    const sd = new StyleDictionary({
        tokens,
        platforms: {
            css: {
                transformGroup: 'cg/css',
                prefix: PREFIX,
                files: [{
                    destination: 'x.css',
                    format: 'css/variables',
                    filter,
                    options: { outputReferences: true, showFileHeader: false },
                }],
            },
        },
    });
    const [file] = await sd.formatPlatform('css');
    const vars = new Map();
    for (const line of file.output.split('\n')) {
        const m = line.match(/^\s*(--[\w-]+):\s*(.+?);(?:\s*\/\*.*\*\/)?\s*$/); // ignore trailing comments
        if (m) {
            // two tokens with the same code syntax would silently overwrite each other
            if (vars.has(m[1])) {
                console.error(`\nDUPLICATE VARIABLE NAME: ${m[1]} is produced by more than one token (check codeSyntax.Web in tokens.json).`);
                process.exit(1);
            }
            vars.set(m[1], m[2]);
        }
    }
    return vars;
}

// keep only the variables whose name starts with one of the prefixes
const pick = (vars, prefixes) => new Map([...vars].filter(([k]) => prefixes.some((p) => k.startsWith(p))));

const light = await cssVars(sets.light, everything);
const darkAll = pick(await cssVars(sets.dark, everything), ['--cg-color-']);
const mobileAll = pick(await cssVars(sets.mobile, everything), ['--cg-space-', '--cg-typography-']);

// only keep what actually differs from light/desktop
const onlyChanged = (all) => new Map([...all].filter(([k, v]) => light.get(k) !== v));
const dark = onlyChanged(darkAll);
const mobile = onlyChanged(mobileAll);

// ---------- checks (the build fails instead of shipping a wrong value) ----------
// Values are aliases like var(--cg-font-weight-bold). Follow them to the final value to check it.
function validate(all) {
    const errors = [];
    const finalValue = (name, seen = new Set()) => {
        let v = all.get(name);
        const m = v?.match(/^var\((--[\w-]+)\)$/);
        if (!m) return v;
        if (seen.has(name)) { errors.push(`${name}: alias loop`); return v; }
        seen.add(name);
        if (!all.has(m[1])) { errors.push(`${name}: points at ${m[1]}, which does not exist`); return v; }
        return finalValue(m[1], seen);
    };
    for (const name of all.keys()) {
        const value = finalValue(name);
        if (/[{}]/.test(value)) errors.push(`${name}: unresolved reference "${value}"`);
        for (const ref of value.matchAll(/var\((--[\w-]+)\)/g))
            if (!all.has(ref[1])) errors.push(`${name}: uses ${ref[1]}, which does not exist`);
        if (/-font-weight(-|$)/.test(name) && !/^[1-9]00$/.test(value))
            errors.push(`${name}: unknown font weight "${value}"`);
        if (/-font-style(-|$)/.test(name) && !/^(normal|italic)$/.test(value))
            errors.push(`${name}: unknown font style "${value}"`);
        const isDim =
            /^--cg-(space|radius|border-width|progress-circle|date-picker)-/.test(name) ||
            /^--cg-font-(size|line-height|letter-spacing)-/.test(name) ||
            /^--cg-typography-.*-(font-size|line-height|letter-spacing)$/.test(name);
        if (isDim && !/^-?\d*\.?\d+px$/.test(value)) errors.push(`${name}: dimension without unit "${value}"`);
    }
    if (errors.length) {
        console.error('\nTOKEN CHECKS FAILED:\n' + errors.map((e) => '  - ' + e).join('\n'));
        process.exit(1);
    }
}
validate(new Map([...light, ...dark, ...mobile]));

// ---------- write the files ----------
const block = (vars, indent = '  ') =>
    [...vars].map(([k, v]) => `${indent}${k}: ${v};`).join('\n');

const isPalette = ([k]) => k.startsWith('--cg-palette-');
const palette = new Map([...light].filter(isPalette));
const semantic = new Map([...light].filter((e) => !isPalette(e)));

const css = `/* @cg/tokens: generated from tokens.json. Do not edit by hand. */

:root {
  /* Palette: raw colour steps. Only the tokens below point at these. Never use them in components. */
${block(palette)}

  /* Tokens: use these. Aliases like var(--cg-palette-primary-500) keep the link to the palette. */
${block(semantic)}
}

[data-theme="dark"] {
${block(dark)}
}

@media (max-width: ${MOBILE_MAX}) {
  :root {
${block(mobile, '    ')}
  }
}
`;

// ---------- text classes: .cg-text-<style> for every text style ----------
// Each class only reads the --cg-typography-* variables, so dark/mobile switching is automatic.
const TEXT_PROPS = ['font-family', 'font-weight', 'font-style', 'font-size', 'line-height', 'letter-spacing'];
const textStyles = [...light.keys()]
    .map((k) => k.match(/^--cg-typography-(.+)-font-family$/)?.[1])
    .filter(Boolean);

const textErrors = [];
const textRules = textStyles.map((style) => {
    const lines = TEXT_PROPS.map((prop) => {
        const variable = `--cg-typography-${style}-${prop}`;
        if (!light.has(variable)) textErrors.push(`text style "${style}" is missing ${variable}`);
        return `  ${prop}: var(${variable});`;
    });
    return `.cg-text-${style} {\n${lines.join('\n')}\n}`;
});
if (textErrors.length) {
    console.error('\nTEXT STYLE CHECKS FAILED:\n' + textErrors.map((e) => '  - ' + e).join('\n'));
    process.exit(1);
}

const textCss = `/* @cg/tokens: text styles generated from tokens.json. Do not edit by hand.
   Use as: <h1 class="cg-text-heading-1">. Import tokens.css first. */

${textRules.join('\n\n')}
`;

const names = [...semantic.keys()]; // palette is internal, so it is not in the typed list
const ts = `// @cg/tokens: generated from tokens.json. Do not edit by hand.
export const cgTokens = [
${names.map((n) => `  '${n}',`).join('\n')}
] as const;

export type CgToken = (typeof cgTokens)[number];

/** cgVar('--cg-color-brand-primary') -> 'var(--cg-color-brand-primary)' */
export const cgVar = (name: CgToken) => \`var(\${name})\` as const;
`;

mkdirSync('tokens', { recursive: true });
writeFileSync('tokens/tokens.css', css);
writeFileSync('tokens/text.css', textCss);
writeFileSync('tokens/tokens.ts', ts);

console.log(`text.css    ${textStyles.length} classes: ${textStyles.map((n) => '.cg-text-' + n).join(', ')}`);
console.log(`tokens.css  light: ${light.size}  dark overrides: ${dark.size}  mobile overrides: ${mobile.size}`);