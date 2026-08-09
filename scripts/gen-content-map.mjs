#!/usr/bin/env node
/**
 * Generates docs/content-map.md — the agent-facing map of the site.
 *
 * The map has two halves:
 *   1. Pages: every static page, its content files, and the sections it renders.
 *   2. Sections catalog: every component in src/components/sections with its
 *      full Props shape (expanded from the TypeScript types) and a real
 *      content-JSON example taken from a page that uses it.
 *
 * Everything is derived from the code except the one-line visual descriptions,
 * which live in scripts/content-map.notes.json. When a new section is added,
 * this script warns until a description is written for it.
 *
 * Run: npm run gen:map
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SECTIONS_DIR = path.join(ROOT, 'src', 'components', 'sections');
const LOCALE_DIR = path.join(ROOT, 'src', 'app', '[locale]');
const NOTES_PATH = path.join(ROOT, 'scripts', 'content-map.notes.json');
const OUT_PATH = path.join(ROOT, 'docs', 'content-map.md');

/** Category display order; anything not listed goes after, alphabetically. */
const CATEGORY_ORDER = [
  'banners',
  'contents',
  'sliders',
  'galleries',
  'comparisons',
  'lists',
  'collections',
  'maps',
  'forms',
  'components',
];

const notes = JSON.parse(fs.readFileSync(NOTES_PATH, 'utf8'));

// ---------------------------------------------------------------------------
// Collect files
// ---------------------------------------------------------------------------

/** Top-level section files: src/components/sections/<category>/<name>.tsx.
 *  Files inside a category's components/ subfolder are internal helpers and
 *  are skipped. The shared sections/components/ folder IS included, as the
 *  "shared building blocks" category. */
function collectSectionFiles() {
  const result = [];
  for (const category of fs.readdirSync(SECTIONS_DIR)) {
    const categoryDir = path.join(SECTIONS_DIR, category);
    if (!fs.statSync(categoryDir).isDirectory()) continue;
    for (const file of fs.readdirSync(categoryDir)) {
      if (!file.endsWith('.tsx')) continue;
      result.push({
        category,
        relPath: `${category}/${file}`,
        absPath: path.join(categoryDir, file),
      });
    }
  }
  return result;
}

/** Pages: the [locale] homepage plus every child dir with content/en.json. */
function collectPages() {
  const pages = [];
  if (fs.existsSync(path.join(LOCALE_DIR, 'content', 'en.json'))) {
    pages.push({ slug: '', dir: LOCALE_DIR });
  }
  for (const entry of fs.readdirSync(LOCALE_DIR)) {
    const dir = path.join(LOCALE_DIR, entry);
    if (entry.startsWith('[') || !fs.statSync(dir).isDirectory()) continue;
    if (!fs.existsSync(path.join(dir, 'content', 'en.json'))) continue;
    if (!fs.existsSync(path.join(dir, 'page.tsx'))) continue;
    pages.push({ slug: entry, dir });
  }
  return pages;
}

/** Tenant pages: every page.tsx under src/app/<tenant>/. They never appear in
 *  the Pages table, but their section usage is recorded so shared sections
 *  show which tenants render them (blast radius — see docs/tenants.md). */
function collectTenantPages() {
  const result = [];
  for (const tenant of [
    'uzbekistan',
    'uzbekistan-promo',
    'turkmenistan',
    'tajikistan',
  ]) {
    const base = path.join(ROOT, 'src', 'app', tenant);
    if (!fs.existsSync(base)) continue;
    const stack = [base];
    while (stack.length) {
      const dir = stack.pop();
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) stack.push(full);
        else if (entry.name === 'page.tsx') {
          result.push({ slug: `tenant:${tenant}`, dir });
        }
      }
    }
  }
  return result;
}

const sectionFiles = collectSectionFiles();
const pages = collectPages();
const tenantPages = collectTenantPages();

// ---------------------------------------------------------------------------
// TypeScript program
// ---------------------------------------------------------------------------

const configFile = ts.readConfigFile(
  path.join(ROOT, 'tsconfig.json'),
  ts.sys.readFile
);
const parsedConfig = ts.parseJsonConfigFileContent(
  configFile.config,
  ts.sys,
  ROOT
);

const rootNames = [
  ...sectionFiles.map(f => f.absPath),
  ...pages.map(p => path.join(p.dir, 'page.tsx')),
  ...tenantPages.map(p => path.join(p.dir, 'page.tsx')),
];
const program = ts.createProgram({ rootNames, options: parsedConfig.options });
const checker = program.getTypeChecker();

// ---------------------------------------------------------------------------
// Props extraction
// ---------------------------------------------------------------------------

const F = ts.TypeFlags;
const MAX_DEPTH = 6;

function isFromNodeModules(type) {
  const symbol = type.aliasSymbol ?? type.getSymbol?.();
  const declarations = symbol?.declarations ?? [];
  return declarations.some(d =>
    d.getSourceFile().fileName.includes('node_modules')
  );
}

/** Joins union member displays; collapses the `false | true` pair to `boolean`. */
function joinUnion(parts) {
  const unique = [...new Set(parts)];
  if (unique.includes('false') && unique.includes('true')) {
    const rest = unique.filter(p => p !== 'false' && p !== 'true');
    return ['boolean', ...rest].join(' | ');
  }
  return unique.join(' | ');
}

/** Renders a type as readable, JSON-oriented TypeScript. Object shapes are
 *  expanded recursively so an agent can write the content JSON without
 *  opening the component. Library types (ReactNode, ...) stay by name. */
function displayType(type, depth, seen) {
  if (
    type.flags &
    (F.StringLike |
      F.NumberLike |
      F.BooleanLike |
      F.EnumLike |
      F.Undefined |
      F.Null |
      F.Any |
      F.Unknown |
      F.Never |
      F.VoidLike |
      F.ESSymbolLike)
  ) {
    return checker.typeToString(type);
  }

  // Arrays and tuples come before the node_modules check — the Array symbol
  // itself lives in the TS lib, but the element type is usually ours.
  if (checker.isTupleType(type)) {
    const args = checker.getTypeArguments(type);
    return `[${args.map(t => displayType(t, depth, seen)).join(', ')}]`;
  }

  if (checker.isArrayType(type)) {
    const element = checker.getTypeArguments(type)[0];
    const inner = displayType(element, depth, seen);
    return inner.includes('\n') ? `Array<${inner}>` : `${inner}[]`;
  }

  if (isFromNodeModules(type)) return checker.typeToString(type);

  if (type.isUnion()) {
    return joinUnion(type.types.map(t => displayType(t, depth, seen)));
  }

  if (type.getCallSignatures().length > 0) return checker.typeToString(type);

  if (type.flags & F.Object || type.isIntersection()) {
    if (depth >= MAX_DEPTH || seen.has(type)) return checker.typeToString(type);
    seen.add(type);

    const props = type.getProperties();
    const indexInfos = checker.getIndexInfosOfType(type);
    if (props.length === 0 && indexInfos.length === 0) {
      seen.delete(type);
      return checker.typeToString(type);
    }

    const pad = '  '.repeat(depth + 1);
    const lines = [];
    for (const prop of props) {
      const optional = (prop.flags & ts.SymbolFlags.Optional) !== 0;
      const location = prop.valueDeclaration ?? prop.declarations?.[0];
      const propType = checker.getTypeOfSymbolAtLocation(
        prop,
        location ?? type.symbol?.declarations?.[0]
      );
      const display = displayPropType(propType, optional, depth + 1, seen);
      const doc = ts
        .displayPartsToString(prop.getDocumentationComment(checker))
        .split('\n')[0]
        .trim();
      lines.push(
        `${pad}${prop.name}${optional ? '?' : ''}: ${display};${doc ? ` // ${doc}` : ''}`
      );
    }
    for (const info of indexInfos) {
      lines.push(
        `${pad}[key: ${checker.typeToString(info.keyType)}]: ${displayType(info.type, depth + 1, seen)};`
      );
    }

    seen.delete(type);
    return `{\n${lines.join('\n')}\n${'  '.repeat(depth)}}`;
  }

  return checker.typeToString(type);
}

/** For optional props, TS adds `| undefined` — strip it since `?` already says it. */
function displayPropType(type, optional, depth, seen) {
  // Only the alias matters here (e.g. `ReactNode`): checking the type's own
  // symbol would wrongly catch arrays, whose symbol is the TS lib's Array.
  const aliasInNodeModules = type.aliasSymbol?.declarations?.some(d =>
    d.getSourceFile().fileName.includes('node_modules')
  );
  if (aliasInNodeModules) return checker.typeToString(type);
  if (optional && type.isUnion()) {
    const parts = type.types
      .filter(t => !(t.flags & F.Undefined))
      .map(t => displayType(t, depth, seen));
    return joinUnion(parts) || 'undefined';
  }
  return displayType(type, depth, seen);
}

/** Finds the default-exported component name and its exported *Props type. */
function analyzeSection(file) {
  const sf = program.getSourceFile(file.absPath);
  if (!sf) return null;

  let componentName = null;
  const propsCandidates = [];

  for (const statement of sf.statements) {
    const modifiers = ts.canHaveModifiers(statement)
      ? (ts.getModifiers(statement) ?? [])
      : [];
    const isExported = modifiers.some(
      m => m.kind === ts.SyntaxKind.ExportKeyword
    );
    const isDefault = modifiers.some(
      m => m.kind === ts.SyntaxKind.DefaultKeyword
    );

    if (ts.isFunctionDeclaration(statement) && isExported && isDefault) {
      componentName = statement.name?.text ?? null;
    }
    if (
      ts.isExportAssignment(statement) &&
      ts.isIdentifier(statement.expression)
    ) {
      componentName = statement.expression.text;
    }
    if (
      (ts.isTypeAliasDeclaration(statement) ||
        ts.isInterfaceDeclaration(statement)) &&
      isExported &&
      /Props$/.test(statement.name.text)
    ) {
      propsCandidates.push(statement);
    }
  }

  if (!componentName) {
    // Fall back to the PascalCase of the file name.
    componentName = path
      .basename(file.relPath, '.tsx')
      .split('-')
      .map(w => w[0].toUpperCase() + w.slice(1))
      .join('');
  }

  const propsDecl =
    propsCandidates.find(d => d.name.text === `${componentName}Props`) ??
    propsCandidates[0] ??
    null;

  let propsName = null;
  let propsDisplay = null;
  let acceptsChildren = false;

  if (propsDecl) {
    propsName = propsDecl.name.text;
    const type = checker.getTypeAtLocation(propsDecl);
    propsDisplay = displayType(type, 0, new Set());
    acceptsChildren = type.getProperties().some(p => p.name === 'children');
  }

  return {
    ...file,
    componentName,
    propsName,
    propsDisplay,
    acceptsChildren,
    importPath: `@/components/sections/${file.relPath.replace(/\.tsx$/, '')}`,
    description: notes[file.relPath] ?? null,
    usedBy: [],
  };
}

// ---------------------------------------------------------------------------
// Page composition extraction (AST only)
// ---------------------------------------------------------------------------

/** Finds section JSX usages in a page: component, content key from
 *  a `{...t.key}` spread, and any extra literal props. */
function analyzePage(page) {
  const sf = program.getSourceFile(path.join(page.dir, 'page.tsx'));
  if (!sf) return { ...page, uses: [], title: null };

  const sectionImports = new Map();
  for (const statement of sf.statements) {
    if (
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.importClause?.name
    ) {
      const match = statement.moduleSpecifier.text.match(
        /^@\/components\/sections\/(.+)$/
      );
      if (match) {
        sectionImports.set(statement.importClause.name.text, `${match[1]}.tsx`);
      }
    }
  }

  const uses = [];
  const visit = node => {
    let opening = null;
    if (ts.isJsxSelfClosingElement(node)) opening = node;
    else if (ts.isJsxElement(node)) opening = node.openingElement;

    if (
      opening &&
      ts.isIdentifier(opening.tagName) &&
      sectionImports.has(opening.tagName.text)
    ) {
      let contentKey = null;
      const extras = [];
      for (const attr of opening.attributes.properties) {
        if (
          ts.isJsxSpreadAttribute(attr) &&
          ts.isPropertyAccessExpression(attr.expression)
        ) {
          contentKey = attr.expression.name.text;
        } else if (ts.isJsxAttribute(attr) && ts.isIdentifier(attr.name)) {
          extras.push(attr.name.text);
        }
      }
      uses.push({
        component: opening.tagName.text,
        relPath: sectionImports.get(opening.tagName.text),
        contentKey,
        extras,
      });
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);

  let title = null;
  const metaPath = path.join(page.dir, 'content', 'en-meta.json');
  if (fs.existsSync(metaPath)) {
    title = JSON.parse(fs.readFileSync(metaPath, 'utf8')).title ?? null;
  }

  return { ...page, uses, title };
}

// ---------------------------------------------------------------------------
// Content examples
// ---------------------------------------------------------------------------

/** Trims a content value for use as a doc example: long strings shortened,
 *  arrays capped at 2 items with a marker. Result is still valid JSON. */
function trimValue(value, depth = 0) {
  if (typeof value === 'string') {
    return value.length > 100 ? `${value.slice(0, 100)}…` : value;
  }
  if (Array.isArray(value)) {
    const trimmed = value.slice(0, 2).map(v => trimValue(v, depth + 1));
    if (value.length > 2) trimmed.push(`… ${value.length - 2} more items`);
    return trimmed;
  }
  if (value && typeof value === 'object') {
    if (depth >= 5) return '…';
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, trimValue(v, depth + 1)])
    );
  }
  return value;
}

// ---------------------------------------------------------------------------
// Assemble
// ---------------------------------------------------------------------------

const sections = sectionFiles
  .map(analyzeSection)
  .filter(Boolean)
  .sort((a, b) => a.relPath.localeCompare(b.relPath));
const sectionByRelPath = new Map(sections.map(s => [s.relPath, s]));

const analyzedPages = pages
  .map(analyzePage)
  .sort((a, b) => a.slug.localeCompare(b.slug));

const contentCache = new Map();
function pageContent(page) {
  if (!contentCache.has(page.dir)) {
    // en.json first; tenant pages may only have another locale (uzbekistan: ru).
    let data = {};
    for (const file of ['en.json', 'ru.json']) {
      const contentPath = path.join(page.dir, 'content', file);
      if (fs.existsSync(contentPath)) {
        data = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
        break;
      }
    }
    contentCache.set(page.dir, data);
  }
  return contentCache.get(page.dir);
}

const analyzedTenantPages = tenantPages.map(analyzePage);

for (const page of [...analyzedPages, ...analyzedTenantPages]) {
  for (const use of page.uses) {
    const section = sectionByRelPath.get(use.relPath);
    if (!section) continue;
    section.usedBy.push({
      page: page.slug || 'home',
      contentKey: use.contentKey,
      example:
        use.contentKey != null
          ? (pageContent(page)[use.contentKey] ?? null)
          : null,
    });
  }
}

const missingNotes = sections.filter(s => !s.description);
for (const section of missingNotes) {
  console.warn(
    `[gen:map] No description for ${section.relPath} — add one to scripts/content-map.notes.json`
  );
}

// ---------------------------------------------------------------------------
// Styling-doc drift check
// ---------------------------------------------------------------------------

// Every custom class defined in globals.css must be documented in
// docs/styling.md. Names that are selector plumbing, not reusable classes,
// are skipped.
const SKIP_STYLE_NAMES = new Set(['dark', 'group', 'before', 'com']);

function checkStylingDoc() {
  const cssPath = path.join(ROOT, 'src', 'app', 'globals.css');
  const docPath = path.join(ROOT, 'docs', 'styling.md');
  if (!fs.existsSync(cssPath) || !fs.existsSync(docPath)) return [];
  const css = fs.readFileSync(cssPath, 'utf8');
  const doc = fs.readFileSync(docPath, 'utf8');
  const defined = new Set();
  for (const match of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) {
    defined.add(match[1]);
  }
  for (const match of css.matchAll(/@utility\s+([\w-]+)/g)) {
    defined.add(match[1]);
  }
  const missing = [...defined].filter(
    name => !SKIP_STYLE_NAMES.has(name) && !doc.includes(name)
  );
  for (const name of missing) {
    console.warn(
      `[gen:map] Class .${name} (globals.css) is not documented in docs/styling.md`
    );
  }
  return missing;
}
const missingStyles = checkStylingDoc();

// ---------------------------------------------------------------------------
// Markdown
// ---------------------------------------------------------------------------

const relDir = p => path.relative(ROOT, p).replaceAll('\\', '/');

const lines = [];
lines.push(
  '<!-- GENERATED FILE — do not edit by hand. Regenerate with: npm run gen:map -->'
);
lines.push('');
lines.push('# Content map');
lines.push('');
lines.push(
  'Agent-facing map of every static page and every section component. How content works:'
);
lines.push('');
lines.push(
  '- Page content lives in `src/app/[locale]/<slug>/content/<locale>.json` (`en.json` is the source of truth; every other locale must mirror its keys). SEO lives next to it in `<locale>-meta.json`.'
);
lines.push(
  '- Pages render sections by spreading a content key into a component: `<FloatingHero {...t.hero} />` reads the `hero` key of the JSON.'
);
lines.push(
  '- Each section object in the JSON also carries the `id` anchor key. Keys are camelCase.'
);
lines.push(
  '- After editing content or pages, verify with `npm run typecheck` — content JSONs are type-checked against section props.'
);
lines.push(
  '- Scaffold a new page with `npm run new-page -- <slug>`; regenerate this file with `npm run gen:map`.'
);
lines.push(
  '- Step-by-step procedures (edit content, build a page) are in `docs/agent-workflows.md`.'
);
lines.push(
  '- Styling is Tailwind utility classes only — the rhythm system, design tokens, and custom classes are in `docs/styling.md`.'
);
lines.push(
  '- Running the site, switching tenants (`TENANT` env), and the per-tenant file-isolation rules: `docs/tenants.md`.'
);
lines.push(
  '- This map covers the main site (`src/app/[locale]/`). Tenant sites (`tur`, `uz`, `uzbekistan`) have their own route trees under `src/app/<tenant>/[locale]/` with translations in `messages/<tenant>/`; shared chrome (nav, footer) uses root `messages/`.'
);
lines.push(
  '- Images are AVIF. Convert with `npm run compress <dir>` (writes `.avif` next to sources), then either serve from `public/` or upload to the Azure blob container — uploading needs a storage token from the team; ask for it.'
);
lines.push(
  '- Images and GLBs are blob-hosted: content JSON stores a short `/site-assets/<site>/<page>/x.avif` path and `resolveAssetUrl()` (`src/lib/asset-url.ts`) signs it at render time — the container 409s on unsigned URLs, so never write a full URL by hand. `public/` now holds only form JSONs, per-tenant `models/{en,ru}.json`, and the shared root files. See `docs/tenants.md`.'
);
lines.push(
  '- Form sections embed the form engine from the external ADP project (web components + structure JSONs under `public/`, scoped per tenant as `public/<tenant>/forms/<form>.json`). Treat form internals as read-only from this repo.'
);
lines.push(
  "- Content fetched at runtime from the CMS or an API (`src/lib/cms/`, `cms-data-context`) is rich text — render it with `dangerouslySetInnerHTML={{ __html: value || '' }}`, never as a plain JSX child. See `docs/agent-workflows.md`."
);
lines.push(
  '- Every section must be mobile friendly — check both mobile and desktop layouts when composing or building sections.'
);
lines.push('');

lines.push('## Pages');
lines.push('');
lines.push('| Slug | URL | Title (en) | Content dir |');
lines.push('| --- | --- | --- | --- |');
for (const page of analyzedPages) {
  const url = page.slug ? `/{locale}/${page.slug}` : '/{locale}';
  lines.push(
    `| ${page.slug || '(home)'} | \`${url}\` | ${(page.title ?? '—').replaceAll('|', '\\|')} | \`${relDir(path.join(page.dir, 'content'))}\` |`
  );
}
lines.push('');

lines.push('### Page compositions (sections in render order)');
lines.push('');
for (const page of analyzedPages) {
  const chain = page.uses
    .map(u => {
      const extras = u.extras.length ? ` +${u.extras.join(',+')}` : '';
      return `${u.component}(${u.contentKey ?? '·'}${extras})`;
    })
    .join(' → ');
  lines.push(`- **${page.slug || 'home'}**: ${chain || '(no sections)'}`);
}
lines.push('');

lines.push('## Sections catalog');
lines.push('');
lines.push(
  "Import as `import X from '<import path>';` and render `<X {...t.<key>} />`. The example JSON under each section is real content from a page that uses it (long strings and arrays trimmed). Sections marked `used by: tenant:<id>` are rendered by tenant sites — changing them affects those tenants too (see `docs/tenants.md`)."
);
lines.push('');

const categories = [...new Set(sections.map(s => s.category))].sort((a, b) => {
  const ia = CATEGORY_ORDER.indexOf(a);
  const ib = CATEGORY_ORDER.indexOf(b);
  return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
});

for (const category of categories) {
  lines.push(
    category === 'components'
      ? '### shared building blocks (`components/`)'
      : `### ${category}`
  );
  lines.push('');
  for (const section of sections.filter(s => s.category === category)) {
    lines.push(`#### ${section.componentName}`);
    lines.push('');
    if (section.description) lines.push(`${section.description}.`);
    const facts = [`Import: \`${section.importPath}\``];
    if (section.acceptsChildren) facts.push('accepts `children`');
    if (section.usedBy.length) {
      facts.push(
        `used by: ${section.usedBy.map(u => `${u.page}${u.contentKey ? ` (\`${u.contentKey}\`)` : ''}`).join(', ')}`
      );
    }
    lines.push(`${facts.join(' · ')}`);
    lines.push('');
    if (section.propsDisplay) {
      lines.push('```ts');
      lines.push(`type ${section.propsName} = ${section.propsDisplay}`);
      lines.push('```');
      lines.push('');
    }
    const exampleUse = section.usedBy.find(u => u.example != null);
    if (exampleUse) {
      lines.push(
        `<details><summary>Example content (from ${exampleUse.page}, key \`${exampleUse.contentKey}\`)</summary>`
      );
      lines.push('');
      lines.push('```json');
      lines.push(JSON.stringify(trimValue(exampleUse.example), null, 2));
      lines.push('```');
      lines.push('');
      lines.push('</details>');
      lines.push('');
    }
  }
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, lines.join('\n'));

console.log(
  `[gen:map] Wrote ${relDir(OUT_PATH)} — ${analyzedPages.length} pages, ${sections.length} sections` +
    (missingNotes.length
      ? `, ${missingNotes.length} missing descriptions`
      : '') +
    (missingStyles.length
      ? `, ${missingStyles.length} undocumented css classes`
      : '')
);
