import { createBuntingLayout } from './createBuntingLayout';

export default class VMBunting extends HTMLElement {
  #observer = new ResizeObserver(([entry]) => {
    this.#render(entry.contentBoxSize[0].inlineSize);
  });

  #width = 0;

  connectedCallback() {
    this.#observer.observe(this);
  }

  disconnectedCallback() {
    this.#observer.disconnect();
  }

  #render(width: number) {
    const w = Math.round(width);
    if (w <= 0 || w === this.#width) return;

    this.#width = w;

    const flagsEl = this.querySelector('.flags');
    const lineEl = this.querySelector('.line');
    const svgEl = this.querySelector('svg');

    if (!flagsEl || !lineEl || !svgEl) return;
    const { flags, linePath } = createBuntingLayout(w);

    svgEl.setAttribute('viewBox', `0 0 ${w} ${svgEl.viewBox.baseVal.height}`);

    lineEl.setAttribute('d', linePath);

    const template = flagsEl.firstElementChild;
    if (!template) return;

    while (flagsEl.childElementCount < flags.length) {
      flagsEl.append(template.cloneNode(true));
    }

    while (flagsEl.childElementCount > flags.length) {
      flagsEl.lastElementChild?.remove();
    }

    for (const [i, el] of [...flagsEl.children].entries()) {
      const { angle, x, y } = flags[i];

      (el as HTMLElement).style['--i' as any] = String(i);
      el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
    }
  }
}
