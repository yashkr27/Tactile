'use client';

import { motionTokens } from '@tactile/tokens';
import { MotionConfig, motion, type Transition } from 'motion/react';
import type { ReactNode } from 'react';

export const tactileTransitions = {
  color: {
    duration: motionTokens.colorDurationSec,
    ease: motionTokens.easeOut,
  },
  drawer: {
    duration: motionTokens.drawerDurationSec,
    ease: motionTokens.easeOut,
  },
} as const satisfies Record<string, Transition>;

export interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Global Motion provider honouring prefers-reduced-motion across all surfaces (docs/design.md).
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user" transition={tactileTransitions.drawer}>
      {children}
    </MotionConfig>
  );
}

export { motion };
