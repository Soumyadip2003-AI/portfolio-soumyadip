"use client";

/* Interface sounds, synthesised with Web Audio: no files to download. On by
   default; the visitor can turn them off from the top bar and the choice is
   kept in this browser only. AudioContext is only created and unlocked inside
   a real user gesture (pointerdown / keydown / click) so browsers never block
   or swallow the first click, and hover ticks wait until audio is running. */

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

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  return ctx;
}

/* One short note: a quick attack and an exponential fade, so it ticks rather than beeps. */
function note(
  audio: AudioContext,
  at: number,
  from: number,
  to: number,
  length: number,
  volume: number,
  type: OscillatorType = "triangle",
) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

function trigger(audio: AudioContext, kind: Kind) {
  const t = audio.currentTime;
  if (kind === "click") {
    note(audio, t, 920, 440, 0.055, 0.18, "triangle");
  } else if (kind === "hover") {
    note(audio, t, 1900, 1450, 0.028, 0.06, "sine");
  } else {
    note(audio, t, 587.33, 575, 0.075, 0.15, "sine");
    note(audio, t + 0.07, 880, 865, 0.11, 0.15, "sine");
  }
}

function unlockAudio() {
  if (!enabled) return;
  try {
    const audio = getAudioContext();
    if (audio && audio.state === "suspended") {
      void audio.resume().catch(() => {});
    }
  } catch {
    // Stay silent if Web Audio is unavailable.
  }
}

export function play(kind: Kind) {
  if (!enabled || typeof window === "undefined") return;
  if (kind === "hover") {
    // Never create or queue on a suspended AudioContext before a user gesture.
    if (!ctx || ctx.state !== "running") return;
    const now = performance.now();
    if (now - lastHover < 70) return; // sweeping across a row of links is one tick, not a buzz
    lastHover = now;
  }
  try {
    const audio = getAudioContext();
    if (!audio) return;
    if (audio.state === "suspended") {
      void audio.resume().then(() => {
        if (enabled && audio.state === "running") trigger(audio, kind);
      }).catch(() => {});
      return;
    }
    trigger(audio, kind);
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
    const onGesture = () => unlockAudio();
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!target || target.hasAttribute("data-sound-switch")) return;
      play("click");
    };
    const onOver = (e: PointerEvent) => {
      if (!fineHover.matches || e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE);
      const from = (e.relatedTarget as Element | null)?.closest?.(INTERACTIVE);
      if (el && el !== from) play("hover");
    };
    document.addEventListener("pointerdown", onGesture, true);
    document.addEventListener("keydown", onGesture, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver, true);
    return () => {
      document.removeEventListener("pointerdown", onGesture, true);
      document.removeEventListener("keydown", onGesture, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver, true);
    };
  }, []);
}
