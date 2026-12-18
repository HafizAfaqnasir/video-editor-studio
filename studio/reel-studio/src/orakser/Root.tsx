import React from 'react';
import { Composition } from 'remotion';
import { Mistakes, TOTAL } from './Mistakes';
export const OrakserRoot: React.FC = () => (
  <Composition id="OrakserMistakes" component={Mistakes} width={1080} height={1920} fps={25} durationInFrames={TOTAL} />
);
