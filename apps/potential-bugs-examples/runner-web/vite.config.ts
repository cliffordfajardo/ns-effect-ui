import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const reproId = (process.env['REPRO'] ?? '').trim();
const isRepro12 = reproId === '12' || reproId.startsWith('12-');
const repro12Css = resolve(import.meta.dirname, '../12-css-nesting-truncates-stylesheet-and-preset-env/styles.css');

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'repro-conditional-css',
      resolveId(id) {
        if (id === 'virtual:repro-extra-css') return '\0virtual:repro-extra-css';
        return null;
      },
      load(id) {
        if (id === '\0virtual:repro-extra-css') {
          return isRepro12 ? `import ${JSON.stringify(repro12Css)};` : '';
        }
        return null;
      },
    },
  ],
  define: {
    __REPRO_ID__: JSON.stringify(reproId),
  },
  server: {
    fs: {
      allow: ['../../..'],
    },
  },
});
