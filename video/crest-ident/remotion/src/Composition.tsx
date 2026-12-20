import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * "Concorde flypast" — a short club ident for Filton Athletic FC.
 *
 * The crest is a 3D badge modelled and rendered in Blender as a 120-frame,
 * 360-degree turntable (see ../blender/build_crest.py). Here we pick which
 * turntable frame to show for every video frame, so the spin's speed and easing
 * live in Remotion: the crest spins in on a Concorde contrail, lands
 * front-on, catches a gold glint, then idles with a gentle sway.
 */

const TURNTABLE_FRAMES = 120;
const NAVY = "#0b2d52";
const SKY = "#a9d4f5";
const GOLD = "#f4c46b";
const GREEN = "#a9e0b8";

export const FPS = 30;
export const DURATION = 7 * FPS;

const turntableSrc = (angleDeg: number) => {
  const a = ((angleDeg % 360) + 360) % 360;
  const i = Math.round((a / 360) * TURNTABLE_FRAMES) % TURNTABLE_FRAMES;
  return staticFile(`turntable/crest_${String(i).padStart(3, "0")}.png`);
};

export const CrestIdentComposition: React.FC = () => (
  <>
    <Composition
      id="CrestIdent"
      component={CrestIdent}
      durationInFrames={DURATION}
      fps={FPS}
      width={1280}
      height={720}
    />
    <Composition
      id="CrestIdentSquare"
      component={CrestIdent}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1080}
    />
  </>
);

const Stars: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      {new Array(70).fill(0).map((_, i) => {
        const x = random(`x${i}`) * width;
        const y = random(`y${i}`) * height * 0.7;
        const r = 0.6 + random(`r${i}`) * 1.6;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 18 + i));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              background: "white",
              opacity: tw * 0.7,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Two floodlight beams that swing in from the top corners. */
const Floodlights: React.FC = () => {
  const frame = useCurrentFrame();
  const on = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const swing = Math.sin(frame / 40) * 4;
  const beam = (side: "left" | "right") => (
    <div
      style={{
        position: "absolute",
        top: -120,
        [side]: -160,
        width: 520,
        height: 1400,
        transformOrigin: "50% 0%",
        transform: `rotate(${side === "left" ? -32 + swing : 32 - swing}deg)`,
        background:
          "linear-gradient(180deg, rgba(255,250,225,0.55) 0%, rgba(200,225,255,0.12) 45%, rgba(200,225,255,0) 80%)",
        clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)",
        filter: "blur(18px)",
        opacity: on * 0.8,
        mixBlendMode: "screen",
      }}
    />
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {beam("left")}
      {beam("right")}
    </AbsoluteFill>
  );
};

/** A contrail streak that crosses the sky ahead of the crest. */
const Contrail: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const p = interpolate(frame, [4, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const fade = interpolate(frame, [46, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Climbing path, bottom-left to upper-right, like the crest's Concorde.
  const x0 = -0.1 * width;
  const y0 = 0.78 * height;
  const x1 = 1.1 * width;
  const y1 = 0.18 * height;
  const hx = x0 + (x1 - x0) * p;
  const hy = y0 + (y1 - y0) * p;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <svg width={width} height={height}>
        <defs>
          <linearGradient id="trail" x1={x0} y1={y0} x2={hx} y2={hy} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="white" stopOpacity="0" />
            <stop offset="0.75" stopColor={SKY} stopOpacity="0.45" />
            <stop offset="1" stopColor="white" stopOpacity="1" />
          </linearGradient>
        </defs>
        <line x1={x0} y1={y0} x2={hx} y2={hy} stroke="url(#trail)" strokeWidth={10} strokeLinecap="round" style={{ filter: "blur(4px)" }} />
        <line x1={x0} y1={y0} x2={hx} y2={hy} stroke="url(#trail)" strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={7} fill="white" style={{ filter: "blur(2px)" }} opacity={p < 1 ? 1 : 0} />
      </svg>
    </AbsoluteFill>
  );
};

const Crest: React.FC<{ size: number }> = ({ size }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spin: two and a half turns that decelerate to front-on by ~2.4s.
  const LAND = 72;
  const spinP = interpolate(frame, [10, LAND], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const spinAngle = (1 - spinP) * 900;
  // Then a gentle idle sway, easing in so there's no jolt.
  const swayIn = interpolate(frame, [LAND, LAND + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sway = Math.sin(((frame - LAND) / fps) * 1.6) * 14 * swayIn;
  const angle = frame < LAND ? spinAngle : -sway;

  const enter = spring({ frame: frame - 8, fps, config: { damping: 14, mass: 0.9 } });
  const scale = interpolate(enter, [0, 1], [0.25, 1]);
  const y = interpolate(enter, [0, 1], [220, 0]);
  const bob = Math.sin(frame / 22) * 6 * swayIn;
  const src = turntableSrc(angle);

  // A gold glint sweeps across the crest as it lands, clipped to its shape.
  const glint = interpolate(frame, [LAND - 4, LAND + 22], [-60, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const landFlash = interpolate(frame, [LAND - 2, LAND + 3, LAND + 26], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        transform: `translateY(${y + bob}px) scale(${scale})`,
      }}
    >
      {/* halo behind the crest */}
      <div
        style={{
          position: "absolute",
          inset: "12%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${GOLD}55 0%, ${SKY}22 45%, transparent 70%)`,
          filter: "blur(30px)",
          opacity: 0.5 + landFlash * 0.8,
          transform: `scale(${1 + landFlash * 0.25})`,
        }}
      />
      <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          WebkitMaskImage: `url(${src})`,
          WebkitMaskSize: "100% 100%",
          maskImage: `url(${src})`,
          maskSize: "100% 100%",
          background: `linear-gradient(115deg, transparent ${glint - 18}%, rgba(255,236,190,0.0) ${glint - 10}%, rgba(255,240,200,0.85) ${glint}%, rgba(255,236,190,0) ${glint + 10}%, transparent ${glint + 18}%)`,
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
};

const Word: React.FC<{ text: string; delay: number; style: React.CSSProperties }> = ({
  text,
  delay,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", justifyContent: "center", ...style }}>
      {text.split("").map((ch, i) => {
        const s = spring({ frame: frame - delay - i * 1.4, fps, config: { damping: 16 } });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              opacity: s,
              transform: `translateY(${(1 - s) * 40}px)`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

const Titles: React.FC<{ compact: boolean }> = ({ compact }) => {
  const frame = useCurrentFrame();
  const rule = interpolate(frame, [98, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const tagline = interpolate(frame, [120, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ textAlign: "center", color: "white", fontFamily: font }}>
      <Word
        text="FILTON ATHLETIC FC"
        delay={80}
        style={{ fontSize: compact ? 62 : 70, fontWeight: 900, letterSpacing: 6 }}
      />
      <div
        style={{
          margin: "16px auto 14px",
          height: 4,
          width: 420 * rule,
          borderRadius: 2,
          background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        }}
      />
      <div
        style={{
          opacity: tagline,
          transform: `translateY(${(1 - tagline) * 12}px)`,
          fontSize: 26,
          letterSpacing: 8,
          fontWeight: 700,
          color: GREEN,
        }}
      >
        #FATS&nbsp;&nbsp;#UTF
      </div>
    </div>
  );
};

export const CrestIdent: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const square = height >= width;
  // Fade in from and out to navy so the ident loops cleanly on the site.
  const fade = interpolate(
    frame,
    [0, 8, durationInFrames - 14, durationInFrames - 1],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Crest drifts up to make room for the titles.
  const lift = interpolate(frame, [76, 104], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const crestSize = square ? 900 : 560;
  const crestShift = lift * (square ? -170 : -105);
  const crestScale = 1 - lift * 0.22;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 110%, #1f6b47 0%, #12385e 32%, ${NAVY} 58%, #061a33 100%)`,
      }}
    >
      <AbsoluteFill style={{ opacity: fade }}>
        <Stars />
        <Floodlights />
        <Contrail />
        {/* pitch glow at the bottom edge */}
        <AbsoluteFill
          style={{
            background: "linear-gradient(0deg, rgba(47,107,69,0.55) 0%, transparent 22%)",
          }}
        />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: `translateY(${crestShift}px) scale(${crestScale})` }}>
            <Crest size={crestSize} />
          </div>
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            paddingBottom: square ? 150 : 60,
          }}
        >
          <Titles compact={!square} />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
