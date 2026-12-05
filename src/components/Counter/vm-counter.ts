export default class VMCounter extends HTMLElement {
  #count = 0;

  connectedCallback() {
    this.querySelector('button')?.addEventListener('click', this.#handleClick);
  }

  disconnectedCallback() {
    this.querySelector('button')?.removeEventListener('click', this.#handleClick);
  }

  #handleClick = () => {
    this.#count++;

    const output = this.querySelector('output');
    if (output) output.value = String(this.#count);
  };
}
