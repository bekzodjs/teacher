import type { ReactNode } from 'react'
import { Icon } from './Icon'

/** Metodning rasmi. Ranglari kartaning rangidan olinadi: styles/methods.css dagi .method-… */
const scenes: Partial<Record<string, ReactNode>> = {
  brainstorm: (
    <>
      <g className="s-line">
        <path d="M160 24v14M96 48l11 10M224 48l-11 10M74 104h15M231 104h15" />
      </g>
      <path className="s-main" d="M160 52a48 48 0 0 0-27 88c5 4 7 9 7 16h40c0-7 2-12 7-16a48 48 0 0 0-27-88z" />
      <path className="s-line" d="M143 166h34M148 178h24M146 104l14 12 14-12M160 116v38" />
      <g className="s-card">
        <rect x="16" y="66" width="46" height="34" rx="8" transform="rotate(-8 39 83)" />
        <rect x="258" y="60" width="46" height="34" rx="8" transform="rotate(8 281 77)" />
        <rect x="22" y="126" width="46" height="34" rx="8" transform="rotate(5 45 143)" />
        <rect x="252" y="124" width="46" height="34" rx="8" transform="rotate(-6 275 141)" />
      </g>
    </>
  ),
  cluster: (
    <>
      <path className="s-line" d="M160 100 70 52M160 100l96-54M160 100 58 148M160 100l100 52M160 100v72M256 46l36-18M70 52 34 30" />
      <circle className="s-main" cx="160" cy="100" r="34" />
      <g className="s-card">
        <circle cx="70" cy="52" r="21" />
        <circle cx="256" cy="46" r="21" />
        <circle cx="58" cy="148" r="21" />
        <circle cx="260" cy="152" r="21" />
        <circle cx="160" cy="176" r="16" />
      </g>
      <g className="s-dot">
        <circle cx="292" cy="28" r="9" />
        <circle cx="34" cy="30" r="9" />
      </g>
    </>
  ),
  kwl: (
    <>
      <g className="s-card">
        <rect x="24" y="30" width="82" height="142" rx="14" />
        <rect x="119" y="30" width="82" height="142" rx="14" />
      </g>
      <rect className="s-main" x="214" y="30" width="82" height="142" rx="14" />
      <g className="s-line">
        <path d="M40 92h50M40 112h38M40 132h46M135 92h50M135 112h42M230 92h50M230 112h34M230 132h46M230 152h28" />
        <path d="m54 58 8 8 14-16M154 54c1-11 17-9 15 1-1 6-8 6-8 13m0 6v1M242 62l9 9 18-20" />
      </g>
    </>
  ),
  project: (
    <>
      <path className="s-line" d="M22 172h276" />
      <g className="s-card">
        <path d="M36 134h58v38H36zM100 104h58v68h-58zM164 74h58v98h-58z" />
      </g>
      <path className="s-main" d="M228 44h58v128h-58z" />
      <path className="s-line" d="M257 44V12M50 116c40-8 78-36 118-68m-2 18 4-20-20 2" />
      <path className="s-dot" d="M257 12h30l-8 9 8 9h-30z" />
    </>
  ),
}

export function MethodScene({ name, icon }: { name: string; icon: string }) {
  const scene = scenes[name]
  if (!scene) return <Icon name={icon} />
  return (
    <svg viewBox="0 0 320 200" className="method-scene" aria-hidden="true">
      {scene}
    </svg>
  )
}
