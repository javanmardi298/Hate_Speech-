import React from "react";
import { Composition } from "remotion";
import { makeEpisode, makeThumbnail, type EpisodeProps } from "./episodes/Episode";
import { definitionFor } from "./episodes/registry";
import { loadEpisode } from "./lib/load";
import { size } from "./style";
import series from "./series.json";

const pad = (n: number) => String(n).padStart(2, "0");

export const RemotionRoot: React.FC = () => (
  <>
    {series.episodes.map(({ episode }) => {
      const def = definitionFor(episode);
      return (
        <React.Fragment key={episode}>
          <Composition
            id={`Ep${pad(episode)}`}
            component={makeEpisode(def)}
            width={size.width}
            height={size.height}
            fps={size.fps}
            durationInFrames={size.fps * 60}
            defaultProps={{ episode, animatic: false } as EpisodeProps}
            calculateMetadata={async ({ props }) => {
              const data = await loadEpisode(episode);
              return { durationInFrames: Math.ceil(data.timing.total_sec * size.fps), props: { ...props, data } };
            }}
          />
          {/* A Composition, not a <Still>: <Freeze> needs room to reach the key frame. Render frame 0. */}
          <Composition
            id={`Ep${pad(episode)}-Thumb`}
            component={makeThumbnail(def)}
            width={1280}
            height={720}
            fps={size.fps}
            durationInFrames={size.fps * 600}
            defaultProps={{ episode } as EpisodeProps}
            calculateMetadata={async ({ props }) => ({ props: { ...props, data: await loadEpisode(episode) } })}
          />
        </React.Fragment>
      );
    })}
  </>
);
