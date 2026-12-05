import type { PageModule } from './types';

export type Match = {
  page: PageModule<unknown>;
  props: unknown;
};

type Route = {
  dynamic: boolean;
  load: () => Promise<PageModule<unknown>>;
  pattern: string;
  regex: RegExp;
};

function toPattern(filePath: string) {
  return `${filePath
    .replace(/^\/src\/pages/, '')
    .replace(/\.tsx$/, '')
    .replace(/\/index$/, '')}/`;
}

function toRegex(pattern: string) {
  return new RegExp(`^${pattern.replace(/\[(\w+)\]/g, '(?<$1>[^/]+)')}$`);
}

const notFoundPagePath = '/src/pages/404.tsx';
const pages = import.meta.glob<PageModule<unknown>>('/src/pages/**/*.tsx');

const routes: Route[] = Object.entries(pages)
  .filter(([filePath]) => filePath !== notFoundPagePath)
  .map(([filePath, load]) => {
    const pattern = toPattern(filePath);
    return {
      dynamic: pattern.includes('['),
      load,
      pattern,
      regex: toRegex(pattern),
    };
  })
  .toSorted((a, b) => Number(a.dynamic) - Number(b.dynamic));

export async function listUrls() {
  const urls: string[] = [];

  for (const route of routes) {
    if (!route.dynamic) {
      urls.push(route.pattern);
      continue;
    }

    const page = await route.load();
    for (const { params } of (await page.getPaths?.()) ?? []) {
      urls.push(route.pattern.replace(/\[(\w+)\]/g, (_, key: string) => params[key] ?? ''));
    }
  }

  return urls;
}

export function loadNotFound() {
  const load = pages[notFoundPagePath];
  if (!load) throw new Error('src/pages/404.tsx is missing');

  return load();
}

export async function matchUrl(url: string): Promise<Match | null> {
  const { pathname } = new URL(url, 'http://localhost');

  for (const route of routes) {
    const m = route.regex.exec(pathname);
    if (!m) continue;

    const page = await route.load();
    if (!route.dynamic) return { page, props: {} };

    const params = m.groups ?? {};
    const paths = (await page.getPaths?.()) ?? [];
    const entry = paths.find((p) => Object.entries(params).every(([k, v]) => p.params[k] === v));

    if (entry) return { page, props: entry.props };
  }

  return null;
}
