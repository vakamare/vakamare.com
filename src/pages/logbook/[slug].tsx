import { BaseLayout } from '../../layouts/base-layout';
import type { PathEntry } from '../../types';

type Props = { title: string };

export function getPaths(): PathEntry<Props>[] {
  return [{ params: { slug: 'example' }, props: { title: 'Example Page' } }];
}

export default function Page({ title }: Props) {
  return (
    <BaseLayout>
      <h1 safe>{title}</h1>
    </BaseLayout>
  );
}
