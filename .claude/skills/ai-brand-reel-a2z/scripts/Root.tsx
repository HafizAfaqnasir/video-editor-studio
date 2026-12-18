import React from 'react';
import { Composition } from 'remotion';
import { FamilyChat, TOTAL } from './FamilyChat';
import { RealFamily, TOTAL as REAL_TOTAL } from './RealFamily';

export const OceanRoot: React.FC = () => (
  <>
    <Composition id="OceanFamilyChat" component={FamilyChat} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />
    <Composition id="OceanRealFamily" component={RealFamily} width={1080} height={1920} fps={24} durationInFrames={REAL_TOTAL} />
  </>
);
