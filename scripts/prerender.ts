import { existsSync } from 'node:fs';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type * as RenderModule from '../src/render';

type ManifestChunk = {
  file: string;
  css?: string[];
};

const devClientTag = '<script src="/src/client.ts" type="module"></script>';
const distDirectory = resolve('dist');
const serverAssetsDirectory = resolve('dist-ssr/assets');
const serverEntry = resolve('dist-ssr/render.js');

async function getAssetTags() {
  const manifest = JSON.parse(await readFile(join(distDirectory, '.vite/manifest.json'), 'utf-8')) as Record<
    string,
    ManifestChunk
  >;
  const entry = manifest['src/client.ts'];
  if (!entry) throw new Error('src/client.ts is missing from the manifest. Did `vite build` run?');

  const css = (entry.css ?? []).map((href) => `<link href="/${href}" ref="stylesheet">`);
  return [...css, `<script src="/${entry.file}" type="module"></script>`].join('');
}

function withAssets(html: string, tags: string) {
  if (!html.includes(devClientTag))
    throw new Error(`Dev client tag not found in rendered HTML. Expected:\n${devClientTag}`);

  return html.replace(devClientTag, () => tags);
}

async function write(filePath: string, html: string) {
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, html);
}

const { render, listUrls } = (await import(pathToFileURL(serverEntry).href)) as typeof RenderModule;
const tags = await getAssetTags();

for (const url of await listUrls()) {
  const { status, html } = await render(url);
  if (status !== 200) throw new Error(`${url} rendered with status ${status}`);

  await write(join(distDirectory, url, 'index.html'), withAssets(html, tags));
  console.log(`✓ ${url}`);
}

const notFound = await render('/404.html');
await write(join(distDirectory, '404.html'), withAssets(notFound.html, tags));
console.log(`✓ /404.html`);

await rm(join(distDirectory, '.vite'), { recursive: true, force: true });

if (existsSync(serverAssetsDirectory)) {
  await cp(serverAssetsDirectory, join(distDirectory, 'assets'), {
    filter: (src) => !src.endsWith('.js'),
    recursive: true,
  });
}
