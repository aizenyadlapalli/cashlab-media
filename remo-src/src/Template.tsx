import React from 'react';
import {AbsoluteFill, Audio, staticFile, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONT, kf, rnd, Layer, Scene, Sunburst, Classroom, Dust, Chalk, Board, Coin, Sparkles, Teacher} from './Lesson';
import type {Cam} from './Lesson';

export type ShortProps = {hookA: string; hookB: string; hookC: string; boardTitle: string; headline: string; bullets: string[]; result: string; caps: string[]; footer: string};
export const defaultShort: ShortProps = {
  hookA: '3 FREE TOOLS', hookB: 'TO EARN FROM', hookC: 'YOUR PHONE', boardTitle: 'PHONE HUSTLE KIT', headline: 'Start with 0 rupees',
  bullets: ['1. CapCut: edit videos', '2. Canva: design posts', '3. Fiverr: find clients'], result: 'Sell one skill',
  caps: ['3 free tools to earn from your phone', 'Pick one, learn it, offer it', 'CapCut, Canva and a freelance app', 'Follow CashLab TV for more'], footer: 'Examples only. Income is never guaranteed.',
};
const fit = (t: string, max: number) => Math.min(max, Math.floor(880 / (t.length * 0.72)));

export const ShortT: React.FC<ShortProps> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const sp = (lt: number, delay: number, damping = 10) => spring({frame: (lt - delay) * fps, fps, config: {damping, stiffness: 160}});
  const shake = (lt: number, at: number, amp: number) => { const q = Math.max(0, 1 - (lt - at) * 4); return lt < at ? 0 : Math.sin(lt * 90) * amp * q * q; };
  const bounds = [{a: 0.4, b: 3.0}, {a: 3.35, b: 6.0}, {a: 6.35, b: 9.0}, {a: 9.35, b: 12.1}];
  const ci = bounds.findIndex((c) => t >= c.a && t < c.b);
  const stroke = {WebkitTextStroke: '6px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,0.35)'} as const;
  return (
    <AbsoluteFill style={{background: '#101614', overflow: 'hidden'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><filter id="chalk"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} /></filter></svg>
      <Audio src={staticFile('mix.wav')} />

      <Scene t={t} start={0} end={3.0} noIn>{(lt) => {
        const cam: Cam = {px: 540, py: kf(lt, [0, 3.3], [960, 880]), s: kf(lt, [0, 3.3], [1.0, 1.14]), r: kf(lt, [0, 3.3], [1.2, -1.2]), sx: shake(lt, 1.6, 10)};
        const line = (txt: string, y: number, size: number, d: number, color = '#fff') => { const q = sp(lt, d); return <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: size, color, transform: `scale(${0.3 + 0.7 * q}) rotate(${(1 - q) * -8}deg)`, opacity: Math.min(1, q * 2), ...stroke}}>{txt}</div>; };
        const q3 = sp(lt, 1.1, 7);
        return (<>
          <Layer cam={cam} depth={0.5}><Sunburst t={lt} a="#0f5a3e" b="#0a3d2a" /><Dust t={lt} /></Layer>
          <Layer cam={cam}>
            {line(p.hookA, 250, fit(p.hookA, 120), 0.2)}
            {line(p.hookB, 400, fit(p.hookB, 90), 0.6)}
            <div style={{position: 'absolute', left: 0, width: 1080, top: 520, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: fit(p.hookC, 185), color: '#ffdd57', transform: `scale(${0.2 + 0.8 * q3}) rotate(${Math.sin(lt * 9) * 2.5}deg)`, WebkitTextStroke: '9px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 0 60px rgba(255,221,87,0.6),0 14px 0 rgba(0,0,0,0.35)', opacity: Math.min(1, q3 * 2)}}>{p.hookC}</div>
            <Teacher t={lt} x={540} y={1180} s={1.0} pose="wave" enterAt={0.1} />
            {Array.from({length: 14}).map((_, i) => { const d0 = 1.0 + rnd(i) * 1.2, fall = kf(lt, [d0, d0 + 1.4], [-200, 1800], Easing.in(Easing.quad)); return lt > d0 ? <div key={i} style={{position: 'absolute', left: 60 + rnd(i + 7) * 880, top: fall}}><Coin size={70 + rnd(i + 2) * 40} rot={lt * 260 + i * 40} /></div> : null; })}
          </Layer>
        </>);
      }}</Scene>

      <Scene t={t} start={3.0} end={6.0}>{(lt) => {
        const cam: Cam = {px: 540, py: kf(lt, [0, 1.0, 1.7, 2.9], [900, 900, 520, 480]), s: kf(lt, [0, 1.0, 1.7, 2.9], [1.0, 1.0, 1.3, 1.38]), r: kf(lt, [0, 3], [-1, 1])};
        const per = 2 * (860 + 135), bp = kf(lt, [1.7, 2.2], [0, 1]);
        return (<>
          <Layer cam={cam} depth={0.55}><Classroom /><Dust t={lt} /></Layer>
          <Layer cam={cam}>
            <Board />
            <Chalk y={185} text={p.boardTitle} color="#ffdd57" size={fit(p.boardTitle, 100)} p={kf(lt, [0, 0.7], [0, 1])} />
            <Chalk y={480} text={p.headline} color="#82ebaa" size={fit(p.headline, 78)} p={kf(lt, [0.5, 1.7], [0, 1])} />
            <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><rect x={110} y={455} width={860} height={135} rx={18} fill="none" stroke="#ffdd57" strokeWidth={7} strokeDasharray={per} strokeDashoffset={per * (1 - bp)} strokeLinecap="round" /></svg>
            <Teacher t={lt} x={880} y={1250} s={1.0} pose="point" target={[540, 560]} />
          </Layer>
          <Layer cam={cam} depth={1.3}><Dust t={lt + 3} n={10} /></Layer>
        </>);
      }}</Scene>

      <Scene t={t} start={6.0} end={9.0}>{(lt) => {
        const idx = lt < 0.4 ? -1 : lt < 1.2 ? 0 : lt < 2.0 ? 1 : 2;
        const cam: Cam = {px: 540, py: kf(lt, [0, 1.6, 3.0], [470, 640, 660]), s: kf(lt, [0, 2.0, 2.15, 3.0], [1.18, 1.2, 1.38, 1.2]), r: 0, sx: shake(lt, 2.1, 14), sy: shake(lt, 2.15, 10)};
        const ys = [370, 520, 670];
        return (<>
          <Layer cam={cam} depth={0.55}><Classroom /><Dust t={lt + 5} /></Layer>
          <Layer cam={cam}>
            <Board />
            <Chalk y={170} text={p.boardTitle} color="#aac8b9" size={fit(p.boardTitle, 62)} p={kf(lt, [0, 0.4], [0, 1])} />
            {p.bullets.map((b, i) => <Chalk key={i} y={ys[i]} text={b} color={i === 1 ? '#82ebaa' : '#f5f5f0'} size={fit(b, 60)} p={kf(lt, [0.4 + i * 0.8, 1.1 + i * 0.8], [0, 1])} />)}
            <Chalk y={850} text={p.result} color="#ffdd57" size={fit(p.result, 96)} p={kf(lt, [2.0, 2.5], [0, 1])} />
            <Sparkles lt={lt} cx={540} cy={890} start={2.0} />
            <Chalk y={975} text={p.footer} color="#aac8b9" size={28} />
            <Teacher t={lt} x={880} y={1250} s={1.0} pose="point" target={[540, idx < 0 ? 440 : ys[Math.min(idx, 2)] + 30]} />
          </Layer>
          <Layer cam={cam} depth={1.3}><Dust t={lt + 8} n={10} /></Layer>
        </>);
      }}</Scene>

      <Scene t={t} start={9.0} end={12.1}>{(lt) => {
        const cam: Cam = {px: 540, py: 900, s: kf(lt, [0, 3.1], [1.18, 1.0]), r: kf(lt, [0, 3.1], [1.5, 0])};
        const q = sp(lt, 0.25, 8), q2 = sp(lt, 0.7, 9);
        return (<>
          <Layer cam={cam} depth={0.5}><Sunburst t={lt + 4} a="#0f5a3e" b="#0a3d2a" /><Dust t={lt} /></Layer>
          <Layer cam={cam}>
            {Array.from({length: 16}).map((_, i) => { const d0 = 0.2 + rnd(i) * 1.5, fall = kf(lt, [d0, d0 + 2.0], [-200, 1900], Easing.in(Easing.quad)); return <div key={i} style={{position: 'absolute', left: 40 + rnd(i + 7) * 920, top: fall}}><Coin size={56 + rnd(i + 2) * 34} rot={lt * 240 + i * 50} /></div>; })}
            <div style={{position: 'absolute', left: 0, width: 1080, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 170, color: '#fff', transform: `scale(${0.2 + 0.8 * q})`, opacity: Math.min(1, q * 2), WebkitTextStroke: '8px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 12px 0 rgba(0,0,0,0.35),0 0 50px rgba(130,235,170,0.5)'}}>CASHLAB</div>
            <div style={{position: 'absolute', left: 0, width: 1080, top: 520, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 210, color: '#ffdd57', transform: `scale(${0.2 + 0.8 * q2}) rotate(${(1 - q2) * 10}deg)`, opacity: Math.min(1, q2 * 2), WebkitTextStroke: '9px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 12px 0 rgba(0,0,0,0.35),0 0 60px rgba(255,221,87,0.6)'}}>TV</div>
            <div style={{position: 'absolute', left: 190, top: 860 + Math.sin(lt * 6) * 8, width: 700, height: 120, borderRadius: 60, background: '#ff3b3b', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 60, textAlign: 'center', lineHeight: '120px', boxShadow: '0 14px 0 #9c1c1c', transform: `scale(${0.3 + 0.7 * sp(lt, 1.1, 8)})`}}>SUBSCRIBE</div>
            <Teacher t={lt} x={540} y={1130} s={1.0} pose="wave" enterAt={0.2} />
          </Layer>
        </>);
      }}</Scene>

      {ci >= 0 && (() => { const c = bounds[ci]; const lt = t - c.a; const q = spring({frame: lt * fps, fps, config: {damping: 14, stiffness: 180}}); const out = kf(t, [c.b - 0.2, c.b], [1, 0]);
        return <div style={{position: 'absolute', left: 40, top: 1790 + (1 - q) * 60, width: 1000, height: 96, borderRadius: 24, background: 'rgba(14,14,18,0.88)', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: Math.min(46, Math.floor(940 / (p.caps[ci].length * 0.58))), textAlign: 'center', lineHeight: '96px', opacity: out * Math.min(1, q * 1.5), boxShadow: '0 10px 30px rgba(0,0,0,0.4)', whiteSpace: 'nowrap'}}>{p.caps[ci]}</div>; })()}

      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,0.5) 100%)', pointerEvents: 'none'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'overlay', opacity: 0.16, pointerEvents: 'none'}}><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={frame % 9} /><feColorMatrix type="saturate" values="0" /></filter><rect width={1080} height={1920} filter="url(#grain)" /></svg>
      <AbsoluteFill style={{background: '#fff', opacity: Math.max(0, 0.55 - Math.abs(t - 8.1) * 5) + Math.max(0, 0.3 - Math.abs(t - 3.0) * 6), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
