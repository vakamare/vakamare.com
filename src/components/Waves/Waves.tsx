export const Waves = ({ class: className, ...props }: JSX.HtmlTag) => {
  return (
    <div aria-hidden class={['waves', className].flat()} {...props}>
      <div class="wave back" />
      <div class="wave mid" />
      <div class="wave front" />
    </div>
  );
};
