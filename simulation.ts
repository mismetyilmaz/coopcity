import { config } from "./config.ts";
const duration = config.daySeconds * 1000;
export function simulationClock() {
  const panel = document.createElement("div");
  panel.id = "simulation";
  panel.hidden = true;
  panel.innerHTML =
    "<time></time>" +
    [0, 1, 2, 4]
      .map(
        (value) =>
          '<button type="button" data-rate="' +
          value +
          '" aria-label="' +
          (value ? value + " kat hız" : "Duraklat") +
          '">' +
          '<svg viewBox="0 0 30 18" aria-hidden="true" width="27" height="16">' +
          (value === 0
            ? '<path fill="currentColor" d="M9 2h4v14H9zm8 0h4v14h-4z"/>'
            : Array.from(
                { length: value === 4 ? 3 : value },
                (_, i) =>
                  '<path transform="translate(' +
                  (i * 8 + (value === 4 ? 2 : value === 2 ? 6 : 10)) +
                  ' 0)" d="M0 2L9 9 0 16Z" fill="currentColor"/>',
              ).join("")) +
          "</svg>" +
          "</button>",
      )
      .join("") +
    '<progress max="1"></progress>';
  document.body.append(panel);
  const time = panel.querySelector("time")!,
    bar = panel.querySelector("progress")!;
  let speed = 1,
    resume = 1,
    start = performance.now(),
    saved = 0,
    tick = start;
  const elapsed = (now: number) => saved + Math.max(0, now - start) * speed;
  function update(now: number) {
    const phase = Math.min(1, elapsed(now) / duration);
    const minute = Math.floor((phase * 1440 + 360) % 1440);
    const clock =
      String(Math.floor(minute / 60)).padStart(2, "0") +
      ":" +
      String(minute % 60).padStart(2, "0");
    if (time.textContent !== clock) time.textContent = clock;
    bar.value = phase;
  }
  function setSpeed(value: number) {
    const now = performance.now();
    tick += Math.max(0, now - start) * speed;
    saved = elapsed(now);
    start = now;
    speed = value;
    if (value) resume = value;
    panel.classList.toggle("paused", !speed);
    for (const button of panel.querySelectorAll("button"))
      button.setAttribute(
        "aria-pressed",
        String(Number(button.dataset.rate) === speed),
      );
    update(now);
  }
  for (const button of panel.querySelectorAll("button"))
    button.onclick = () => setSpeed(Number(button.dataset.rate));
  function reset(value: number, local: boolean) {
    panel.hidden = !local;
    saved = Math.min(duration, Math.max(0, value));
    start = performance.now();
    tick = start;
    speed = 0;
    setSpeed(1);
  }
  return {
    motion: (now: number) => tick + Math.max(0, now - start) * speed,
    elapsed,
    reset,
    update,
    get speed() {
      return speed;
    },
    toggle() {
      setSpeed(speed ? 0 : resume);
    },
    next(now: number) {
      tick += Math.max(0, now - start) * speed;
      saved = 0;
      start = now;
      update(now);
    },
  };
}
