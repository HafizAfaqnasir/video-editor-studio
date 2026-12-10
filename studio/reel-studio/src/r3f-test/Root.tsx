import React from 'react';
import { Composition } from 'remotion';
import { PhysicsGlow } from './PhysicsGlow';
export const Root: React.FC = () => (
  <Composition id="PhysicsGlow" component={PhysicsGlow} durationInFrames={90} fps={30} width={1080} height={1920} />
);
