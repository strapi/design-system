import { compile } from '@tailwindcss/node';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { parse, type AtRule, type Container, type Root, type Rule } from 'postcss';

const ROOT_FONT_SIZE_FACTOR = 1.6;

const properties = (container: Container, pattern: RegExp) => {
  const result = new Map<string, string>();

  container.walkDecls(({ prop, value }) => {
    if (pattern.test(prop)) result.set(prop, value);
  });

  return result;
};

// `:root`, `.dark` and the `@theme` blocks all sit at the top level of their stylesheet
const find = (root: Root, name: string) => {
  const result = root.nodes.find(
    (node): node is AtRule | Rule =>
      (node.type === 'rule' && node.selector === name) ||
      (node.type === 'atrule' && `@${node.name} ${node.params}` === name),
  );

  if (!result) throw new Error(`Could not find ${name}`);
  return result;
};

const rem = (value: string) => {
  const match = value.match(/^([\d.]+)rem$/);
  if (!match) throw new Error(`Expected a rem value, received ${value}`);
  return Number(match[1]);
};

const round = (value: number) => Math.round(value * 1e4) / 1e4;

let stylesheet: Root;
let source: Root;
let tokens: Root;
let tailwindTheme: Root;
let consumer: Awaited<ReturnType<typeof compile>>;
const consumerImports: string[] = [];

beforeAll(async () => {
  const sourceCss = await readFile(join(__dirname, 'styles.css'), 'utf8');
  const dependencies: string[] = [];
  const compiler = await compile(sourceCss, { base: __dirname, onDependency: (path) => dependencies.push(path) });
  // Jest maps every .css request to a style mock, so require.resolve cannot find the stock theme
  const tailwindThemePath = dependencies.find((path) => path.endsWith('/tailwindcss/theme.css'));

  if (!tailwindThemePath) throw new Error('Tailwind did not resolve its theme stylesheet');

  const [tokensCss, tailwindThemeCss] = await Promise.all([
    readFile(join(__dirname, 'theme.css'), 'utf8'),
    readFile(tailwindThemePath, 'utf8'),
  ]);

  stylesheet = parse(
    compiler.build(['bg-primary', 'bg-button-primary', 'bg-success', 'data-horizontal:h-px', 'data-open:animate-in']),
  );
  source = parse(sourceCss);
  tokens = parse(tokensCss);
  tailwindTheme = parse(tailwindThemeCss);

  // The built stylesheet is plain CSS that adds no variant or utility, so an empty file stands in for it
  consumer = await compile(await readFile(join(__dirname, 'source.css'), 'utf8'), {
    base: __dirname,
    onDependency: () => {},
    customCssResolver: async (id) => {
      consumerImports.push(id);
      return id === '@strapi/design-system/next/styles.css' ? '/dev/null' : undefined;
    },
  });
});

describe('the compiled stylesheet', () => {
  it('leaves utilities unlayered, so they beat the global rules of the old system', () => {
    const utilities: Rule[] = [];
    stylesheet.walkRules('.bg-primary', (rule) => {
      utilities.push(rule);
    });

    expect(utilities).toHaveLength(1);
    expect(utilities[0].parent?.type).toBe('root');
  });

  it('compiles the shadcn data-horizontal variant to the data-orientation attribute that Base UI writes', () => {
    const rules: Rule[] = [];
    stylesheet.walkRules(/data-horizontal/, (rule) => {
      rules.push(rule);
    });

    expect(rules).toHaveLength(1);
    expect(rules[0].selector).toContain('[data-orientation="horizontal"]');
    expect(properties(rules[0], /^height$/).get('height')).toBe('1px');
  });

  it('compiles the component token --button-primary to a background', () => {
    const rules: Rule[] = [];
    stylesheet.walkRules('.bg-button-primary', (rule) => {
      rules.push(rule);
    });

    expect(rules).toHaveLength(1);
    expect(properties(rules[0], /^background-color$/).get('background-color')).toBe('var(--button-primary)');
  });

  it('compiles the success fill of the Button to a background', () => {
    const rules: Rule[] = [];
    stylesheet.walkRules('.bg-success', (rule) => {
      rules.push(rule);
    });

    expect(rules).toHaveLength(1);
    expect(properties(rules[0], /^background-color$/).get('background-color')).toBe('var(--success)');
  });

  it('compiles the tw-animate-css animate-in utility', () => {
    const rules: Rule[] = [];
    stylesheet.walkRules(/animate-in/, (rule) => {
      rules.push(rule);
    });

    expect(rules).toHaveLength(1);
    expect(properties(rules[0], /^animation$/).has('animation')).toBe(true);
  });
});

describe('the consumer entry', () => {
  it('imports the built stylesheet, so a consumer gets its global CSS', () => {
    expect(consumerImports).toContain('@strapi/design-system/next/styles.css');
  });

  // Plugin code uses these classes, but the library does not, so only the consumer compile can give their rules
  it('compiles the shadcn variants and the tw-animate-css utilities for the classes of a consumer', () => {
    const selectors: string[] = [];
    parse(consumer.build(['data-horizontal:w-4', 'slide-in-from-left-4'])).walkRules(({ selector }) => {
      selectors.push(selector);
    });

    expect(selectors.find((selector) => selector.includes('data-horizontal'))).toContain(
      '[data-orientation="horizontal"]',
    );
    expect(selectors.some((selector) => selector.includes('slide-in-from-left-4'))).toBe(true);
  });

  it('adds no global CSS of its own, because the built stylesheet already has it', () => {
    const css = consumer.build([]);

    expect(css).not.toContain('@property --tw-enter-opacity');
    expect(css).not.toContain('.shimmer');
  });
});

describe('the package manifest', () => {
  it('gives a consumer tw-animate-css, because source.css imports it', async () => {
    const manifest = JSON.parse(await readFile(join(__dirname, '../../package.json'), 'utf8'));

    expect(manifest.dependencies).toHaveProperty('tw-animate-css');
  });

  it('publishes every file that source.css imports by a relative path', async () => {
    const manifest = JSON.parse(await readFile(join(__dirname, '../../package.json'), 'utf8'));
    const files: string[] = [];
    parse(await readFile(join(__dirname, 'source.css'), 'utf8')).walkAtRules('import', ({ params }) => {
      const path = params.match(/^(['"])\.\/(.+?)\1/)?.[2];
      if (path) files.push(`src/next/${path}`);
    });

    expect(files.length).toBeGreaterThan(0);
    expect(manifest.files).toEqual(expect.arrayContaining(files));
  });
});

describe('the source stylesheet', () => {
  it('does not import preflight, because the old system ships its own reset', () => {
    const imports: string[] = [];
    source.walkAtRules('import', ({ params }) => {
      imports.push(params);
    });

    expect(imports).toEqual(
      expect.arrayContaining([
        expect.stringContaining('tailwindcss/theme.css'),
        expect.stringContaining('tailwindcss/utilities.css'),
      ]),
    );
    expect(imports.some((value) => value.includes('preflight'))).toBe(false);
  });

  it('gives every semantic colour a light and a dark value', () => {
    const light = properties(find(source, ':root'), /^--/);
    const dark = properties(find(source, '.dark'), /^--/);
    const colours = properties(find(tokens, '@theme inline'), /^--color-/);
    const unresolved = [...colours].filter(([, value]) => {
      const reference = value.match(/^var\((--[a-z\d-]+)\)$/)?.[1];
      return !reference || !light.has(reference) || !dark.has(reference);
    });

    expect(colours.size).toBeGreaterThan(0);
    expect(unresolved.map(([name]) => name)).toEqual([]);
  });

  it.each([
    ['text', /^--text-[a-z\d]+$/],
    ['container', /^--container-[a-z\d]+$/],
  ])('rescales every Tailwind --%s-* step', (_, pattern) => {
    const stock = properties(tailwindTheme, pattern);
    const overrides = properties(find(tokens, '@theme static'), pattern);

    expect(stock.size).toBeGreaterThan(0);
    expect([...stock.keys()].filter((name) => !overrides.has(name))).toEqual([]);

    const actual = Object.fromEntries([...stock.keys()].map((name) => [name, round(rem(overrides.get(name)!))]));
    const expected = Object.fromEntries(
      [...stock].map(([name, value]) => [name, round(rem(value) * ROOT_FONT_SIZE_FACTOR)]),
    );

    expect(actual).toEqual(expected);
  });

  it('overrides every Tailwind --radius-* step', () => {
    const pattern = /^--radius-[a-z\d]+$/;
    const stock = properties(tailwindTheme, pattern);
    const overrides = properties(find(tokens, '@theme static'), pattern);

    expect(stock.size).toBeGreaterThan(0);
    expect([...stock.keys()].filter((name) => !overrides.has(name))).toEqual([]);
  });

  it('gives every --text-* step a line height', () => {
    const declarations = properties(find(tokens, '@theme static'), /^--text-/);
    const sizes = [...declarations.keys()].filter((name) => /^--text-[a-z\d]+$/.test(name));

    expect(sizes.length).toBeGreaterThan(0);
    expect(sizes.filter((name) => !declarations.has(`${name}--line-height`))).toEqual([]);
  });
});
