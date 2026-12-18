import React from 'react';
import { Composition } from 'remotion';
import { FamilyChat, TOTAL } from './FamilyChat';
import { RealFamily, TOTAL as REAL_TOTAL } from './RealFamily';
import { MoodLift, TOTAL as MOOD_TOTAL } from './MoodLift';
import { NothingToWear, TOTAL as NTW_TOTAL } from './NothingToWear';

export const OceanRoot: React.FC = () => (
  <>
    <Composition id="OceanFamilyChat" component={FamilyChat} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />
    <Composition id="OceanRealFamily" component={RealFamily} width={1080} height={1920} fps={24} durationInFrames={REAL_TOTAL} />
    <Composition id="OceanMoodLift" component={MoodLift} width={1080} height={1920} fps={30} durationInFrames={MOOD_TOTAL} />
    <Composition id="OceanNothingToWear" component={NothingToWear} width={1080} height={1920} fps={24} durationInFrames={NTW_TOTAL} />
  </>
);
