import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/SchibstedGrotesk";
import { orbitalRibbon, type OrbitSpec } from "../../../lib/atlas/geometry";
import { atlas } from "../tokens";

const { fontFamily } = loadFont("normal", { weights: ["400", "700"], subsets: ["latin", "latin-ext"] });

/*
 * Starter composition: the two rings resolve from dispersion into the system,
 * then the line lands. 8 s. A template for explainer clips, not a final piece.
 */
const LEFT: OrbitSpec = {
  cx: 314, cy: 326, rx: 206, ry: 160, rot: -13, count: 72, sweep: 30, sweepSquash: 0.5,
  twist: 22, breathe: 0.07, phase: 0, light: 210, opacity: [0.12, 0.54], seed: 11,
};
const RIGHT: OrbitSpec = {
  cx: 486, cy: 314, rx: 214, ry: 166, rot: 15, count: 72, sweep: 32, sweepSquash: 0.5,
  twist: -24, breathe: 0.07, phase: 40, light: 330, opacity: [0.12, 0.54], seed: 23,
};
const rings = [orbitalRibbon(LEFT), orbitalRibbon(RIGHT)];
const ease = Easing.bezier(0.25, 1, 0.5, 1);

export function AtlasRings() {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const portrait = height > width;
  const figW = portrait ? width * 0.92 : width * 0.5;

  const title = interpolate(frame, [4.2 * fps, 5.2 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

  return (
    <AbsoluteFill style={{ background: atlas.paper, fontFamily, color: atlas.forest }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: portrait ? height * 0.22 : height * 0.2,
        }}
      >
        <svg viewBox="0 0 800 640" width={figW} height={figW * 0.8}>
          {rings.map((family, f) =>
            family.map((c) => {
              const start = f * 4 + c.i * 0.35;
              const p = interpolate(frame, [start, start + 1.3 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: ease,
              });
              return (
                <path
                  key={`${f}-${c.i}`}
                  d={c.d}
                  fill="none"
                  stroke={atlas.moss}
                  strokeWidth={0.9}
                  opacity={c.opacity * p}
                  transform={`rotate(${(1 - p) * c.drift * 24} 400 320) translate(400 320) scale(${0.86 + 0.14 * p}) translate(-400 -320)`}
                />
              );
            }),
          )}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          padding: portrait ? "0 72px 120px" : "0 120px 96px",
        }}
      >
        <div
          style={{
            opacity: title,
            transform: `translateY(${(1 - title) * 24}px)`,
            fontSize: portrait ? 84 : 96,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 1.02,
          }}
        >
          Sistemas que trabajan
          <br />
          para tu equipo.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
