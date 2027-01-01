import { symbol } from "./command";
import { fullscreenText as labels } from "./tr";

export function mountFullscreen(rail: HTMLElement) {
  const root = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => void | Promise<void>;
  };
  const doc = document as Document & {
    webkitFullscreenElement?: Element | null;
    webkitExitFullscreen?: () => void | Promise<void>;
  };
  const button = document.createElement("button");
  button.type = "button";
  button.id = "fullscreen";
  const active = () => !!(doc.fullscreenElement || doc.webkitFullscreenElement);
  function sync() {
    const full = active();
    button.title = full ? labels.exit : labels.enter;
    button.setAttribute("aria-label", button.title);
    button.innerHTML = symbol(full ? "shrink" : "fullscreen");
  }
  button.onclick = async () => {
    try {
      if (doc.fullscreenElement) await doc.exitFullscreen();
      else if (doc.webkitFullscreenElement) await doc.webkitExitFullscreen?.();
      else if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: "hide" });
      else if (root.webkitRequestFullscreen) await root.webkitRequestFullscreen();
      else alert(labels.unsupported);
    } catch {
      alert(labels.denied);
    }
  };
  doc.addEventListener("fullscreenchange", sync);
  doc.addEventListener("webkitfullscreenchange", sync);
  sync();
  rail.prepend(button);
}
