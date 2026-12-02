import "./Hiiva.css";
import type { CSSProperties } from "react";

export type HiivaMood = "idle" | "thinking" | "talking" | "celebrating";

export interface HiivaProps {
  mood: HiivaMood;
  size?: number;
}

// Palette and stroke. Outlines use OUTLINE at 3 units; small details use 2 to 2.5.
const OUTLINE = "#5A3412";
const ORANGE = "#E8892B";
const STRIPE = "#C46A1C";
const CREAM = "#FFE3C2";
const APRON = "#FFF1DC";
const PINK = "#E58A8A";
const EAR_INNER = "#F3A7A0";
const GREEN = "#7FAF5A";
const PUPIL = "#1E1208";
const TOQUE = "#FFFDF8";
const FLOUR = "#E3D2B4";
const DOUGH = "#F6DDB0";
const WHEAT = "#D9A441";
const WHEAT_STEM = "#B7842E";
const SW = 3;

const CONFETTI: { dx: number; dy: number; delay: number; color: string; shape: "dot" | "bar" }[] = [
  { dx: -70, dy: -30, delay: -0.2, color: "#F4C34D", shape: "dot" },
  { dx: 70, dy: -34, delay: -1.0, color: "#8FA67A", shape: "bar" },
  { dx: -84, dy: 8, delay: -0.6, color: "#E58A8A", shape: "bar" },
  { dx: 84, dy: 4, delay: -1.3, color: "#F4C34D", shape: "dot" },
  { dx: -40, dy: -52, delay: -0.9, color: "#7A4A22", shape: "dot" },
  { dx: 44, dy: -50, delay: -0.4, color: "#8FA67A", shape: "dot" },
  { dx: -62, dy: 30, delay: -1.5, color: "#F4C34D", shape: "bar" },
  { dx: 62, dy: 34, delay: -0.7, color: "#E58A8A", shape: "dot" },
];

function Ears() {
  return (
    <g className="ears">
      <g className="ear ear-l">
        <path d="M52 62 L44 24 L84 46 Z" fill={ORANGE} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M58 56 L51 36 L74 49 Z" fill={EAR_INNER} />
      </g>
      <g className="ear ear-r">
        <path d="M148 62 L156 24 L116 46 Z" fill={ORANGE} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M142 56 L149 36 L126 49 Z" fill={EAR_INNER} />
      </g>
    </g>
  );
}

function Head() {
  return (
    <g className="head">
      <path
        d="M100 42 C150 42 162 74 160 100 C158 130 134 140 100 140 C66 140 42 130 40 100 C38 74 50 42 100 42 Z"
        fill={ORANGE}
        stroke={OUTLINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      {/* Tabby mark: three curved stripes on the forehead, two on each cheek */}
      <path
        d="M100 46 V60 M86 48 Q83 58 88 66 M114 48 Q117 58 112 66"
        fill="none"
        stroke={STRIPE}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d="M44 92 L56 95 M44 103 L56 103 M156 92 L144 95 M156 103 L144 103"
        fill="none"
        stroke={STRIPE}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <path
        d="M100 108 C114 108 122 116 117 125 C113 132 87 132 83 125 C78 116 86 108 100 108 Z"
        fill={CREAM}
        stroke={OUTLINE}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path d="M96 110 H104 L100 115 Z" fill={PINK} stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
}

function Eyes() {
  return (
    <g className="eyes">
      <g className="eyes-open">
        {[78, 122].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={86} rx={11} ry={10} fill={GREEN} stroke={OUTLINE} strokeWidth={SW} />
            <ellipse cx={cx} cy={86} rx={2.8} ry={7} fill={PUPIL} />
            <circle cx={cx + 3} cy={82} r={2.2} fill="#FFFFFF" />
          </g>
        ))}
      </g>
      <g className="eye-happy" fill="none" stroke={OUTLINE} strokeWidth={SW} strokeLinecap="round">
        <path d="M68 90 Q78 78 88 90" />
        <path d="M112 90 Q122 78 132 90" />
      </g>
    </g>
  );
}

// Each lid is a head-coloured block from y 72 to 96. The CSS scales it from its top edge:
// 0.5 leaves the top half of the iris covered (smug), 1 covers the whole eye (blink).
function Eyelids() {
  return (
    <g className="eyelids">
      <g className="lid lid-l">
        <path d="M62 72 H96 V96 H62 Z" fill={ORANGE} />
        <path d="M67 96 H89" fill="none" stroke={OUTLINE} strokeWidth={SW} strokeLinecap="round" />
      </g>
      <g className="lid lid-r">
        <path d="M104 72 H138 V96 H104 Z" fill={ORANGE} />
        <path d="M111 96 H133" fill="none" stroke={OUTLINE} strokeWidth={SW} strokeLinecap="round" />
      </g>
    </g>
  );
}

function Mouth() {
  return (
    <g className="mouth">
      <path
        className="mouth-smile"
        d="M100 115 Q96 121 90 119 M100 115 Q104 121 110 119"
        fill="none"
        stroke={OUTLINE}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <ellipse className="mouth-open" cx={100} cy={124} rx={5.5} ry={4.5} fill="#7A2A1A" stroke={OUTLINE} strokeWidth={2} />
    </g>
  );
}

function Whiskers() {
  return (
    <g className="whiskers" fill="none" stroke={OUTLINE} strokeWidth={2.5} strokeLinecap="round">
      <path d="M80 114 L46 108 M80 120 L46 122 M120 114 L154 108 M120 120 L154 122" />
    </g>
  );
}

// Toque: drawn upright, then tilted as a whole.
function Hat() {
  return (
    <g className="hat">
      <g transform="rotate(-8 100 40)">
        <path
          d="M68 34 C56 32 52 22 60 16 C60 6 76 4 82 10 C88 2 112 2 118 10 C124 4 140 6 140 16 C148 22 144 32 132 34 Z"
          fill={TOQUE}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <rect x={66} y={32} width={68} height={16} rx={6} fill={TOQUE} stroke={OUTLINE} strokeWidth={SW} />
        <g fill={FLOUR}>
          <circle cx={76} cy={22} r={2} />
          <circle cx={92} cy={12} r={1.8} />
          <circle cx={108} cy={16} r={2} />
          <circle cx={124} cy={22} r={1.8} />
          <circle cx={78} cy={42} r={1.6} />
          <circle cx={122} cy={40} r={1.6} />
        </g>
      </g>
    </g>
  );
}

// Head and face parts that the full figure and the app icon share.
function HeadArt() {
  return (
    <>
      <Ears />
      <Head />
      <Whiskers />
      <Eyes />
      <Eyelids />
      <Mouth />
      <Hat />
    </>
  );
}

export default function Hiiva({ mood, size = 160 }: HiivaProps) {
  return (
    <svg
      className={`hiiva hiiva--${mood}`}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label="Leipuri Hiiva"
    >
      <g className="shadow">
        <ellipse cx={100} cy={194} rx={60} ry={5} fill={OUTLINE} fillOpacity={0.15} />
      </g>

      <g className="tail">
        <path
          d="M150 178 C180 186 192 170 186 150 C182 136 170 138 172 150 C174 158 164 162 150 160 Z"
          fill={ORANGE}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path d="M186 166 C182 168 178 166 176 162" fill="none" stroke={STRIPE} strokeWidth={4} strokeLinecap="round" />
      </g>

      <g className="body">
        <path
          d="M100 120 C142 120 154 150 152 178 C150 190 136 192 100 192 C64 192 50 190 48 178 C46 150 58 120 100 120 Z"
          fill={ORANGE}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path
          d="M56 150 Q61 160 57 172 M144 150 Q139 160 143 172 M68 128 Q73 134 70 142"
          fill="none"
          stroke={STRIPE}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <g className="apron">
          <path
            d="M76 136 Q100 130 124 136 L128 184 Q100 192 72 184 Z"
            fill={APRON}
            stroke={OUTLINE}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <path d="M100 146 V178" stroke={WHEAT_STEM} strokeWidth={2.5} strokeLinecap="round" />
          <g fill={WHEAT}>
            <ellipse cx={100} cy={147} rx={2.6} ry={4.5} />
            <ellipse cx={96.5} cy={156} rx={2.6} ry={4.5} transform="rotate(-30 96.5 156)" />
            <ellipse cx={103.5} cy={156} rx={2.6} ry={4.5} transform="rotate(30 103.5 156)" />
            <ellipse cx={96.5} cy={164} rx={2.6} ry={4.5} transform="rotate(-30 96.5 164)" />
            <ellipse cx={103.5} cy={164} rx={2.6} ry={4.5} transform="rotate(30 103.5 164)" />
            <ellipse cx={96.5} cy={172} rx={2.6} ry={4.5} transform="rotate(-30 96.5 172)" />
            <ellipse cx={103.5} cy={172} rx={2.6} ry={4.5} transform="rotate(30 103.5 172)" />
          </g>
        </g>
        <g fill="#FFF6E9">
          <circle cx={56} cy={164} r={1.6} />
          <circle cx={62} cy={176} r={1.4} />
          <circle cx={142} cy={160} r={1.6} />
        </g>
      </g>

      <g className="dough">
        <ellipse cx={100} cy={180} rx={32} ry={13} fill={DOUGH} stroke={OUTLINE} strokeWidth={SW} />
      </g>

      <g className="paws" fill={APRON} stroke={OUTLINE} strokeWidth={SW}>
        <ellipse className="paw paw-l" cx={82} cy={186} rx={12} ry={8} />
        <ellipse className="paw paw-r" cx={118} cy={186} rx={12} ry={8} />
      </g>

      <HeadArt />

      <g className="bubble">
        <path d="M162 66 L152 80 L170 70 Z" fill={TOQUE} stroke={OUTLINE} strokeWidth={2.5} strokeLinejoin="round" />
        <ellipse cx={176} cy={56} rx={18} ry={14} fill={TOQUE} stroke={OUTLINE} strokeWidth={2.5} />
        <circle className="bubble-dot" cx={168} cy={56} r={2.6} fill={OUTLINE} />
        <circle className="bubble-dot" cx={176} cy={56} r={2.6} fill={OUTLINE} />
        <circle className="bubble-dot" cx={184} cy={56} r={2.6} fill={OUTLINE} />
      </g>

      <g className="confetti" transform="translate(100 60)">
        {CONFETTI.map((piece, i) => {
          const style = {
            "--dx": `${piece.dx}px`,
            "--dy": `${piece.dy}px`,
            "--delay": `${piece.delay}s`,
          } as CSSProperties;
          return piece.shape === "dot" ? (
            <circle key={i} className="confetti-piece" r={4} fill={piece.color} style={style} />
          ) : (
            <rect key={i} className="confetti-piece" x={-5} y={-2} width={10} height={4} rx={1.5} fill={piece.color} style={style} />
          );
        })}
      </g>
    </svg>
  );
}

/** Head and hat on a round butter-yellow background, for app icons. */
export function HiivaIcon({ size = 512 }: { size?: number }) {
  return (
    <svg className="hiiva hiiva--icon" viewBox="0 0 200 200" width={size} height={size} role="img" aria-label="Leipuri Hiiva">
      <circle cx={100} cy={100} r={100} fill="#F4C34D" />
      <g transform="translate(100 100) scale(1.1) translate(-100 -71)">
        <HeadArt />
      </g>
    </svg>
  );
}
