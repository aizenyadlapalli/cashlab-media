import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {FONT, kf, Teacher} from './Lesson';

export type StoryProps = {beats: {time: string; line: string; bg: string; mood: string}[]; title: string};
export const defaultStory: StoryProps = {
  title: 'POV: sleeping early',
  beats: [
    {time: '10:00 PM', line: 'Tonight, I will sleep early.', bg: '#1d2b53', mood: '😇'},
    {time: '11:30 PM', line: 'Just one reel.', bg: '#2a2057', mood: '🙂'},
    {time: '2:47 AM', line: 'Why do bananas curve?', bg: '#3b1030', mood: '🤯'},
    {time: '7:00 AM', line: 'Alarm. I am fine.', bg: '#5c3b00', mood: '💀'},
  ],
};
export const Story: React.FC<StoryProps> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const bi = Math.min(3, Math.floor(t / 3));
  const lt = t - bi * 3;
  const b = p.beats[bi];
  const pop = spring({frame: lt * fps, fps, config: {damping: 9, stiffness: 170}});
  const shake = bi >= 2 ? Math.sin(t * 70) * (bi === 3 ? 7 : 4) * Math.max(0, 1 - lt * 0.9) : 0;
  const zoom = 1 + lt * 0.03 + (bi === 3 ? 0.04 : 0);
  const stroke = {WebkitTextStroke: '7px #0b0b14', paintOrder: 'stroke fill'} as const;
  return (
    <AbsoluteFill style={{background: b.bg, overflow: 'hidden', fontFamily: FONT}}>
      {bi < 4 && p.beats.map((_, i) => <Audio key={i} src={staticFile(`td/v${i}.wav`)} from={i * 90 + 8} />)}
      <AbsoluteFill style={{transform: `translate(${shake}px,0) scale(${zoom})`, transformOrigin: '50% 50%'}}>
        <div style={{position: 'absolute', top: 120, width: 1080, textAlign: 'center', color: '#fff', fontWeight: 700, fontSize: 150, transform: `scale(${0.4 + 0.6 * pop})`, ...stroke}}>{b.time}</div>
        <div style={{position: 'absolute', top: 360, width: 1080, textAlign: 'center', fontSize: 190, transform: `scale(${0.3 + 0.7 * pop}) rotate(${Math.sin(t * 8) * 4}deg)`}}>{b.mood}</div>
        <Teacher t={t} x={540} y={820} s={1.3} pose="idle" />
        <div style={{position: 'absolute', left: 50, top: 1560, width: 980, minHeight: 150, borderRadius: 36, background: '#fff', color: '#111', fontWeight: 700, fontSize: Math.min(64, Math.floor(900 / (b.line.length * 0.52))), textAlign: 'center', lineHeight: '150px', opacity: Math.min(1, pop * 1.6), boxShadow: '0 12px 0 rgba(0,0,0,0.4)'}}>{b.line}</div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, bottom: 40, width: 1080, textAlign: 'center', color: '#ffffff99', fontSize: 34, fontWeight: 700}}>@TALEDIG</div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,0.55) 100%)', pointerEvents: 'none'}} />
      <AbsoluteFill style={{background: '#fff', opacity: Math.max(0, 0.5 - lt * 5), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
