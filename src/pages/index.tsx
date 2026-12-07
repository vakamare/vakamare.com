import { Bunting } from '../components/Bunting/Bunting';
import { ShowcaseHero } from '../components/ShowcaseHero/ShowcaseHero';
import { BaseLayout } from '../layouts/base-layout';

export default function IndexPage() {
  return (
    <BaseLayout>
      <ShowcaseHero />

      <div class="hero-text">
        <h1>A creative harbor & playground.</h1>
        <div class="lead" style="text-wrap: balance">
          Vakamare is where ideas take shape. A space for exploring, experimenting and turning curiosity into meaningful
          projects together.
        </div>
      </div>

      <Bunting class="edge" />
    </BaseLayout>
  );
}
