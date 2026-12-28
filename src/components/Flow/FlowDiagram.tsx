'use client'

import { useEffect, useState } from 'react'

export type FlowKind = 'input' | 'core' | 'ai' | 'store' | 'output'

export interface FlowNode {
  id: string
  label: string
  col: number // 0 to 4
  row: number // 0 to 2
  kind: FlowKind
}

export interface ProjectFlow {
  nodes: FlowNode[]
  edges: [string, string][]
}

const COLORS: Record<FlowKind, string> = {
  input: '#94a3b8',
  core: '#2dd4bf',
  ai: '#38bdf8',
  store: '#34d399',
  output: '#cbd5e1',
}

const NW = 164
const NH = 58
const slot = 1.1

function lines(label: string): string[] {
  if (label.length <= 16) return [label]
  const mid = label.length / 2
  let best = -1
  for (let i = 0; i < label.length; i++) {
    if (label[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i
  }
  if (best < 0) return [label]
  return [label.slice(0, best), label.slice(best + 1)]
}

export default function FlowDiagram({ flow, compact = false }: { flow: ProjectFlow; compact?: boolean }) {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const pos = (n: FlowNode) => ({ x: 100 + n.col * 200, y: 60 + n.row * 110 })
  const byId = Object.fromEntries(flow.nodes.map((n) => [n.id, n]))
  const isBack = (a: FlowNode, b: FlowNode) => b.col < a.col || (b.col === a.col && b.row < a.row)

  // Depth of each node along forward edges decides the order things light up.
  const depth: Record<string, number> = Object.fromEntries(flow.nodes.map((n) => [n.id, 0]))
  for (let i = 0; i < flow.nodes.length; i++) {
    for (const [s, t] of flow.edges) {
      if (!isBack(byId[s], byId[t])) depth[t] = Math.max(depth[t], depth[s] + 1)
    }
  }
  const maxDepth = Math.max(...Object.values(depth))
  const T = (maxDepth + 1) * slot + 1.4
  const hasBack = flow.edges.some(([s, t]) => isBack(byId[s], byId[t]))
  const maxRow = Math.max(...flow.nodes.map((n) => n.row))
  const height = 60 + maxRow * 110 + 60 + (hasBack ? 60 : 0)

  const edgePath = (a: FlowNode, b: FlowNode) => {
    const p = pos(a)
    const q = pos(b)
    if (isBack(a, b)) {
      const y1 = p.y + NH / 2
      const y2 = q.y + NH / 2
      const low = Math.max(y1, y2) + 55
      return `M ${p.x} ${y1} C ${p.x} ${low}, ${q.x} ${low}, ${q.x} ${y2}`
    }
    if (a.col === b.col) return `M ${p.x} ${p.y + NH / 2} L ${q.x} ${q.y - NH / 2}`
    const x1 = p.x + NW / 2
    const x2 = q.x - NW / 2
    const mx = (x1 + x2) / 2
    return `M ${x1} ${p.y} C ${mx} ${p.y}, ${mx} ${q.y}, ${x2} ${q.y}`
  }

  const fmt = (n: number) => Math.min(1, Math.max(0, n)).toFixed(4)

  return (
    <svg
      viewBox={`0 0 1000 ${height}`}
      className="h-full w-full"
      role="img"
      aria-label="Animated flow diagram of how this project works"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id="flow-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* edges */}
      {flow.edges.map(([s, t], i) => {
        const a = byId[s]
        const b = byId[t]
        const d = edgePath(a, b)
        const st = (depth[s] * slot) / T
        const en = (depth[s] * slot + slot * 0.85) / T
        return (
          <g key={`${s}-${t}-${i}`}>
            <path d={d} fill="none" stroke="rgba(148,163,184,0.42)" strokeWidth={2} strokeDasharray="5 6">
              {!reduced && (
                <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.4s" repeatCount="indefinite" />
              )}
            </path>
            {!reduced && (
              <circle r={compact ? 7 : 5} fill={COLORS[a.kind]} filter="url(#flow-glow)" opacity="0">
                <animateMotion
                  dur={`${T}s`}
                  repeatCount="indefinite"
                  path={d}
                  calcMode="linear"
                  keyPoints="0;0;1;1"
                  keyTimes={`0;${fmt(st)};${fmt(en)};1`}
                />
                <animate
                  attributeName="opacity"
                  dur={`${T}s`}
                  repeatCount="indefinite"
                  calcMode="discrete"
                  values="0;1;0"
                  keyTimes={`0;${fmt(st)};${fmt(en)}`}
                />
              </circle>
            )}
          </g>
        )
      })}

      {/* nodes */}
      {flow.nodes.map((n) => {
        const p = pos(n)
        const c = COLORS[n.kind]
        const ls = lines(n.label)
        const on = (depth[n.id] * slot) / T
        const off = (depth[n.id] * slot + slot * 1.6) / T
        return (
          <g key={n.id}>
            <rect
              x={p.x - NW / 2}
              y={p.y - NH / 2}
              width={NW}
              height={NH}
              rx={14}
              fill="hsl(200 40% 9%)"
              stroke={c}
              strokeOpacity={0.55}
              strokeWidth={1.5}
            />
            <rect x={p.x - NW / 2} y={p.y - NH / 2} width={NW} height={NH} rx={14} fill={c} opacity={0.06}>
              {!reduced && (
                <animate
                  attributeName="opacity"
                  dur={`${T}s`}
                  repeatCount="indefinite"
                  values="0.06;0.06;0.32;0.06;0.06"
                  keyTimes={`0;${fmt(on - 0.0001)};${fmt(on + 0.0001)};${fmt(off)};1`}
                />
              )}
            </rect>
            {!compact &&
              ls.map((l, i) => (
                <text
                  key={i}
                  x={p.x}
                  y={p.y + (i - (ls.length - 1) / 2) * 17 + 5}
                  textAnchor="middle"
                  fontSize={13.5}
                  fontWeight={500}
                  fill="#e2f4f2"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  {l}
                </text>
              ))}
            {compact && <rect x={p.x - 36} y={p.y - 4} width={72} height={8} rx={4} fill={c} opacity={0.5} />}
          </g>
        )
      })}
    </svg>
  )
}
