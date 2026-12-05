import type { Plugin } from 'vite';
import type * as RenderFn from './src/render';

export function devSSR(): Plugin {
  return {
    name: 'vakamare:dev-ssr',
    apply: 'serve',
    configureServer(server) {
      server.watcher.on('change', (file) => {
        if (file.includes('/src/') && !file.endsWith('.css')) {
          server.ws.send({ type: 'full-reload' });
        }
      });

      return () => {
        // oxlint-disable-next-line oxc/no-async-endpoint-handlers typescript/no-misused-promises
        server.middlewares.use(async (req, res, next) => {
          const url = req.originalUrl ?? '/';

          if (req.method !== 'GET' || !req.headers.accept?.includes('text/html')) return next();

          try {
            const { pathname, search } = new URL(url, 'http://localhost');
            const lastSegment = pathname.split('/').at(-1) ?? '';

            if (!pathname.endsWith('/') && !lastSegment.includes('.')) {
              res.statusCode = 308;
              res.setHeader('Location', `${pathname}/${search}`);

              return res.end();
            }

            // oxlint-disable-next-line typescript/no-unsafe-type-assertion
            const { render } = (await server.ssrLoadModule('/src/render.ts')) as typeof RenderFn;
            const { status, html } = await render(url);

            res.statusCode = status;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(await server.transformIndexHtml(url, html));
          } catch (error) {
            // oxlint-disable-next-line typescript/no-unsafe-type-assertion
            server.ssrFixStacktrace(error as Error);
            next(error);
          }
        });
      };
    },
  };
}
