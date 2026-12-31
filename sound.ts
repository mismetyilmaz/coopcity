import { tr } from "./tr";
// Original arpeggios in D major, with a quiet bass and a bell overtone.
const chords = [
  [50, 57, 61, 66, 69, 73],
  [45, 57, 64, 68, 71, 76],
  [47, 54, 62, 66, 69, 74],
  [43, 55, 59, 62, 66, 71],
  [42, 54, 57, 62, 66, 69],
  [43, 55, 59, 62, 69, 74],
  [45, 52, 59, 62, 64, 69],
  [50, 57, 61, 64, 66, 69],
];
export function sound(button: HTMLButtonElement) {
  let ctx: AudioContext | undefined,
    master: GainNode,
    next = 0,
    index = 0;
  const beds: GainNode[] = [];
  let nextBird = 0;
  function environment(
    zone: { town: number; water: number; nature: number },
    rain: boolean,
    night: number,
  ) {
    if (!ctx || muted || ctx.state !== "running" || document.hidden) return;
    const time = ctx.currentTime;
    const volume = [
      zone.water * 0.105,
      zone.town * 0.12,
      zone.nature * 0.072,
      rain ? 0.048 : 0,
    ];
    beds.forEach((gain, i) => gain.gain.setTargetAtTime(volume[i], time, 0.55));
    if (time >= nextBird && zone.nature > 0.35 && !rain && night < 0.34) {
      note(96, time, 0.14, 0.012);
      note(101, time + 0.18, 0.19, 0.009);
      nextBird = time + 5 + Math.random() * 6;
    }
  }
  let muted = localStorage.getItem("quiet") === "1";
  function display() {
    button.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="20" height="20" stroke-width="1.7"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="' +
      (muted ? "M16 9l6 6m0-6l-6 6" : "M16 8q4 4 0 8m3-11q7 7 0 14") +
      '"/></svg>';
    button.title = muted ? tr.unmute : tr.mute;
    button.setAttribute("aria-label", button.title);
  }
  function note(n: number, when: number, duration: number, volume: number) {
    if (!ctx || muted) return;
    for (const harmonic of [1, 2]) {
      const tone = ctx.createOscillator(),
        amp = ctx.createGain();
      tone.frequency.value = 440 * 2 ** ((n - 69) / 12) * harmonic;
      amp.gain.setValueAtTime(0, when);
      amp.gain.linearRampToValueAtTime(
        volume / (harmonic === 1 ? 1 : 7),
        when + 0.024,
      );
      amp.gain.exponentialRampToValueAtTime(
        0.00001,
        when + duration / harmonic,
      );
      tone.connect(amp).connect(master);
      tone.start(when);
      tone.stop(when + duration / harmonic + 0.02);
    }
  }
  function schedule() {
    if (!ctx || ctx.state !== "running" || muted || document.hidden) return;
    next = Math.max(ctx.currentTime, next);
    while (next < ctx.currentTime + 0.45) {
      const bar = Math.floor(index / 8) % 8,
        beat = index % 8,
        chord = chords[bar];
      const pattern =
        bar % 2 ? [1, 3, 2, 4, -1, 3, 5, -1] : [1, 2, 3, -1, 5, 4, 2, -1];
      if (!beat) note(chord[0], next, 3.6, 0.045);
      if (pattern[beat] > 0)
        note(chord[pattern[beat]], next, 2.45, beat % 4 === 0 ? 0.052 : 0.032);
      next += 0.42;
      index++;
    }
  }
  function start() {
    if (muted || !window.AudioContext) return;
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.connect(ctx.destination);
      const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      for (const freq of [950, 130, 410, 3400]) {
        const src = ctx.createBufferSource(),
          filter = ctx.createBiquadFilter(),
          gain = ctx.createGain();
        src.buffer = noise;
        src.loop = true;
        filter.type = "bandpass";
        filter.frequency.value = freq;
        filter.Q.value = 0.64;
        gain.gain.value = 0;
        beds.push(gain);
        src.connect(filter).connect(gain).connect(master);
        src.start(0, Math.random() * 2);
      }
    }
    if (ctx.state === "suspended") void ctx.resume();
    schedule();
  }
  window.addEventListener("pointerdown", start);
  window.addEventListener("keydown", start);
  setInterval(schedule, 180);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) void ctx?.suspend();
    else if (ctx && !muted) void ctx.resume();
  });
  function play(action: string) {
    if (!ctx || muted || action === "day") return;
    const notes =
      action === "tap"
        ? [76]
        : action === "remove" || action === "undo"
          ? [66, 59]
          : action === "error"
            ? [50]
            : action === "road"
              ? [62, 69]
              : action === "expand"
                ? [62, 66, 69, 74]
                : [69, 73, 78];
    const now = ctx.currentTime;
    notes.forEach((n, i) =>
      note(
        n,
        now + i * 0.078,
        action === "tap" ? 0.16 : 0.51,
        action === "tap" ? 0.028 : 0.072,
      ),
    );
  }
  document.addEventListener("click", (e) => {
    if ((e.target as Element).closest("button")) play("tap");
  });
  button.onclick = () => {
    muted = !muted;
    localStorage.setItem("quiet", muted ? "1" : "0");
    display();
    start();
    if (ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.015);
  };
  display();
  return Object.assign(play, { environment });
}
