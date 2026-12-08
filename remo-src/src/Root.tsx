import {Composition} from 'remotion';
import {Lesson} from './Lesson';
import {ShortT, defaultShort} from './Template';
import {Story, defaultStory} from './Story';
export const Root = () => (
  <>
    <Composition id="Lesson" component={Lesson} durationInFrames={360} fps={30} width={1080} height={1920} />
    <Composition id="Short" component={ShortT} durationInFrames={360} fps={30} width={1080} height={1920} defaultProps={defaultShort} />
    <Composition id="Story" component={Story} durationInFrames={360} fps={30} width={1080} height={1920} defaultProps={defaultStory} />
  </>
);
