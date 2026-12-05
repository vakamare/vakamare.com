import { AsyncLocalStorage } from 'node:async_hooks';

type RequestContext = {
  url: string;
};

const storage = new AsyncLocalStorage<RequestContext>();

export function withRequest<T>(ctx: RequestContext, fn: () => T) {
  return storage.run(ctx, fn);
}

export function currentPath() {
  const ctx = storage.getStore();
  if (!ctx) throw new Error('currentPath() was called outside of render()');

  return new URL(ctx.url, 'http://localhost').pathname;
}
