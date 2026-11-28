// Generic episode renderer. An episode file (EpNN.tsx) only supplies its own scenes;
// title sting, Notebook panels, recap and end screen come from the motif library.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { EpisodeProvider, SceneProvider, sceneFrames, useCues, useEpisode, useScene } from "../lib/episode";
import type { EpisodeData, Scene } from "../lib/types";
import { AnimaticPlaceholder, CitationChip, EndScreen, Notebook, RecapCard, TitleSting } from "../motifs";
import { color, font, music, size } from "../style";
import series from "../series.json";

export type EpisodeDefinition = {
  /** scene id → component, for every scene of kind "scene" (and any override) */
  scenes: Record<string, React.FC>;
  /** the scene whose picture becomes the Recap card image and the thumbnail */
  keyScene: string;
  keyFrameSec?: number;
  /** three recap labels, ≤ 6 words each (approved at the animatic gate) */
  recapLabels: [string, string, string];
  /** citation chips: scene id → text */
  citations?: Record<string, string>;
  /** thumbnail: at most 3 words */
  thumbnailWords: string;
};

export type EpisodeProps = { episode: number; animatic?: boolean; data?: EpisodeData };

const DefaultNotebook: React.FC = () => {
  const ep = useEpisode();
  const scene = useScene();
  const c = useCues();
  const out = ep.handson?.panels.find((p) => p.scene === scene.id);
  const firstPause = c.silences.find((s) => s.kind === "pause" || s.kind === "predict");
  const predict = c.silences.find((s) => s.kind === "predict");
  const typeTo = Math.max(c.firstSpeech + 30, (firstPause?.from ?? c.duration - 15) - 6);
  return (
    <AbsoluteFill style={{ background: color.background }}>
      <Notebook
        lines={scene.code?.lines ?? []}
        output={out?.status === "ok" ? out.output ?? [] : ["(run tools/run_handson.py)"]}
        typeFrom={c.firstSpeech}
        typeTo={typeTo}
        highlightTo={predict?.from}
        predict={Boolean(predict)}
        predictFrom={predict?.from}
        predictTo={predict?.to}
        title={`Episode ${ep.script.episode} · panel ${scene.panel}`}
      />
    </AbsoluteFill>
  );
};

const DefaultRecap: React.FC<{ def: EpisodeDefinition }> = ({ def }) => {
  const ep = useEpisode();
  const c = useCues();
  const { fps } = useVideoConfig();
  const Key = def.scenes[def.keyScene];
  const keyLen = sceneFrames(ep, def.keyScene, fps).durationInFrames;
  const keyScene = ep.script.scenes.find((s) => s.id === def.keyScene)!;
  // recap sentences: the first three sentences after "recap"
  const sentences = c.speech.flatMap((s) => (s.text ?? "").split(/(?<=[.!?])\s+/).map((t) => ({ t, from: s.from })));
  const k = Math.max(0, sentences.findIndex((s) => /recap/i.test(s.t)) + 1);
  const at = [0, 1, 2].map((i) => sentences[Math.min(k + i, sentences.length - 1)]?.from ?? c.firstSpeech + i * 60) as [number, number, number];
  return (
    <AbsoluteFill style={{ background: color.background }}>
      <RecapCard
        image={Key ? <SceneProvider value={keyScene}><Freeze frame={Math.round((def.keyFrameSec ?? 0) * fps) || keyLen - 1}><Key /></Freeze></SceneProvider> : null}
        labels={def.recapLabels}
        labelAt={at}
      />
    </AbsoluteFill>
  );
};

const SceneSwitch: React.FC<{ scene: Scene; def: EpisodeDefinition; next: string | null }> = ({ scene, def, next }) => {
  const ep = useEpisode();
  const Custom = def.scenes[scene.id];
  if (Custom) return <Custom />;
  switch (scene.kind) {
    case "title_sting":
      return <TitleSting episode={ep.script.episode} title={ep.script.title} />;
    case "notebook":
      return <DefaultNotebook />;
    case "recap":
      return <DefaultRecap def={def} />;
    case "end_screen":
      return <EndScreen next={next} playlist="Embeddings, Explained · full series" />;
    default:
      return <AnimaticPlaceholder />;
  }
};

const AnimaticCaption: React.FC = () => {
  const ep = useEpisode();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const seg = ep.timing.segments.find((s) => s.type === "speech" && s.start <= t && t < s.end);
  const scene = ep.timing.scenes.find((s) => s.start <= t && t < s.end);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, bottom: 20, fontFamily: font.sans, fontSize: 26, color: color.muted, textAlign: "center" }}>
      {scene?.id} · {t.toFixed(1)} s {ep.timing.estimated ? "· ESTIMATED TIMING" : ""} — {seg?.text ?? ""}
    </div>
  );
};

/** Music bed ducked 20–25 dB under the voice (3.3 item 8, 3.10 Step 5). */
const musicVolume = (ep: EpisodeData, fps: number) => (f: number) => {
  const t = f / fps;
  const speaking = ep.timing.segments.some((s) => s.type === "speech" && s.start - 0.3 <= t && t < s.end + 0.3);
  const db = speaking ? music.underVoiceDb : music.betweenDb;
  const fadeOut = Math.min(1, Math.max(0, (ep.timing.total_sec - t) / music.fadeSec));
  return 10 ** (db / 20) * fadeOut;
};

export const makeEpisode = (def: EpisodeDefinition): React.FC<EpisodeProps> => ({ episode, animatic, data }) => {
  const { fps } = useVideoConfig();
  if (!data) throw new Error("episode data not loaded (calculateMetadata)");
  const nextTitle = series.episodes.find((e) => e.episode === episode + 1)?.title ?? null;
  return (
    <EpisodeProvider value={data}>
      <AbsoluteFill style={{ background: color.background, width: size.width, height: size.height }}>
        {data.script.scenes.map((scene) => {
          const fr = sceneFrames(data, scene.id, fps);
          return (
            <Sequence key={scene.id} from={fr.from} durationInFrames={fr.durationInFrames} name={`${scene.id} · ${scene.kind}`}>
              <SceneProvider value={scene}>
                <SceneSwitch scene={scene} def={def} next={nextTitle} />
                {def.citations?.[scene.id] && <CitationChip text={def.citations[scene.id]} at={Math.round(fr.leadIn * fps)} />}
              </SceneProvider>
            </Sequence>
          );
        })}
        {data.audio && <Audio src={staticFile(data.audio)} />}
        {data.music && <Audio src={staticFile("music/bed.wav")} volume={musicVolume(data, fps)} loop />}
        {animatic && <AnimaticCaption />}
      </AbsoluteFill>
    </EpisodeProvider>
  );
};

/** Thumbnail (3.7): one strong visual from the key scene, at most 3 words, the episode badge. */
export const makeThumbnail = (def: EpisodeDefinition): React.FC<EpisodeProps> => ({ episode, data }) => {
  const { fps } = useVideoConfig();
  if (!data) throw new Error("episode data not loaded");
  const Key = def.scenes[def.keyScene];
  const keyScene = data.script.scenes.find((s) => s.id === def.keyScene)!;
  const len = sceneFrames(data, def.keyScene, fps).durationInFrames;
  if (def.thumbnailWords.split(/\s+/).length > 3) console.warn("Thumbnail text over 3 words");
  return (
    <EpisodeProvider value={data}>
      <AbsoluteFill style={{ background: color.background }}>
        {/* the scene is laid out for 1920×1080; the thumbnail is 1280×720 */}
        <div style={{ position: "absolute", left: 0, top: 0, width: size.width, height: size.height, scale: 1280 / size.width, transformOrigin: "0 0" }}>
          <SceneProvider value={keyScene}>
            <Freeze frame={len - 1}>{Key ? <Key /> : null}</Freeze>
          </SceneProvider>
        </div>
        <div style={{ position: "absolute", left: 70, bottom: 60, whiteSpace: "nowrap", fontFamily: font.sans, fontSize: 100, fontWeight: 800, color: color.text, textShadow: "0 6px 30px #000" }}>{def.thumbnailWords}</div>
        <div style={{ position: "absolute", right: 70, top: 60, width: 170, height: 170, borderRadius: 85, background: color.primary, color: color.background, fontFamily: font.sans, fontSize: 84, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{episode}</div>
      </AbsoluteFill>
    </EpisodeProvider>
  );
};
