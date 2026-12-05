import { withRequest } from './request-context';
import { loadNotFound, matchUrl } from './router';
export { listUrls } from './router';

type RenderResult = { status: number; html: string };

export async function render(url: string): Promise<RenderResult> {
  return withRequest({ url }, async () => {
    const match = await matchUrl(url);

    if (match) {
      return {
        status: 200,
        html: `<!DOCTYPE html>${await match.page.default(match.props)}`,
      };
    }

    const notFound = await loadNotFound();
    return { status: 404, html: `<!DOCTYPE html>${await notFound.default({})}` };
  });
}
