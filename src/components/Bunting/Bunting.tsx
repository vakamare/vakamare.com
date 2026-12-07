import { buntingViewboxHeight, createBuntingLayout } from './createBuntingLayout';

const fallbackWidth = 1600;
const flagPath = 'M-11 0 H11 V24 L0 32 L-11 24Z'; // alternative: M-11 0 H11 V32 L0 24 L-11 32Z

export const Bunting = ({ ...props }: JSX.HtmlTag) => {
  const { flags, linePath } = createBuntingLayout(fallbackWidth);

  return (
    <vm-bunting {...props}>
      <svg
        aria-hidden
        height={buntingViewboxHeight}
        preserveAspectRatio="xMidYMin slice"
        viewBox={`0 0 ${fallbackWidth} ${buntingViewboxHeight}`}
      >
        <path class={['line']} d={linePath} />

        <g class={['flags']}>
          {flags.map(({ angle, x, y }, index) => (
            <g
              style={{ ['--i' as string]: index }}
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`}
              vm-accented
            >
              <g class={['sway']}>
                <path d={flagPath} />

                <rect class={['band', 'mark']} height="8" width="22" x="-11" y="8" />
                <circle class={['dot', 'mark']} cy="12" r="5" />
                <rect class={['square', 'mark']} height="8" transform="rotate(45)" width="8" x="4" y="4" />
              </g>
            </g>
          ))}
        </g>
      </svg>
    </vm-bunting>
  );
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'vm-bunting': JSX.HtmlTag;
    }
  }
}
