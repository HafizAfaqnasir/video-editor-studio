import React from 'react';
import { Composition } from 'remotion';
import { AppMockup } from './styles/AppMockup';
import { Headline } from './styles/Headline';
import { InkWash } from './styles/InkWash';
import { MapRoute } from './styles/MapRoute';
import { PaperDesk } from './styles/PaperDesk';
import { ScreenZoom } from './styles/ScreenZoom';
import { StatChart } from './styles/StatChart';
import { Teardown } from './styles/Teardown';
import { Timeline } from './styles/Timeline';
import { AfaqReel } from './afaq/AfaqReel';
import { AsmaLi } from './asma/AsmaLi';
import { AsmaLi2 } from './asma/AsmaLi2';

const base = { width: 1080, height: 1920, fps: 30, durationInFrames: 150 };

// One <Composition> per style. Skills add or replace only their own entry.
export const Root: React.FC = () => (
  <>
    <Composition id="AppMockup" component={AppMockup} {...base} />
    <Composition id="Headline" component={Headline} {...base} />
    <Composition id="InkWash" component={InkWash} {...base} defaultProps={{ title1: '山', title2: '水', subtitle: 'Japan travel vlog', chapter: 'Chapter 1' }} />
    <Composition id="MapRoute" component={MapRoute} {...base} defaultProps={{ place: 'Tip Top Cafe', minutes: 12, distance: '3.4 km' } as any} />
    <Composition id="PaperDesk" component={PaperDesk} {...base} />
    <Composition id="ScreenZoom" component={ScreenZoom} {...base} />
    <Composition id="StatChart" component={StatChart} {...base} />
    <Composition id="Teardown" component={Teardown} {...base} defaultProps={{ title: 'Mechanical keyboard', spec: '75% · hot-swap' }} />
    <Composition id="Timeline" component={Timeline} {...base} />
    <Composition id="AfaqReel" component={AfaqReel} width={1080} height={1920} fps={25} durationInFrames={798} />
    <Composition id="AsmaLi" component={AsmaLi} width={1080} height={1350} fps={30} durationInFrames={4143} />
    <Composition id="AsmaLi2" component={AsmaLi2} width={1080} height={1350} fps={30} durationInFrames={4233} />
  </>
);
