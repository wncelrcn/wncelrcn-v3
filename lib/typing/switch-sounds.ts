import { placeOf } from "@/lib/typing/keyboard";

export const switches = [
  { id: "alpaca", name: "Alpaca" },
  { id: "tealios", name: "Tealios" },
  { id: "cream", name: "Cream" },
] as const;

export type SwitchId = (typeof switches)[number]["id"];
export type Stroke = "press" | "release";

const clipSeconds = 0.3;
const pressClips: Record<string, number> = { Space: 4, Enter: 5, Backspace: 6 };
const releaseClips: Record<string, number> = { Space: 8, Enter: 9, Backspace: 10 };
const letterRelease = 7;
const lastLetterRow = 3;

export function clipOf(code: string, stroke: Stroke) {
  if (stroke === "release") return releaseClips[code] ?? letterRelease;
  return pressClips[code] ?? Math.min(placeOf(code).row, lastLetterRow);
}

const vary = (spread: number) => 1 + (Math.random() * 2 - 1) * spread;

export function createSwitchSounds() {
  const decoder = new OfflineAudioContext(1, 1, 44100);
  let speakers: AudioContext | null = null;
  const recordings = new Map<SwitchId, Promise<AudioBuffer>>();
  let chosen: SwitchId | null = null;
  let recording: AudioBuffer | null = null;

  const fetchRecording = async (id: SwitchId) => {
    const response = await fetch(`/sounds/${id}.flac`);
    if (!response.ok) throw new Error(`No recording for ${id}`);
    return decoder.decodeAudioData(await response.arrayBuffer());
  };

  return {
    async choose(id: SwitchId) {
      chosen = id;
      const pending = recordings.get(id) ?? fetchRecording(id);
      recordings.set(id, pending);
      try {
        const loaded = await pending;
        if (chosen === id) recording = loaded;
      } catch {
        recordings.delete(id);
      }
    },
    play(code: string, stroke: Stroke) {
      if (!recording) return;
      const context = (speakers ??= new AudioContext({ latencyHint: "interactive" }));
      if (context.state === "suspended") void context.resume();
      const source = new AudioBufferSourceNode(context, { buffer: recording, playbackRate: vary(0.04) });
      const volume = new GainNode(context, { gain: 0.9 * vary(0.1) });
      const panner = new StereoPannerNode(context, { pan: placeOf(code).side * 0.6 });
      source.connect(volume).connect(panner).connect(context.destination);
      source.start(0, clipOf(code, stroke) * clipSeconds, clipSeconds);
    },
    close() {
      void speakers?.close();
    },
  };
}

export type SwitchSounds = ReturnType<typeof createSwitchSounds>;
