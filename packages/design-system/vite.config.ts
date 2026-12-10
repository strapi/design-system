import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { readFile } from 'fs/promises';
import { createRequire } from 'module';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { externalizeDeps } from 'vite-plugin-externalize-deps';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    dts({
      tsconfigPath: './tsconfig.json',
      exclude: ['**/*.config.ts', '**/*.config.mjs', 'test/**/*', 'src/next/**/*.test.*'],
      outDir: 'dist',
      entryRoot: 'src',
    }),
    externalizeDeps(),
    {
      // `next/source.css` imports this copy, because `shadcn` is a devDependency that a consumer does not get
      name: 'copy-shadcn-tailwind-css',
      async generateBundle() {
        const css = createRequire(import.meta.url).resolve('shadcn/tailwind.css');
        // `shadcn` exports neither its package.json nor its licence, so read both from the package root
        const root = resolve(css, '../..');
        const [source, licence, manifest] = await Promise.all(
          [css, resolve(root, 'LICENSE.md'), resolve(root, 'package.json')].map((file) => readFile(file, 'utf8')),
        );
        const { name, version } = JSON.parse(manifest);

        if (name !== 'shadcn') throw new Error(`Expected the shadcn package at ${root}, found ${name}`);

        // The MIT licence must go with every copy. Escape `*/` so that the licence cannot end the comment early
        const notice = `/*! ${name}@${version}/tailwind.css\n\n${licence.trim().replaceAll('*/', '*\\/')}\n*/\n`;

        this.emitFile({ type: 'asset', fileName: 'next/shadcn-tailwind.css', source: notice + source });
      },
    },
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src/next'),
    },
  },
  build: {
    cssCodeSplit: true,
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        'next/index': resolve(__dirname, 'src/next/index.ts'),
        'next/styles': resolve(__dirname, 'src/next/styles.css'),
        'next/lint': resolve(__dirname, 'src/next/lint.ts'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, name) => `${name}.${format === 'es' ? 'mjs' : 'js'}`,
    },
  },
});
