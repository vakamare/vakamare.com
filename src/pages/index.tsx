import { Counter } from '../components/Counter/Counter';
import { BaseLayout } from '../layouts/base-layout';

export default function IndexPage() {
  return (
    <BaseLayout>
      Vakamare
      <Counter />
    </BaseLayout>
  );
}
