import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'gcf',
    compatibilityDate: '2026-09-23',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: true,
    observability: { enabled: true },
    env: {
      PUBLIC_SITE_URL: bindings.text('https://gcf.hheylau.workers.dev'),
      DB: bindings.d1({
        name: 'gcf',
        id: 'd712e33f-0584-4eb0-a5c2-7a10f6f56ce6',
      }),
      ASSETS: bindings.assets(),
    },
  },
});
