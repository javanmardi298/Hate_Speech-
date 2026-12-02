// Generic episode renderer. An episode file (EpNN.tsx) only supplies its own scenes;
// title sting, Notebook panels, recap and end screen come from the motif library.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { EpisodeProvider, SceneProvider, sceneFrames, useCues, useEpisode, useScene } from "../lib/episode";
import type { EpisodeData, Scene } from "../lib/types";
import { AnimaticPlaceholder, Background, CitationChip, DateStamp, EndScreen, EvidenceBadge, Notebook, RecapCard, SectionTitle, SeriesBadge, SourcesCard, TitleSting } from "../motifs";
import { fade, progress } from "../lib/anim";
import { color, font, music, seriesInfo, size } from "../style";

export type EpisodeDefinition = {
  /** scene id → component, for every scene of kind "scene" (and any override) */
  scenes: Record<string, React.FC>;
  /** the scene whose picture becomes the Recap card image and the thumbnail */
  keyScene: string;
  keyFrameSec?: number;
  /** three recap labels, ≤ 6 words each (approved at the animatic gate) */
  recapLabels: [string, string, string];
  /** source names shown on the scene where the idea is taught: scene id → one or more short citations */
  citations?: Record<string, string | string[]>;
  /** thumbnail: at most 3 words */
  thumbnailWords: string;
};

export type EpisodeProps = { episode: number; series?: string; animatic?: boolean; data?: EpisodeData };

const DefaultNotebook: React.FC = () => {
  const ep = useEpisode();
  const scene = useScene();
  const c = useCues();
  const out = ep.handson?.panels.find((p) => p.scene === scene.id);
  const firstPause = c.silences.find((s) => s.kind === "pause" || s.kind === "predict");
  const predict = c.silences.find((s) => s.kind === "predict");
  const typeTo = Math.max(c.firstSpeech + 30, (firstPause?.from ?? c.duration - 15) - 6);
  return (
    <AbsoluteFill>
      <Notebook
        lines={scene.code?.lines ?? []}
        output={out?.status === "ok" ? out.output ?? [] : []}
        typeFrom={c.firstSpeech}
        typeTo={typeTo}
        highlightTo={predict?.from}
        predict={Boolean(predict)}
        predictFrom={predict?.from}
        predictTo={predict?.to}
        title={`${ep.series === "emb" ? "Episode" : ep.series.toUpperCase()} ${ep.script.episode} · panel ${scene.panel}`}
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
    <AbsoluteFill>
      <RecapCard
        image={Key ? <SceneProvider value={keyScene}><Freeze frame={Math.round((def.keyFrameSec ?? 0) * fps) || keyLen - 1}><Key /></Freeze></SceneProvider> : null}
        labels={def.recapLabels}
        labelAt={at}
      />
    </AbsoluteFill>
  );
};

/** The scene that used to hold the title sting: the title already opened the episode, so this
 *  scene shows the episode title as a calm header while the voice links back and makes its promise. */
const PromiseCard: React.FC = () => {
  const ep = useEpisode();
  const c = useCues();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: font.sans }}>
      <div style={{ color: color.muted, fontSize: size.label, opacity: fade(f, 0, 15) }}>Episode {ep.script.episode}</div>
      <div style={{ color: color.text, fontSize: ep.script.title.length > 45 ? 64 : 76, fontWeight: 700, marginTop: 16, maxWidth: 1650, textAlign: "center", lineHeight: 1.15, hyphens: "manual", textWrap: "balance", opacity: fade(f, 6, 18), translate: `0px ${(1 - progress(f, 6, 22)) * 20}px` }}>{ep.script.title}</div>
      <div style={{ width: 300 * progress(f, c.firstSpeech, 30), height: 4, background: color.primary, borderRadius: 2, marginTop: 34 }} />
      {ep.script.episode >= 26 && (ep.series ?? "emb") === "emb" && (
        <div style={{ marginTop: 30, fontSize: size.minText, color: color.muted, opacity: fade(f, c.firstSpeech, 15) }}>as of November 2026 · models and rankings change</div>
      )}
    </AbsoluteFill>
  );
};

const EndScreenFor: React.FC = () => {
  const ep = useEpisode();
  return <EndScreen series={seriesInfo[ep.series]?.title ?? "Embeddings, Explained"} playlist="The full series" code={ep.series} episode={ep.script.episode} />;
};

const SceneSwitch: React.FC<{ scene: Scene; def: EpisodeDefinition }> = ({ scene, def }) => {
  const Custom = def.scenes[scene.id];
  if (Custom) return <Custom />;
  switch (scene.kind) {
    case "title_sting":
      return <PromiseCard />;
    case "notebook":
      return <DefaultNotebook />;
    case "recap":
      return <DefaultRecap def={def} />;
    case "end_screen":
      return <EndScreenFor />;
    default:
      return <AnimaticPlaceholder />;
  }
};

/** Scene transitions: a short fade and settle on entry, a short fade on exit, and a very slow
 *  camera drift (≤ 2 %) on illustration scenes. Code panels stay still so they remain easy to read. */
const SceneFrame: React.FC<{ kind: Scene["kind"]; duration: number; children: React.ReactNode }> = ({ kind, duration, children }) => {
  const f = useCurrentFrame();
  const enter = progress(f, 0, 12);
  const exit = progress(f, duration - 9, 9);
  const drift = kind === "scene" ? 1 + 0.02 * (f / Math.max(1, duration)) : 1;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), scale: (1.012 - 0.012 * enter) * drift }}>{children}</AbsoluteFill>
  );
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

export const makeEpisode = (def: EpisodeDefinition): React.FC<EpisodeProps> => ({ animatic, data }) => {
  const { fps } = useVideoConfig();
  if (!data) throw new Error("episode data not loaded (calculateMetadata)");
  const cards = data.timing.cards ?? [];
  const firstBadge = data.script.scenes.find((x) => x.evidence)?.id;
  const frames = (a: number, b: number) => ({ from: Math.round(a * fps), durationInFrames: Math.max(1, Math.round(b * fps) - Math.round(a * fps)) });
  return (
    <EpisodeProvider value={data}>
      <AbsoluteFill style={{ width: size.width, height: size.height }}>
        <Background />
        {cards.map((c, i) => (
          <Sequence key={`card${i}`} {...frames(c.start, c.end)} name={`card · ${c.type}`}>
            {c.type === "title" && <TitleSting episode={data.script.episode} title={data.script.title} series={data.series} />}
            {c.type === "section" && <SectionTitle title={c.title} subtitle={c.subtitle} index={c.index} of={c.of} />}
            {c.type === "sources" && <SourcesCard sources={data.script.sources} />}
          </Sequence>
        ))}
        {data.script.scenes.map((scene) => {
          const fr = sceneFrames(data, scene.id, fps);
          const cite = def.citations?.[scene.id];
          return (
            <Sequence key={scene.id} from={fr.from} durationInFrames={fr.durationInFrames} name={`${scene.id} · ${scene.kind}`}>
              <SceneProvider value={scene}>
                <SceneFrame kind={scene.kind} duration={fr.durationInFrames}>
                  <SceneSwitch scene={scene} def={def} />
                </SceneFrame>
                {cite && <CitationChip text={Array.isArray(cite) ? cite.join(" · ") : cite} at={Math.round(fr.leadIn * fps)} />}
                {scene.evidence && <EvidenceBadge level={scene.evidence} legend={scene.id === firstBadge} at={6} out={fr.durationInFrames - 8} />}
                {scene.datestamp && <DateStamp belowBadge={Boolean(scene.evidence)} at={6} out={fr.durationInFrames - 8} />}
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
      <AbsoluteFill>
        <Background />
        {/* the scene is laid out for 1920×1080; the thumbnail is 1280×720 */}
        <div style={{ position: "absolute", left: 0, top: 0, width: size.width, height: size.height, scale: 1280 / size.width, transformOrigin: "0 0" }}>
          <SceneProvider value={keyScene}>
            <Freeze frame={len - 1}>{Key ? <Key /> : null}</Freeze>
          </SceneProvider>
        </div>
        <div style={{ position: "absolute", left: 70, bottom: 60, whiteSpace: "nowrap", fontFamily: font.sans, fontSize: 100, fontWeight: 800, color: color.text, textShadow: "0 6px 30px #000" }}>{def.thumbnailWords}</div>
        {data.series === "emb"
          ? <div style={{ position: "absolute", right: 70, top: 60, width: 170, height: 170, borderRadius: 85, background: color.primary, color: color.background, fontFamily: font.sans, fontSize: 84, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{episode}</div>
          : <div style={{ position: "absolute", right: 60, top: 50 }}><SeriesBadge series={data.series} episode={episode} scale={1.6} /></div>}
      </AbsoluteFill>
    </EpisodeProvider>
  );
};
