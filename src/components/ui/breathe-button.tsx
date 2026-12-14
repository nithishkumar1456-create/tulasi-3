import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Wind, X, Play, Pause, RotateCcw } from "lucide-react";
import { VoiceOrb, type OrbState } from "./xevrion-voice-orb";

const PHASES: {
  label: string;
  seconds: number;
  scale: number;
  orbState: OrbState;
  hint: string;
}[] = [
  { label: "Inhale slowly", seconds: 4, scale: 1.12, orbState: "thinking", hint: "Breathe in gently through your nose" },
  { label: "Hold gently", seconds: 4, scale: 1.12, orbState: "speaking", hint: "Keep your shoulders relaxed" },
  { label: "Exhale softly", seconds: 4, scale: 0.9, orbState: "listening", hint: "Let the breath out slowly through your mouth" },
  { label: "Rest & pause", seconds: 4, scale: 0.9, orbState: "idle", hint: "Notice the calm before the next breath" },
];

export function BreatheButton() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(true);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [tick, setTick] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open || !running) return;
    const id = window.setInterval(() => {
      setTick((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((p) => {
          const next = (p + 1) % PHASES.length;
          if (next === 0) setCycles((c) => c + 1);
          return next;
        });
        return 4;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [open, running]);

  const handleOpen = () => {
    setPhaseIdx(0);
    setTick(4);
    setCycles(0);
    setRunning(true);
    setOpen(true);
  };

  const handleReset = () => {
    setPhaseIdx(0);
    setTick(4);
    setCycles(0);
    setRunning(true);
  };

  const phase = PHASES[phaseIdx];

  const modal = open ? (
    <div
      className="breathe-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="breathe-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="breathe-modal">
        <div className="breathe-modal__top">
          <div>
            <p className="breathe-modal__eyebrow">1-MINUTE CALM PAUSE</p>
            <h2 id="breathe-modal-title" className="breathe-modal__title">
              Take a steady breath
            </h2>
          </div>
          <button
            type="button"
            className="breathe-modal__close"
            onClick={() => setOpen(false)}
            aria-label="Close breathing guide"
          >
            <X size={20} />
          </button>
        </div>

        <div className="breathe-modal__stage">
          <div
            className="breathe-modal__orb-wrap"
            style={{
              transform: `scale(${running ? phase.scale : 1})`,
              transition: "transform 4s ease-in-out",
            }}
          >
            <VoiceOrb
              state={running ? phase.orbState : "idle"}
              size={152}
              paused={!running}
            />
            <div className="breathe-modal__orb-overlay" aria-live="polite">
              <span className="breathe-modal__count">{tick}</span>
              <span className="breathe-modal__phase">{phase.label}</span>
            </div>
          </div>
        </div>

        <p className="breathe-modal__hint">
          {phase.hint}
          {cycles > 0 ? ` · ${cycles} ${cycles === 1 ? "cycle" : "cycles"} completed` : ""}
        </p>

        <div className="breathe-modal__actions">
          <button
            type="button"
            className="btn btn--secondary breathe-modal__btn"
            onClick={() => setRunning((r) => !r)}
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
            <span>{running ? "Pause" : "Resume"}</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary breathe-modal__btn"
            onClick={handleReset}
          >
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>
          <a
            href="#book"
            className="btn btn--primary breathe-modal__btn"
            onClick={() => setOpen(false)}
          >
            Book OPD Visit
          </a>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        className="topbar__breathe"
        onClick={handleOpen}
        aria-label="Open guided breathing pause"
      >
        <span className="topbar__breathe-dot" aria-hidden="true" />
        <Wind size={15} strokeWidth={2} aria-hidden="true" />
        <span>Breathe</span>
      </button>

      {modal && typeof document !== "undefined" ? createPortal(modal, document.body) : null}
    </>
  );
}

export default BreatheButton;
