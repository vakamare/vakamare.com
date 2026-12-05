export const Counter = () => {
  return (
    <vm-counter>
      <button type="button">
        Clicked <output>0</output> times
      </button>
    </vm-counter>
  );
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'vm-counter': JSX.HtmlTag;
    }
  }
}
