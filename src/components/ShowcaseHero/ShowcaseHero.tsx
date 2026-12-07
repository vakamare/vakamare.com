import aboardScreenshot from './screenshots/aboard.avif';
import shenanigansScreenshot from './screenshots/shenanigans.avif';
import weekOfCharityScreenshot from './screenshots/week-of-charity.avif';

export const ShowcaseHero = ({ class: className, ...props }: JSX.HtmlTag) => {
  return (
    <div class="content hero">
      <figure class={['showcase', className].flat()} {...props}>
        <div class="plane">
          <img alt="" height="1080" src={shenanigansScreenshot} width="1920" />
        </div>
        <div class="plane">
          <img alt="" height="1080" src={aboardScreenshot} width="1920" />
        </div>
        <div class="plane">
          <img alt="" height="1080" src={weekOfCharityScreenshot} width="1920" />
        </div>
      </figure>
    </div>
  );
};
