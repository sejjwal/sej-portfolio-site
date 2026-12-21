"use client";
import { useId } from "react";
import { KALI_DRAGON_DATA } from "../data/kaliDragonPaths";

const { viewBox, dragonD, tx, ty, defsPaths, basePaths, groups, maskStrokes } = KALI_DRAGON_DATA;
const TRANSFORM = `translate(${tx} ${ty})`;

const GROUP_TIMING = {
  body: { delay: 0.0, dur: 0.56 },
  tails: { delay: 0.24, dur: 0.50 },
  wings: { delay: 0.34, dur: 0.62 },
  head: { delay: 0.58, dur: 0.52 },
};

const GROUP_ORDER = ["body", "wings", "tails", "head"];

export default function KaliDragonArt({ animated = false, className = "", ariaLabel }) {
  const rawId = useId();
  const uid = `kd${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  const clipId = `${uid}-clip`;
  const bodyGradId = `${uid}-body`;
  const edgeGradId = `${uid}-edge`;
  const glowId = `${uid}-glow`;
  const auraId = `${uid}-aura`;
  const maskId = `${uid}-mask`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className ? `kali-dragon-svg ${className}` : "kali-dragon-svg"}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel || undefined}
      aria-hidden={ariaLabel ? undefined : "true"}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={dragonD} transform={TRANSFORM} clipRule="evenodd" />
        </clipPath>
        <linearGradient id={bodyGradId} x1="0%" y1="10%" x2="100%" y2="90%">
          <stop offset="0%" stopColor="#0078ff" stopOpacity="0.20" />
          <stop offset="50%" stopColor="#00beff" stopOpacity="0.16" />
          <stop offset="76%" stopColor="#14e6a8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#008cff" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={edgeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00c8ff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#3cd8ff" stopOpacity="0.88" />
          <stop offset="74%" stopColor="#32f5a0" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#00adff" stopOpacity="0.95" />
        </linearGradient>
        <filter id={glowId} x="-12%" y="-12%" width="124%" height="124%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={auraId} x="-18%" y="-18%" width="136%" height="136%">
          <feGaussianBlur stdDeviation="6.5" result="aura" />
        </filter>
        {animated && (
          <mask id={maskId}>
            <rect width="438" height="330" fill="#000" />
            {maskStrokes.map((m, idx) => {
              const timing = GROUP_TIMING[m.group] || { delay: 0.2, dur: 0.55 };
              const extra = m.id === "wing-mid" ? 0.06 : m.id === "wing-lower" ? 0.12 : m.id === "horn" ? 0.10 : m.id === "head-jaw" ? 0.06 : 0;
              return (
                <path
                  key={`${m.id}-${idx}`}
                  d={m.d}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={m.strokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="kali-mask-stroke"
                  style={{
                    strokeDasharray: m.length,
                    strokeDashoffset: m.length,
                    animationDelay: `${(timing.delay + extra).toFixed(2)}s`,
                    animationDuration: `${timing.dur.toFixed(2)}s`,
                  }}
                />
              );
            })}
          </mask>
        )}
        {defsPaths.map((p) => (
          <path key={p.id} id={`${uid}-${p.id}`} d={p.d} />
        ))}
        {basePaths.map((bp) => (
          <path key={bp.id} id={`${uid}-${bp.id}`} d={bp.d} />
        ))}
      </defs>

      <path
        d={dragonD}
        transform={TRANSFORM}
        fill="#008cff"
        fillRule="evenodd"
        opacity="0.20"
        filter={`url(#${auraId})`}
        className={animated ? "kali-aura-anim" : undefined}
      />

      {animated && (
        <g clipPath={`url(#${clipId})`} opacity="0.34" aria-hidden="true">
          <g
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
            fontWeight="600"
            letterSpacing="0.02"
          >
            {GROUP_ORDER.map((groupName) =>
              groups[groupName].map((lane) => (
                <text key={`underlay-${lane.pathId}`} fontSize={lane.fontSize} opacity={lane.opacity}>
                  <textPath href={`#${uid}-${lane.pathId}`} startOffset="0%">
                    {lane.spans.map(([txt, col], si) => (
                      <tspan key={si} fill={col}>{txt}</tspan>
                    ))}
                  </textPath>
                </text>
              ))
            )}
          </g>
        </g>
      )}

      <g clipPath={`url(#${clipId})`} mask={animated ? `url(#${maskId})` : undefined}>
        <path
          d={dragonD}
          transform={TRANSFORM}
          fill={`url(#${bodyGradId})`}
          fillRule="evenodd"
        />

        <g
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
          fontSize="2.75"
          fontWeight="500"
          letterSpacing="0.06"
          opacity="0.16"
        >
          {basePaths.map((bp) => (
            <text key={bp.id} fill={bp.fill}>
              <textPath href={`#${uid}-${bp.id}`} startOffset="0%">
                {bp.text}
              </textPath>
            </text>
          ))}
        </g>

        <g
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
          fontWeight="600"
          letterSpacing="0.02"
        >
          {GROUP_ORDER.map((groupName) =>
            groups[groupName].map((lane) => (
              <text
                key={lane.pathId}
                fontSize={lane.fontSize}
                opacity={lane.opacity}
                className={animated ? `kali-code-lane kali-group-${groupName}` : undefined}
                style={
                  animated
                    ? {
                        animationDelay: `${(
                          (GROUP_TIMING[groupName]?.delay ?? 0) +
                          lane.lane * 0.045
                        ).toFixed(2)}s`,
                      }
                    : undefined
                }
              >
                <textPath href={`#${uid}-${lane.pathId}`} startOffset="0%">
                  {lane.spans.map(([txt, col], si) => (
                    <tspan key={si} fill={col}>
                      {txt}
                    </tspan>
                  ))}
                </textPath>
              </text>
            ))
          )}
        </g>
      </g>

      <path
        d={dragonD}
        transform={TRANSFORM}
        fill="none"
        stroke={`url(#${edgeGradId})`}
        strokeWidth="0.78"
        strokeLinejoin="round"
        filter={`url(#${glowId})`}
        opacity="0.88"
        pathLength="1000"
        className={animated ? "kali-outline-anim" : undefined}
      />
    </svg>
  );
}
