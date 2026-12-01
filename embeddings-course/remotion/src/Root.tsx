import React from "react";
import { Composition } from "remotion";
import { makeEpisode, makeThumbnail, type EpisodeDefinition, type EpisodeProps } from "./episodes/Episode";
import { definitionFor as embDef } from "./episodes/registry";
import { definitionFor as lmDef } from "./episodes/lm/registry";
import { definitionFor as ragDef } from "./episodes/rag/registry";
import { loadEpisode } from "./lib/load";
import { size } from "./style";
import embSeries from "./series.json";
import lmSeries from "./series-lm.json";
import ragSeries from "./series-rag.json";

const pad = (n: number) => String(n).padStart(2, "0");

// One channel, several series (bible 3.12). Composition ids: Ep07 (Embeddings), LMEp07, RAGEp07.
const SERIES: { code: string; prefix: string; episodes: { episode: number }[]; def: (n: number) => EpisodeDefinition }[] = [
  { code: "emb", prefix: "", episodes: embSeries.episodes, def: embDef },
  { code: "lm", prefix: "LM", episodes: lmSeries.episodes, def: lmDef },
  { code: "rag", prefix: "RAG", episodes: ragSeries.episodes, def: ragDef },
];

export const RemotionRoot: React.FC = () => (
  <>
    {SERIES.flatMap(({ code, prefix, episodes, def: defFor }) =>
      episodes.map(({ episode }) => {
        const def = defFor(episode);
        const id = `${prefix}Ep${pad(episode)}`;
        return (
          <React.Fragment key={id}>
            <Composition
              id={id}
              component={makeEpisode(def)}
              width={size.width}
              height={size.height}
              fps={size.fps}
              durationInFrames={size.fps * 60}
              defaultProps={{ episode, series: code, animatic: false } as EpisodeProps}
              calculateMetadata={async ({ props }) => {
                const data = await loadEpisode(episode, code);
                return { durationInFrames: Math.ceil(data.timing.total_sec * size.fps), props: { ...props, data } };
              }}
            />
            {/* A Composition, not a <Still>: <Freeze> needs room to reach the key frame. Render frame 0. */}
            <Composition
              id={`${id}-Thumb`}
              component={makeThumbnail(def)}
              width={1280}
              height={720}
              fps={size.fps}
              durationInFrames={size.fps * 600}
              defaultProps={{ episode, series: code } as EpisodeProps}
              calculateMetadata={async ({ props }) => ({ props: { ...props, data: await loadEpisode(episode, code) } })}
            />
          </React.Fragment>
        );
      }),
    )}
  </>
);
