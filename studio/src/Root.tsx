import React from "react";
import { Composition } from "remotion";
import { TextCard } from "./TextCard";
import { VertexFilm } from "./vertex/VertexFilm";

// Starter composition. Per-job compositions live in ../jobs/<job>/ and are registered here.
export const Root: React.FC = () => (
  <>
    <Composition
      id="TextCard"
      component={TextCard}
      durationInFrames={72}
      fps={23.976}
      width={1920}
      height={1080}
      defaultProps={{ text: "3 MISTAKES", highlight: "#00E5FF" }}
    />
    <Composition id="VertexFilm" component={VertexFilm} durationInFrames={1200} fps={30} width={1080} height={1920} />
  </>
);
