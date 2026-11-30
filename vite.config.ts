import { existsSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const srcDir = fileURLToPath(new URL('./src', import.meta.url));

/**
 * react-router 7.18's package exports currently point at its development
 * bundle for every condition. Its production bundle ships in the same package,
 * so use it for production builds (and fall back safely if a future version
 * moves it).
 */
const routerProductionEntry = fileURLToPath(
  new URL('./node_modules/react-router/dist/production/index.mjs', import.meta.url),
);
const routerProductionDomEntry = fileURLToPath(
  new URL('./node_modules/react-router/dist/production/dom-export.mjs', import.meta.url),
);
const routerAliases =
  existsSync(routerProductionEntry) && existsSync(routerProductionDomEntry)
    ? [
        { find: /^react-router$/, replacement: routerProductionEntry },
        { find: /^react-router\/dom$/, replacement: routerProductionDomEntry },
      ]
    : [];

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@\//, replacement: `${srcDir}/` },
      ...(command === 'build' ? routerAliases : []),
    ],
  },
  server: {
    port: 3000,
    open: false,
  },
  preview: {
    port: 3000,
  },
}));
