import type { PropsWithChildren } from '@kitajs/html';
import { currentPath } from '../request-context';
import type { PageMeta } from '../types';

export const BaseLayout = ({ children, meta = {} }: PropsWithChildren<{ meta?: PageMeta }>) => {
  const path = currentPath();

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={path} />
        <meta charset="utf-8" />
        {meta.description && <meta name="description">{meta.description}</meta>}
        <title>{meta.title ? `${meta.title} – Vakamare` : 'Vakamare'}</title>

        <style>@layer reset, tokens, base, layout, components, utils;</style>
        <script type="module" src="/src/client.ts"></script>
      </head>

      <body>
        <main>{children}</main>
      </body>
    </html>
  );
};
