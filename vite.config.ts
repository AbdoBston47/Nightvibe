import vinext from 'vinext';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';
export default defineConfig({
  plugins: [vinext(), nitro()],
  // Nitro owns the request handler in development. Letting plugin-rsc also
  // install its Node runner middleware causes it to call `.runner.import()`
  // on Nitro's fetchable RSC environment, where no runner exists.
  rsc: {
    serverHandler: false,
  },
});
