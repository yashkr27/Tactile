'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

type Playback = 'still' | 'playing' | 'paused';

export function Illustration({ className, children }: { className: string; children: ReactNode }) {
  const [playback, setPlayback] = useState<Playback>('still');
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlayback(preference.matches ? 'still' : 'playing');
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  const running = playback === 'playing';
  const label = running ? 'Pause animation' : 'Play animation';
  return (
    <div className={'motion-art ' + className} data-playback={playback}>
      {children}
      <button
        type="button"
        className="motion-toggle"
        aria-label={label}
        title={label}
        onClick={() => setPlayback(running ? 'paused' : 'playing')}
      >
        {running ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
    </div>
  );
}

export function ServerIllustration() {
  return (
    <Illustration className="systems">
      <svg viewBox="0 0 440 220" aria-hidden="true" fill="none">
        <image href="/brand/systems.svg" width="440" height="220" />
        {/* Trace the existing wires up to the visible edge of each receiver. */}
        <g className="signal outgoing">
          <path className="current" pathLength="100" d="M307 92L361 66" />
          <circle className="light" cx="361" cy="66" r="5" />
          <circle className="halo" cx="361" cy="66" r="9" />
        </g>
        <g className="signal incoming">
          <path className="current" pathLength="100" d="M91 85V94L138 117" />
          <path className="light" d="M153 113l26 12" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <g className="signal peripheral">
          <path className="current" pathLength="100" d="M302 123L338 140" />
          <path className="light" d="M338 136l24-12 24 12-24 12z" />
        </g>
      </svg>
    </Illustration>
  );
}
