import './styles/fonts.css';
import './styles/main.css';
import './styles/reset.css';
import './styles/tokens.css';

import.meta.glob('./components/**/*.css', { eager: true });

type ElementModule = { default: CustomElementConstructor };

const elements = import.meta.glob('./components/**/vm-*.ts');
for (const [path, load] of Object.entries(elements)) {
  // e.g. "./components/Button/vm-button.ts" -> "vm-button"
  const tag = path.slice(path.lastIndexOf('/') + 1, -'.ts'.length);

  // element not used on this page
  if (!document.querySelector(tag)) continue;

  (load() as Promise<ElementModule>).then(({ default: element }) => {
    if (!customElements.get(tag)) customElements.define(tag, element);
  });
}
