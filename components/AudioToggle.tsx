"use client";

import { useEffect, useRef, useState } from "react";

// Ambient "space" pad, synthesised live with the Web Audio API — no audio file
// to download, no autoplay violation (it only starts on a user click). A pair
// of slowly detuned oscillators through a lowpass filter gives a warm drone.

export default function AudioToggle() {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);

  useEffect(() => {
    setReady(true);
    return () => {
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  function ensureGraph() {
    if (ctxRef.current) return;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;
    filter.Q.value = 0.7;
    filter.connect(master);

    // Three detuned voices forming a soft minor chord.
    const freqs = [110, 164.81, 220];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? "triangle" : "sine";
      osc.frequency.value = f;
      osc.detune.value = (i - 1) * 6;

      // Slow tremolo so the pad breathes.
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.06 + i * 0.02;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.04;
      lfo.connect(lfoGain);

      const voice = ctx.createGain();
      voice.gain.value = 0.16;
      lfoGain.connect(voice.gain);

      osc.connect(voice);
      voice.connect(filter);
      osc.start();
      lfo.start();
    });

    ctxRef.current = ctx;
    masterRef.current = master;
  }

  async function toggle() {
    ensureGraph();
    const ctx = ctxRef.current!;
    const master = masterRef.current!;
    if (ctx.state === "suspended") await ctx.resume();

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    if (on) {
      master.gain.setTargetAtTime(0.0001, now, 0.4);
      setOn(false);
    } else {
      master.gain.setTargetAtTime(0.18, now, 1.2);
      setOn(true);
    }
  }

  if (!ready) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Mute ambient sound" : "Play ambient sound"}
      className="glass group fixed right-5 top-5 z-50 flex h-11 items-center gap-2 rounded-full px-4 text-xs font-medium tracking-wide text-ice transition hover:border-aurora/40"
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        {on ? (
          <span className="flex items-end gap-[2px]">
            <span className="h-2 w-[2px] animate-pulse bg-aurora [animation-delay:0ms]" />
            <span className="h-3.5 w-[2px] animate-pulse bg-aurora [animation-delay:150ms]" />
            <span className="h-2.5 w-[2px] animate-pulse bg-aurora [animation-delay:300ms]" />
          </span>
        ) : (
          <span className="block h-2 w-2 rounded-full border border-ice/60" />
        )}
      </span>
      {on ? "Ambient on" : "Ambient off"}
    </button>
  );
}
