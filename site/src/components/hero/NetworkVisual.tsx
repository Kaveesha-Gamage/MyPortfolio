"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Illustration of an SDN under a flow-table flooding attempt (the subject of the final-year research):
 * normal flows travel between hosts, one host floods switch s3 with new flows,
 * the switch escalates to the controller and the flow is flagged.
 * Decorative illustration only: it shows no measured results.
 */

const CYCLE = 7; // seconds per loop

const nodes = {
  c: { x: 240, y: 52, label: "controller" },
  s1: { x: 108, y: 172, label: "s1" },
  s2: { x: 240, y: 172, label: "s2" },
  s3: { x: 372, y: 172, label: "s3" },
  h1: { x: 52, y: 292, label: "h1" },
  h2: { x: 150, y: 302, label: "h2" },
  h3: { x: 212, y: 302, label: "h3" },
  h4: { x: 270, y: 302, label: "h4" },
  h5: { x: 330, y: 302, label: "h5" },
  h6: { x: 428, y: 292, label: "h6" },
} as const;

type Key = keyof typeof nodes;
const P = (k: Key) => `${nodes[k].x} ${nodes[k].y}`;
const path = (...keys: Key[]) => `M${keys.map(P).join(" L")}`;

const dataLinks: [Key, Key][] = [
  ["s1", "s2"], ["s2", "s3"],
  ["s1", "h1"], ["s1", "h2"], ["s2", "h3"], ["s2", "h4"], ["s3", "h5"], ["s3", "h6"],
];
const controlLinks: [Key, Key][] = [["c", "s1"], ["c", "s2"], ["c", "s3"]];

const normalFlows = [
  { d: path("h1", "s1", "s2", "h4"), dur: 3.2, begin: 0 },
  { d: path("h3", "s2", "s1", "h2"), dur: 2.6, begin: 1.1 },
  { d: path("h5", "s3", "s2", "h3"), dur: 3, begin: 2.2 },
  { d: path("h2", "s1", "s2", "s3", "h5"), dur: 3.8, begin: 0.6 },
];

const floodPath = path("h6", "s3");
const escalatePath = path("s3", "c");
const floodPackets = Array.from({ length: 9 }, (_, i) => i * 0.16);

const logLines = [
  { t: "packet_in", m: "h1 → h4 via s1", tone: "ok" },
  { t: "flow_mod", m: "rule installed on s1, s2", tone: "ok" },
  { t: "packet_in", m: "h3 → h2 via s2", tone: "ok" },
  { t: "rate", m: "burst of new flows from h6 at s3", tone: "warn" },
  { t: "analyse", m: "traffic pattern differs from baseline", tone: "warn" },
  { t: "flagged", m: "suspected flow table flooding on s3", tone: "alert" },
] as const;

const subscribeNoop = () => () => {};

export function NetworkVisual() {
  const reduce = useReducedMotion();
  // The server can't know the visitor's motion setting, so render the static frame first
  // and add the animated packets after hydration. This keeps server and client markup identical.
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const animate = hydrated && !reduce;
  const [step, setStep] = useState<number>(logLines.length);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setStep((s) => (s >= logLines.length ? 1 : s + 1)), (CYCLE * 1000) / logLines.length);
    return () => window.clearInterval(id);
  }, [reduce]);

  const visible = logLines.slice(Math.max(0, step - 4), step);

  return (
    <figure className="relative mx-auto w-full max-w-[520px]" aria-labelledby="network-caption">
      <svg viewBox="0 0 480 350" className="w-full overflow-visible" role="img" aria-labelledby="network-title network-desc">
        <title id="network-title">Software-defined network illustration</title>
        <desc id="network-desc">
          A controller manages three switches connected to six hosts. Normal traffic flows between hosts while one host floods
          switch s3 with new flows, which is detected and flagged.
        </desc>
        <defs>
          <radialGradient id="nodeGlow">
            <stop offset="0%" stopColor="#9d604b" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9d604b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ctrl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9d604b" />
            <stop offset="100%" stopColor="#543d35" />
          </linearGradient>
        </defs>

        {/* control channel */}
        {controlLinks.map(([a, b]) => (
          <line key={`${a}${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="#543d35" strokeOpacity={0.45} strokeDasharray="3 6" />
        ))}
        {/* data plane */}
        {dataLinks.map(([a, b]) => (
          <line key={`${a}${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="#543d35" strokeOpacity={0.5} strokeWidth={1.25} />
        ))}

        {animate && (
          <g>
            {normalFlows.map((f, i) => (
              <circle key={i} r={3} fill="#543d35">
                <animateMotion dur={`${f.dur}s`} begin={`${f.begin}s`} repeatCount="indefinite" path={f.d} />
              </circle>
            ))}

            {floodPackets.map((b, i) => (
              <circle key={i} r={2.8} fill="#9d604b" opacity={0}>
                <animateMotion
                  dur={`${CYCLE}s`}
                  begin={`${b}s`}
                  repeatCount="indefinite"
                  path={floodPath}
                  keyPoints="0;0;1;1"
                  keyTimes="0;0.38;0.52;1"
                  calcMode="linear"
                />
                <animate attributeName="opacity" dur={`${CYCLE}s`} begin={`${b}s`} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.37;0.38;0.5;0.52;1" />
              </circle>
            ))}

            <circle r={3.4} fill="#9d604b" opacity={0}>
              <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path={escalatePath} keyPoints="0;0;1;1" keyTimes="0;0.6;0.72;1" calcMode="linear" />
              <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.59;0.6;0.71;0.72;1" />
            </circle>

            {/* s3 alert ring */}
            <circle cx={nodes.s3.x} cy={nodes.s3.y} r={18} fill="none" stroke="#9d604b" strokeWidth={1.5} opacity={0}>
              <animate attributeName="r" dur={`${CYCLE}s`} repeatCount="indefinite" values="18;18;34;34" keyTimes="0;0.74;0.95;1" />
              <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;0;0.9;0;0" keyTimes="0;0.74;0.76;0.95;1" />
            </circle>
          </g>
        )}

        {/* nodes */}
        {(Object.keys(nodes) as Key[]).map((k) => {
          const n = nodes[k];
          const isCtrl = k === "c";
          const isSwitch = k.startsWith("s");
          return (
            <g key={k}>
              {isCtrl && <circle cx={n.x} cy={n.y} r={44} fill="url(#nodeGlow)" />}
              {isCtrl ? (
                <rect x={n.x - 22} y={n.y - 16} width={44} height={32} rx={9} fill="#eae5dc" stroke="url(#ctrl)" strokeWidth={1.5} />
              ) : isSwitch ? (
                <rect x={n.x - 16} y={n.y - 11} width={32} height={22} rx={6} fill="#eae5dc" stroke={k === "s3" ? "#9d604b" : "#543d35"} strokeWidth={1.25} />
              ) : (
                <circle cx={n.x} cy={n.y} r={7} fill="#eae5dc" stroke={k === "h6" ? "#9d604b" : "#543d35"} strokeWidth={1.25} />
              )}
              <text
                x={n.x}
                y={isCtrl ? n.y - 26 : isSwitch ? n.y + 4 : n.y + 22}
                textAnchor="middle"
                className="fill-earth font-mono"
                fontSize={isSwitch ? 10 : 10.5}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-4 ml-auto border border-line-strong bg-paper p-4 font-mono text-[0.75rem] leading-6 shadow-[0_18px_40px_-28px_rgba(39,36,33,0.6)] sm:w-[21rem]" aria-hidden>
        <div className="mb-1 flex items-center gap-2 text-earth">
          <span className="size-1.5 rotate-45 bg-terra" />
          flow monitor
        </div>
        <ul className="min-h-24">
          {visible.map((l, i) => (
            <li key={`${step}-${i}`} className="truncate">
              <span className={l.tone === "alert" ? "font-semibold text-terra" : l.tone === "warn" ? "font-semibold text-earth" : "text-charcoal"}>{l.t}</span>{" "}
              <span className="text-earth">{l.m}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption id="network-caption" className="sr-only">
        Illustration inspired by my final-year research on detecting flow table flooding in software-defined networks.
      </figcaption>
    </figure>
  );
}
