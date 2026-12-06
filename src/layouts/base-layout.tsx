import { type Children, type PropsWithChildren } from '@kitajs/html';
import { Wordmark } from '../components/Wordmark/Wordmark';
import { currentPath } from '../request-context';
import type { PageMeta } from '../types';

export const BaseLayout = ({ children, head, meta = {} }: PropsWithChildren<{ head?: Children; meta?: PageMeta }>) => {
  const path = currentPath();

  return (
    <html lang="en">
      <head>
        <link href={path} rel="canonical" />
        <meta charset="utf-8"></meta>
        <meta content="width=device-width, initial-scale=1" name="viewport"></meta>
        {meta.description && <meta name="description">{meta.description}</meta>}
        <title>{meta.title ? `${meta.title} – Vakamare` : 'Vakamare'}</title>

        <style>@layer reset, tokens, base, layout, components, utils;</style>
        {head}
        <script src="/src/client.ts" type="module"></script>
      </head>

      <body>
        <header class={['navbar']}>
          <div class={['container', 'content']}>
            <Wordmark />

            <nav>
              <a>About</a>
              <a>Projects</a>
            </nav>

            <div style={{ justifySelf: 'flex-end' }}>
              <div
                style={{
                  background: 'var(--vm-petrol)',
                  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0.6875rem 50%)',
                  height: '1.375rem',
                  width: '1.5rem',
                }}
              />
            </div>
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
};
