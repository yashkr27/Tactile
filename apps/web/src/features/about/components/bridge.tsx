import type { CSSProperties } from 'react';
import { Illustration } from '../../../components/illustration';

export function Bridge() {
  return (
    <Illustration className="bridge">
      <svg viewBox="0 0 640 430" fill="none" role="img" aria-label="Howrah Bridge in Kolkata">
        <image href="/brand/kolkata.svg?skyline" width="640" height="430" />
        <g stroke="#dbe3ff" strokeWidth="2" strokeLinecap="round">
          <g className="flock">
            <g className="glide">
              <g
                transform="translate(211 78)"
                style={{ '--period': '4s', '--offset': '-1.9s' } as CSSProperties}
              >
                <path className="wing left" d="M-12-4Q-5-7 0 0" />
                <path className="wing right" d="M0 0Q1-7 10-8" />
              </g>
              <g
                transform="translate(239 87)"
                style={{ '--period': '3.6s', '--offset': '-0.7s' } as CSSProperties}
              >
                <path className="wing left" d="M-10-3Q-4-5 0 0" />
                <path className="wing right" d="M0 0Q2-7 8-7" />
              </g>
              <g
                transform="translate(237 59)"
                style={{ '--period': '4.5s', '--offset': '-3.6s' } as CSSProperties}
              >
                <path className="wing left" d="M-12-4Q-5-5 0 0" />
                <path className="wing right" d="M0 0Q2-6 10-7" />
              </g>
            </g>
          </g>
          <g className="lone">
            <g
              transform="translate(555 166)"
              style={{ '--period': '4.8s', '--offset': '-2.4s' } as CSSProperties}
            >
              <path className="wing left" d="M-13-5Q-4-7 0 0" />
              <path className="wing right" d="M0 0Q2-8 11-8" />
            </g>
          </g>
        </g>
        <g className="ferry">
          <g className="hull">
            <path
              d="M212 350q41 9 95-3l-15 14h-65zM230 351l7-10h38l10 10z"
              stroke="#f0f4ff"
              strokeWidth="1.7"
              fill="#263567"
            />
            <path
              d="M233 340h43m-18 0v-15m-14 16v10m13-10v10m13-10v10"
              stroke="#e4ebff"
              strokeWidth="1.6"
            />
          </g>
        </g>
      </svg>
    </Illustration>
  );
}
