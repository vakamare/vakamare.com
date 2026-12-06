import { BaseLayout } from '../layouts/base-layout';

export default function NotFoundPage() {
  return <BaseLayout head={<meta content="noindex" name="robots" />}>Not Found</BaseLayout>;
}
