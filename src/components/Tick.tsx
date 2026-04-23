import { type JSX } from 'react'

export default function Tick(): JSX.Element {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="#1D9E75" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,6 5,9 10,3" />
    </svg>
  )
}
