import React from 'react';
import {AbsoluteFill, Audio, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

export const FONT = 'DejaVu Sans, Arial, sans-serif';
export const INK = '#1a1a20';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const io = Easing.inOut(Easing.cubic);
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const kf = (t: number, times: number[], vals: number[], e: (n: number) => number = io) =>
  interpolate(t, times, vals, {...clamp, easing: e});

export type Cam = {px: number; py: number; s: number; r?: number; sx?: number; sy?: number};
const camTransform = (c: Cam, depth = 1) => {
  const s = 1 + (c.s - 1) * depth;
  const px = 540 + (c.px - 540) * depth, py = 960 + (c.py - 960) * depth;
  return `translate(${540 + (c.sx ?? 0)}px,${960 + (c.sy ?? 0)}px) rotate(${(c.r ?? 0) * depth}deg) scale(${s}) translate(${-px}px,${-py}px)`;
};
export const Layer: React.FC<{cam: Cam; depth?: number; children?: React.ReactNode}> = ({cam, depth = 1, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: camTransform(cam, depth)}}>{children}</div>
);

export const Scene: React.FC<{t: number; start: number; end: number; noIn?: boolean; children: (lt: number) => React.ReactNode}> = ({t, start, end, noIn, children}) => {
  const W = 0.35;
  if (t < start || t > end + W) return null;
  const inP = noIn ? 1 : kf(t, [start, start + W], [0, 1], Easing.out(Easing.cubic));
  const outP = kf(t, [end, end + W], [0, 1], Easing.in(Easing.cubic));
  const x = (1 - inP) * 1080 - outP * 1080;
  const blur = (1 - inP) * 16 + outP * 16;
  return <AbsoluteFill style={{transform: `translateX(${x}px)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>{children(t - start)}</AbsoluteFill>;
};

/* ---------- pieces ---------- */
export const Sunburst: React.FC<{t: number; a: string; b: string}> = ({t, a, b}) => (
  <div style={{position: 'absolute', left: -900, top: -500, width: 2880, height: 2880, background: `repeating-conic-gradient(from ${t * 6}deg at 50% 50%, ${a} 0deg 9deg, ${b} 9deg 18deg)`, opacity: 1}} />
);
export const Classroom: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: -600, top: -600, width: 2280, height: 2400, background: 'linear-gradient(#f6ecd2,#e0cb9d)'}} />
    <div style={{position: 'absolute', left: -600, top: 1800, width: 2280, height: 900, background: 'repeating-linear-gradient(90deg,#b98f5b 0 120px,#a98050 120px 124px)'}} />
    <div style={{position: 'absolute', left: -600, top: 1794, width: 2280, height: 12, background: INK}} />
    <div style={{position: 'absolute', left: 120, top: -100, width: 260, height: 2300, background: 'linear-gradient(rgba(255,255,255,0.35),rgba(255,255,255,0))', transform: 'rotate(18deg)', transformOrigin: '0 0'}} />
    <div style={{position: 'absolute', left: 520, top: -100, width: 160, height: 2300, background: 'linear-gradient(rgba(255,255,255,0.25),rgba(255,255,255,0))', transform: 'rotate(18deg)', transformOrigin: '0 0'}} />
  </>
);
export const Dust: React.FC<{t: number; n?: number}> = ({t, n = 28}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const x = rnd(i) * 1400 - 160 + Math.sin(t * 0.8 + i) * 30;
      const y = ((rnd(i + 50) * 2400 - t * (18 + rnd(i + 9) * 26)) % 2400 + 2400) % 2400 - 200;
      const r = 2 + rnd(i + 3) * 5;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: 'rgba(255,255,255,0.5)', filter: 'blur(1px)'}} />;
    })}
  </>
);
export const Chalk: React.FC<{y: number; text: string; color: string; size: number; p?: number; x?: number}> = ({y, text, color, size, p = 1, x = 540}) => {
  const pp = Math.max(0, Math.min(1, p));
  if (pp <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x - 540, width: 1080, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: size, color, whiteSpace: 'pre', filter: 'url(#chalk)', textShadow: `0 0 14px ${color}66`, clipPath: `inset(-20px ${(1 - pp) * 100}% -20px 0)`}}>{text}</div>
  );
};
export const Board: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 30, top: 110, width: 1020, height: 970, borderRadius: 26, background: 'linear-gradient(#8a5c33,#6a4524)', boxShadow: '0 40px 60px rgba(0,0,0,0.35)'}} />
    <div style={{position: 'absolute', left: 64, top: 144, width: 952, height: 892, borderRadius: 12, background: 'radial-gradient(ellipse at 50% 35%,#2a6a4f,#173d2d 80%)', boxShadow: 'inset 0 0 60px rgba(0,0,0,0.55)'}} />
    <div style={{position: 'absolute', left: 64, top: 144, width: 952, height: 892, borderRadius: 12, background: 'linear-gradient(115deg,rgba(255,255,255,0.0) 30%,rgba(255,255,255,0.07) 45%,rgba(255,255,255,0) 60%)'}} />
    <div style={{position: 'absolute', left: 120, top: 1058, width: 840, height: 26, borderRadius: 8, background: '#5d3b1d'}} />
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 190 + i * 70, top: 1040, width: 46, height: 18, borderRadius: 6, background: ['#f5f5f0', '#ffdd57', '#ff96a0'][i]}} />)}
  </>
);
export const Coin: React.FC<{size: number; rot?: number; label?: string}> = ({size, rot = 0, label = '₹'}) => {
  const sx = Math.cos((rot * Math.PI) / 180);
  return (
    <div style={{width: size, height: size, transform: `scaleX(${Math.abs(sx) < 0.06 ? 0.06 : sx})`, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%,#fff3b0,#f5b914 55%,#b9780a)', border: `${size * 0.06}px solid #7a4d05`, boxShadow: `0 ${size * 0.08}px ${size * 0.2}px rgba(0,0,0,0.35)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: label.length > 2 ? size * 0.3 : size * 0.5, color: '#6b4204'}}>{sx > 0 ? label : ''}</div>
  );
};
export const Sparkles: React.FC<{lt: number; cx: number; cy: number; start: number}> = ({lt, cx, cy, start}) => {
  const p = kf(lt, [start, start + 0.7], [0, 1], Easing.out(Easing.cubic));
  if (lt < start || p >= 1) return null;
  return (
    <>
      {Array.from({length: 20}).map((_, i) => {
        const a = (i / 20) * Math.PI * 2 + rnd(i) * 0.4, d = 80 + p * (260 + rnd(i + 4) * 160);
        const L = 40 * (1 - p) + 6;
        return <div key={i} style={{position: 'absolute', left: cx + Math.cos(a) * d, top: cy + Math.sin(a) * d, width: L, height: 8, borderRadius: 4, background: i % 2 ? '#ffe36b' : '#ffffff', opacity: 1 - p, transform: `rotate(${(a * 180) / Math.PI}deg)`}} />;
      })}
    </>
  );
};
export const Teacher: React.FC<{t: number; x: number; y: number; s?: number; pose: 'idle' | 'point' | 'wave'; target?: [number, number]; enterAt?: number}> = ({t, x, y, s = 1, pose, target = [540, 500], enterAt}) => {
  const {fps} = useVideoConfig();
  const ent = enterAt === undefined ? 1 : spring({frame: (t - enterAt) * fps, fps, config: {damping: 11, stiffness: 90}});
  const offX = (1 - ent) * 520;
  const bob = Math.sin(t * 4) * 3, tilt = Math.sin(t * 2) * 2;
  const blink = t % 3.1 < 0.12;
  const mouth = 4 + 12 * Math.abs(Math.sin(t * 13));
  const r = 70, sx = 0, sy = r + 40, hx = 0, hy = r + 230;
  const tx = (target[0] - x - offX) / s, ty = (target[1] - y) / s;
  const dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
  const hand = [sx + ux * 230, sy + uy * 230];
  const w = Math.sin(t * 11) * 22;
  const S = {stroke: INK, strokeWidth: 17, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none'} as const;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <ellipse cx={x + offX} cy={y + (r + 230 + 250) * s + 6} rx={150 * s} ry={22 * s} fill="rgba(0,0,0,0.25)" />
      <g transform={`translate(${x + offX},${y + bob}) scale(${s})`}>
        <polyline {...S} points={`${0},${r} ${hx},${hy}`} />
        {[-1, 1].map((q) => <polyline key={q} {...S} points={`${hx},${hy} ${q * 62},${hy + 122} ${q * 86},${hy + 252}`} />)}
        {pose === 'wave' && (<>
          <polyline {...S} points={`${sx},${sy} ${-110},${sy - 70} ${-150 + w},${sy - 175}`} />
          <polyline {...S} points={`${sx},${sy} ${70},${sy + 120}`} />
        </>)}
        {pose === 'idle' && (<>
          <polyline {...S} points={`${sx},${sy} ${-80},${sy + 100} ${-70},${sy + 200}`} />
          <polyline {...S} points={`${sx},${sy} ${80},${sy + 100} ${70},${sy + 200}`} />
        </>)}
        {pose === 'point' && (<>
          <polyline {...S} points={`${sx},${sy} ${hand[0]},${hand[1]}`} />
          <line x1={hand[0]} y1={hand[1]} x2={tx + 22} y2={ty + 50} stroke="#c8934a" strokeWidth={10} strokeLinecap="round" />
          <circle cx={tx + 22} cy={ty + 50} r={9} fill="#ffdd57" />
          <polyline {...S} points={`${sx},${sy} ${90},${sy + 90} ${46},${sy + 175}`} />
        </>)}
        <polygon points={`0,${r + 12} -34,${r + 2} -34,${r + 34}`} fill="#e04b4b" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <polygon points={`0,${r + 12} 34,${r + 2} 34,${r + 34}`} fill="#e04b4b" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <g transform={`rotate(${tilt})`}>
          <circle cx={0} cy={0} r={r} fill="#f6ecd2" stroke={INK} strokeWidth={17} />
          {[-34, 14].map((ex) => (<g key={ex}>
            <circle cx={ex} cy={-6} r={21} fill="rgba(255,255,255,0.6)" stroke={INK} strokeWidth={6} />
            {blink ? <line x1={ex - 8} y1={-6} x2={ex + 8} y2={-6} stroke={INK} strokeWidth={5} /> : <circle cx={ex + (ux > 0 ? 3 : -3)} cy={-6} r={5} fill={INK} />}
          </g>))}
          <line x1={-13} y1={-6} x2={-8} y2={-6} stroke={INK} strokeWidth={6} />
          <line x1={-60} y1={-14} x2={-70} y2={-18} stroke={INK} strokeWidth={5} />
          <ellipse cx={-14} cy={34} rx={13} ry={mouth / 2 + 3} fill="#7a2a2a" stroke={INK} strokeWidth={6} />
        </g>
      </g>
    </svg>
  );
};

/* ---------- main ---------- */
export const Lesson: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const sp = (lt: number, delay: number, damping = 10) => spring({frame: (lt - delay) * fps, fps, config: {damping, stiffness: 160}});
  const shake = (lt: number, at: number, amp: number) => { const q = Math.max(0, 1 - (lt - at) * 4); return lt < at ? 0 : Math.sin(lt * 90) * amp * q * q; };

  const caps = [
    {a: 0.4, b: 3.0, text: 'How fast does money double?'},
    {a: 3.35, b: 6.0, text: 'Divide 72 by the interest rate'},
    {a: 6.35, b: 9.0, text: 'At 12% a year, that is 6 years'},
    {a: 9.35, b: 12.1, text: 'Follow CashLab TV for more'},
  ];
  const cap = caps.find((c) => t >= c.a && t < c.b);

  return (
    <AbsoluteFill style={{background: '#101614', overflow: 'hidden'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="chalk"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} /></filter>
      </svg>
      <Audio src={staticFile('mix.wav')} />

      {/* SCENE 1: hook */}
      <Scene t={t} start={0} end={3.0} noIn>{(lt) => {
        const cam: Cam = {px: 540, py: kf(lt, [0, 3.3], [960, 880]), s: kf(lt, [0, 3.3], [1.0, 1.14]), r: kf(lt, [0, 3.3], [1.2, -1.2]), sx: shake(lt, 1.6, 10)};
        const line = (txt: string, y: number, size: number, d: number, color = '#fff') => {
          const q = sp(lt, d);
          return <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: size, color, transform: `scale(${0.3 + 0.7 * q}) rotate(${(1 - q) * -8}deg)`, opacity: Math.min(1, q * 2), WebkitTextStroke: '6px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,0.35)'}}>{txt}</div>;
        };
        return (<>
          <Layer cam={cam} depth={0.5}><Sunburst t={lt} a="#0f5a3e" b="#0a3d2a" /><Dust t={lt} /></Layer>
          <Layer cam={cam}>
            {line('HOW FAST', 250, 120, 0.2)}
            {line('DOES YOUR MONEY', 400, 84, 0.6)}
            <div style={{position: 'absolute', left: 0, width: 1080, top: 520, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 185, color: '#ffdd57', transform: `scale(${0.2 + 0.8 * sp(lt, 1.1, 7)}) rotate(${Math.sin(lt * 9) * 2.5}deg)`, WebkitTextStroke: '9px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 0 60px rgba(255,221,87,0.6),0 14px 0 rgba(0,0,0,0.35)', opacity: Math.min(1, sp(lt, 1.1, 7) * 2)}}>DOUBLE?</div>
            <Teacher t={lt} x={540} y={1180} s={1.0} pose="wave" enterAt={0.1} />
            {Array.from({length: 14}).map((_, i) => {
              const d0 = 1.0 + rnd(i) * 1.2, fall = kf(lt, [d0, d0 + 1.4], [-200, 1800], Easing.in(Easing.quad));
              return lt > d0 ? <div key={i} style={{position: 'absolute', left: 60 + rnd(i + 7) * 880, top: fall}}><Coin size={70 + rnd(i + 2) * 40} rot={lt * 260 + i * 40} /></div> : null;
            })}
          </Layer>
        </>);
      }}</Scene>

      {/* SCENE 2: formula */}
      <Scene t={t} start={3.0} end={6.0}>{(lt) => {
        const cam: Cam = {px: kf(lt, [0, 1.0, 2.9], [540, 540, 540]), py: kf(lt, [0, 1.0, 1.7, 2.9], [900, 900, 520, 480]), s: kf(lt, [0, 1.0, 1.7, 2.9], [1.0, 1.0, 1.3, 1.38]), r: kf(lt, [0, 3], [-1, 1])};
        return (<>
          <Layer cam={cam} depth={0.55}><Classroom /><Dust t={lt} /></Layer>
          <Layer cam={cam}>
            <Board />
            <Chalk y={185} text="RULE OF 72" color="#ffdd57" size={100} p={kf(lt, [0, 0.7], [0, 1])} />
            <Chalk y={470} text="72 ÷ rate = years" color="#82ebaa" size={80} p={kf(lt, [0.5, 1.7], [0, 1])} />
            {(() => { const p = kf(lt, [1.7, 2.2], [0, 1]); const per = 2 * (860 + 135); return (
              <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><rect x={110} y={450} width={860} height={135} rx={18} fill="none" stroke="#ffdd57" strokeWidth={7} strokeDasharray={per} strokeDashoffset={per * (1 - p)} strokeLinecap="round" /></svg>
            ); })()}
            <Teacher t={lt} x={880} y={1250} s={1.0} pose="point" target={[540, 560]} />
          </Layer>
          <Layer cam={cam} depth={1.3}><Dust t={lt + 3} n={10} /></Layer>
        </>);
      }}</Scene>

      {/* SCENE 3: example */}
      <Scene t={t} start={6.0} end={9.0}>{(lt) => {
        const yr = Math.round(kf(lt, [0.9, 2.1], [0, 6], Easing.linear));
        const split = lt > 2.2;
        const cam: Cam = {px: 540, py: kf(lt, [0, 0.8, 1.6, 2.2, 3.0], [470, 470, 760, 760, 780]), s: kf(lt, [0, 0.8, 1.6, 2.2, 2.35, 3.0], [1.22, 1.22, 1.2, 1.2, 1.4, 1.2]), r: 0, sx: shake(lt, 2.2, 14), sy: shake(lt, 2.25, 10)};
        const p6 = sp(lt, 0.45, 8);
        return (<>
          <Layer cam={cam} depth={0.55}><Classroom /><Dust t={lt + 5} /></Layer>
          <Layer cam={cam}>
            <Board />
            <Chalk y={170} text="EXAMPLE: 12% A YEAR" color="#aac8b9" size={62} p={kf(lt, [0, 0.5], [0, 1])} />
            <Chalk y={300} text="72 ÷ 12 =" color="#f5f5f0" size={130} p={kf(lt, [0.1, 0.7], [0, 1])} x={440} />
            <div style={{position: 'absolute', left: 785, top: 270, fontFamily: FONT, fontWeight: 700, fontSize: 200, color: '#82ebaa', transform: `scale(${p6})`, textShadow: '0 0 30px #82ebaa88', filter: 'url(#chalk)'}}>6</div>
            {/* timeline */}
            <div style={{position: 'absolute', left: 140, top: 925, width: 800, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.25)'}} />
            <div style={{position: 'absolute', left: 140, top: 925, width: 800 * (yr / 6), height: 10, borderRadius: 5, background: '#ffdd57'}} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{position: 'absolute', left: 140 + (800 / 6) * i - 18, top: 945, width: 36, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 28, color: i <= yr ? '#ffdd57' : 'rgba(255,255,255,0.4)'}}>{i}</div>)}
            <div style={{position: 'absolute', left: 140 + (800 / 6) * yr - 17, top: 912, width: 34, height: 34, borderRadius: '50%', background: '#ffdd57', boxShadow: '0 0 20px #ffdd57'}} />
            <Chalk y={975} text="YEARS" color="#aac8b9" size={26} />
            {/* coins */}
            {!split ? (
              <div style={{position: 'absolute', left: 540 - 85, top: 560 + Math.sin(lt * 5) * 8}}><Coin size={170} rot={lt * 300} label="₹100" /></div>
            ) : (<>
              <div style={{position: 'absolute', left: 540 - 85 - 140 * sp(lt, 2.2, 9), top: 560}}><Coin size={170} rot={0} label="₹100" /></div>
              <div style={{position: 'absolute', left: 540 - 85 + 140 * sp(lt, 2.2, 9), top: 560}}><Coin size={170} rot={0} label="₹100" /></div>
              <Chalk y={745} text="= ₹200" color="#ffdd57" size={100} p={kf(lt, [2.4, 2.9], [0, 1])} />
            </>)}
            <Sparkles lt={lt} cx={540} cy={645} start={2.2} />
            <Teacher t={lt} x={880} y={1250} s={1.0} pose="point" target={yr < 6 ? [540, 560] : [700, 330]} />
          </Layer>
          <Layer cam={cam} depth={1.3}><Dust t={lt + 8} n={10} /></Layer>
        </>);
      }}</Scene>

      {/* SCENE 4: outro */}
      <Scene t={t} start={9.0} end={12.1}>{(lt) => {
        const cam: Cam = {px: 540, py: 900, s: kf(lt, [0, 3.1], [1.18, 1.0]), r: kf(lt, [0, 3.1], [1.5, 0])};
        const q = sp(lt, 0.25, 8), q2 = sp(lt, 0.7, 9);
        return (<>
          <Layer cam={cam} depth={0.5}><Sunburst t={lt + 4} a="#0f5a3e" b="#0a3d2a" /><Dust t={lt} /></Layer>
          <Layer cam={cam}>
            {Array.from({length: 16}).map((_, i) => {
              const d0 = 0.2 + rnd(i) * 1.5, fall = kf(lt, [d0, d0 + 2.0], [-200, 1900], Easing.in(Easing.quad));
              return <div key={i} style={{position: 'absolute', left: 40 + rnd(i + 7) * 920, top: fall}}><Coin size={56 + rnd(i + 2) * 34} rot={lt * 240 + i * 50} /></div>;
            })}
            <div style={{position: 'absolute', left: 0, width: 1080, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 170, color: '#fff', transform: `scale(${0.2 + 0.8 * q})`, opacity: Math.min(1, q * 2), WebkitTextStroke: '8px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 12px 0 rgba(0,0,0,0.35),0 0 50px rgba(130,235,170,0.5)'}}>CASHLAB</div>
            <div style={{position: 'absolute', left: 0, width: 1080, top: 520, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 210, color: '#ffdd57', transform: `scale(${0.2 + 0.8 * q2}) rotate(${(1 - q2) * 10}deg)`, opacity: Math.min(1, q2 * 2), WebkitTextStroke: '9px #0b1f17', paintOrder: 'stroke fill', textShadow: '0 12px 0 rgba(0,0,0,0.35),0 0 60px rgba(255,221,87,0.6)'}}>TV</div>
            <div style={{position: 'absolute', left: 190, top: 860 + Math.sin(lt * 6) * 8, width: 700, height: 120, borderRadius: 60, background: '#ff3b3b', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 60, textAlign: 'center', lineHeight: '120px', boxShadow: '0 14px 0 #9c1c1c', transform: `scale(${0.3 + 0.7 * sp(lt, 1.1, 8)})`}}>SUBSCRIBE</div>
            <Teacher t={lt} x={540} y={1130} s={1.0} pose="wave" enterAt={0.2} />
          </Layer>
        </>);
      }}</Scene>

      {/* HUD: caption */}
      {cap && (() => {
        const lt = t - cap.a; const q = spring({frame: lt * fps, fps, config: {damping: 14, stiffness: 180}});
        const out = kf(t, [cap.b - 0.2, cap.b], [1, 0]);
        return <div style={{position: 'absolute', left: 60, top: 1790 + (1 - q) * 60, width: 960, height: 96, borderRadius: 24, background: 'rgba(14,14,18,0.88)', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 48, textAlign: 'center', lineHeight: '96px', opacity: out * Math.min(1, q * 1.5), boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>{cap.text}</div>;
      })()}

      {/* finishing: vignette, grain, flash */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,0.5) 100%)', pointerEvents: 'none'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'overlay', opacity: 0.16, pointerEvents: 'none'}}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={frame % 9} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width={1080} height={1920} filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{background: '#fff', opacity: Math.max(0, 0.55 - Math.abs(t - 8.05) * 5) + Math.max(0, 0.3 - Math.abs(t - 3.0) * 6), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
