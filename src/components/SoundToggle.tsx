import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";

const STORAGE_KEY = "portfolio.sound";

function listenForChanges(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(STORAGE_KEY, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(STORAGE_KEY, update);
  };
}

function soundPreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

export default function SoundToggle() {
  const saved = useSyncExternalStore(listenForChanges, soundPreference, () => false);
  const [session, setSession] = useState<boolean>();
  const enabled = session ?? saved;
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      void audio.current?.close();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (!enabled || !window.AudioContext) return;
    function blip(event: MouseEvent) {
      const link = (event.target as Element).closest("a, button");
      if (!link || link.contains(event.relatedTarget as Node | null)) return;
      const ctx = audio.current ??= new AudioContext();
      if (ctx.state === "suspended") void ctx.resume();
      const t = ctx.currentTime;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.frequency.setValueAtTime(960, t);
      oscillator.frequency.exponentialRampToValueAtTime(610, t + 0.05);
      gain.gain.setValueAtTime(0.035, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(t);
      oscillator.stop(t + 0.065);
    }
    document.addEventListener("mouseover", blip);
    return () => document.removeEventListener("mouseover", blip);
  }, [enabled]);

  return (
    <button
      type="button"
      aria-label="Hover sounds"
      aria-pressed={enabled}
      onClick={() => {
        try {
          localStorage.setItem(STORAGE_KEY, enabled ? "off" : "on");
          window.dispatchEvent(new Event(STORAGE_KEY));
        } catch {
          setSession(!enabled);
        }
      }}
    >
      {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
      Sound {enabled ? "on" : "off"}
    </button>
  );
}
