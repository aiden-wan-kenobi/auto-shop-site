import { defineConfig } from 'astro/config';
import { origin } from './src/data/business.mjs';

export default defineConfig({
  site: origin,
  devToolbar: { enabled: false },
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
