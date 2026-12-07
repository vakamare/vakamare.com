import { Bunting } from '../components/Bunting/Bunting';
import { ShowcaseHero } from '../components/ShowcaseHero/ShowcaseHero';
import { Waves } from '../components/Waves/Waves';
import { BaseLayout } from '../layouts/base-layout';

export default function IndexPage() {
  return (
    <BaseLayout>
      <Bunting class="edge" />

      <ShowcaseHero />

      <div class="hero-text">
        <h1>A creative harbor & playground.</h1>
        <div class="lead" style="text-wrap: balance">
          Vakamare is where ideas take shape. A space for exploring, experimenting and turning curiosity into meaningful
          projects together.
        </div>
      </div>

      <section class="sea">
        <Waves class="edge" />

        {/* <Bunting class="edge" /> */}

        <div class="content">
          <h2 style="margin-block: 2rem">What we're working on</h2>
        </div>
      </section>
    </BaseLayout>
  );
}
