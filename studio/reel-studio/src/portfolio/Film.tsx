// "The empty card" - Hafiz Afaq showreel. 120 BPM = 15 frames a beat, 60 a bar. Every section starts on a bar or a beat.
import React from 'react';
import { AbsoluteFill as AF, useCurrentFrame } from 'remotion';
import { C, E, ip, useFonts } from './kit';
import { Ads, Burst, Hook, Menu } from './SceneA';
import { Auto, End, Films, Kids, Wall, Web } from './SceneB';
export const Film: React.FC = () => {
  useFonts(); const f = useCurrentFrame(), win = (a: number, b: number) => f >= a && f < b;
  return (
    <AF style={{ background: '#000' }}>
      {f < 120 && <Hook f={f} />}
      {win(120, 210) && <Burst f={f} />}
      {win(210, 300) && <><Menu f={f} />{f < 217 && <AF style={{ background: C.paper, opacity: ip(f, 210, 216, 1, 0) }} />}</>}
      {win(300, 514) && <Ads f={f} />}
      {win(502, 600) && <AF style={{ clipPath: f < 514 ? `circle(${ip(f, 502, 513, 0, 120, E.in)}% at 50% 47%)` : undefined }}><Kids f={f} /></AF>}
      {win(600, 810) && <Films f={f} />}
      {win(810, 960) && <Web f={f} />}
      {win(960, 1080) && <Auto f={f} />}
      {win(1080, 1140) && <Wall f={f} />}
      {f >= 1140 && <End f={f} />}
    </AF>
  );
};
