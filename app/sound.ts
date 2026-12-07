"use client";

/* Interface sounds, synthesised with Web Audio: no files to download. On by
   default; the visitor can turn them off from the top bar and the choice is
   kept in this browser only. Browsers allow audio only after the first click or
   tap, so nothing plays before that. */

import { useEffect, useState } from "react";

const KEY = "sound";
type Kind = "click" | "hover" | "on";

let ctx: AudioContext | null = null;
let enabled = false;
let lastHover = 0;
const listeners = new Set<(on: boolean) => void>();

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

/* One short note: a quick attack and an exponential fade, so it ticks rather than beeps. */
function note(audio: AudioContext, at: number, from: number, to: number, length: number, volume: number) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

export function play(kind: Kind) {
  if (!enabled || typeof window === "undefined") return;
  if (kind === "hover") {
    const now = performance.now();
    if (now - lastHover < 70) return; // sweeping across a row of links is one tick, not a buzz
    lastHover = now;
  }
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    if (kind === "click") note(ctx, t, 1100, 520, 0.05, 0.05);
    else if (kind === "hover") note(ctx, t, 2400, 2000, 0.018, 0.012);
    else {
      note(ctx, t, 660, 640, 0.07, 0.04);
      note(ctx, t + 0.07, 990, 960, 0.09, 0.04);
    }
  } catch {
    // No audio on this browser: stay silent.
  }
}

export function setSound(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private mode: the choice lasts for this page only.
  }
  listeners.forEach((l) => l(on));
  if (on) play("on");
}

/* The toggle's state, shared by every switch on the page. */
export function useSound() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    enabled = read();
    setOn(enabled);
    listeners.add(setOn);
    return () => void listeners.delete(setOn);
  }, []);
  return [on, setSound] as const;
}

const INTERACTIVE = "a[href], button, summary, [role='switch'], [role='button']";

/* One listener for the whole page instead of a handler on every control:
   a click ticks, and pointing at a control with a mouse ticks quieter. */
export function useInterfaceSounds() {
  useEffect(() => {
    const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.(INTERACTIVE)) play("click");
    };
    const onOver = (e: PointerEvent) => {
      if (!fineHover.matches || e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE);
      const from = (e.relatedTarget as Element | null)?.closest?.(INTERACTIVE);
      if (el && el !== from) play("hover");
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver, true);
    };
  }, []);
}
