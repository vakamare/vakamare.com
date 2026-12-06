import { Counter } from '../components/Counter/Counter';
import { BaseLayout } from '../layouts/base-layout';

export default function IndexPage() {
  return (
    <BaseLayout>
      <div class={['content']}>
        Vakamare
        <Counter />
      </div>
    </BaseLayout>
  );
}
