import React from "react";
import { Composition } from "remotion";
import { EcommerceShowcase } from "./Composition";
import { VIDEO_CONFIG } from "./components/Theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EcommerceShowcase"
        component={EcommerceShowcase}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
