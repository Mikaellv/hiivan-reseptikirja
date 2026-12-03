import "./Hiiva.css";
import { useId, type CSSProperties } from "react";

export type HiivaMood = "idle" | "thinking" | "talking" | "celebrating";

export interface HiivaProps {
  mood: HiivaMood;
  size?: number;
}

// Hiiva is a cartoon of Muru, a cream and white British Shorthair kitten, sitting and
// facing the viewer, with a baker's hat. Drawn from photos: round face, wide-set ears,
// white blaze up the forehead, white muzzle, chest and paws, big soft eyes.
const OUTLINE = "#8A6646";
const CREAM = "#EDCDA3";
const CREAM_DARK = "#DDB384";
const WHITE = "#FFF9F1";
const WHITE_SHADE = "#F1E6D7";
const EAR_INNER = "#F3B9AE";
const NOSE = "#E99A97";
const IRIS = "#BFA76A";
const IRIS_RING = "#9C8450";
const PUPIL = "#2A1E14";
const WHISKER = "#C9B49A";
const TOQUE = "#FFFDF8";
const FLOUR = "#E3D2B4";
const DOUGH = "#F6DDB0";
const SW = 2.5;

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
        <path d="M42 74 L38 26 Q39 18 47 21 L88 46 Z" fill={CREAM} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M49 66 L46 33 L77 50 Z" fill={EAR_INNER} />
      </g>
      <g className="ear ear-r">
        <path d="M158 74 L162 26 Q161 18 153 21 L112 46 Z" fill={CREAM} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M151 66 L154 33 L123 50 Z" fill={EAR_INNER} />
      </g>
    </g>
  );
}

function Head() {
  return (
    <g className="head">
      {/* Wide round British Shorthair face */}
      <path
        d="M100 36 C148 36 168 64 166 98 C164 130 138 144 100 144 C62 144 36 130 34 98 C32 64 52 36 100 36 Z"
        fill={CREAM}
        stroke={OUTLINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      {/* Faint tabby marks on the forehead */}
      <path
        d="M84 44 Q81 54 85 62 M116 44 Q119 54 115 62"
        fill="none"
        stroke={CREAM_DARK}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      {/* White blaze from the forehead down to a white muzzle and chin */}
      <path
        d="M100 46 C104 46 106 66 108 82 C120 90 134 102 132 118 C130 135 116 143 100 143 C84 143 70 135 68 118 C66 102 80 90 92 82 C94 66 96 46 100 46 Z"
        fill={WHITE}
      />
      <ellipse cx={100} cy={128} rx={16} ry={8} fill={WHITE_SHADE} />
      <path d="M94 110 Q100 107 106 110 L100 117 Z" fill={NOSE} stroke={OUTLINE} strokeWidth={1.8} strokeLinejoin="round" />
    </g>
  );
}

const EYE_X = [74, 126];
const EYE_Y = 94;

function Eyes() {
  return (
    <g className="eyes">
      <g className="eyes-open">
        {EYE_X.map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={EYE_Y} r={13} fill={IRIS} stroke={OUTLINE} strokeWidth={SW} />
            <circle cx={cx} cy={EYE_Y} r={9.5} fill="none" stroke={IRIS_RING} strokeWidth={1.5} strokeOpacity={0.6} />
            {/* Big kitten pupils, looking slightly down */}
            <ellipse cx={cx} cy={EYE_Y + 2} rx={6} ry={8} fill={PUPIL} />
            <circle cx={cx + 4} cy={EYE_Y - 3} r={3} fill="#FFFFFF" />
            <circle cx={cx - 3.5} cy={EYE_Y + 6} r={1.4} fill="#FFFFFF" />
          </g>
        ))}
      </g>
      <g className="eye-happy" fill="none" stroke={OUTLINE} strokeWidth={SW + 0.5} strokeLinecap="round">
        <path d="M63 98 Q74 85 85 98" />
        <path d="M115 98 Q126 85 137 98" />
      </g>
    </g>
  );
}

// Each lid is a face-coloured block above the eye with a sloping lower edge: higher at the
// inner corner, lower at the outer one. Resting at 0.25 it gives Muru's soft, slightly
// worried look; 1 closes the eye. The lids are clipped to the eyes so they never cover fur.
function Eyelids({ clipId }: { clipId: string }) {
  return (
    <g clipPath={`url(#${clipId})`}>
      <clipPath id={clipId}>
        {EYE_X.map((cx) => (
          <circle key={cx} cx={cx} cy={EYE_Y} r={14.3} />
        ))}
      </clipPath>
      <g className="eyelids">
        <g className="lid lid-l">
          <path d="M58 78 H92 V110 L58 124 Z" fill={CREAM} />
          <path d="M58 124 L92 110" fill="none" stroke={OUTLINE} strokeWidth={4} strokeLinecap="round" />
        </g>
        <g className="lid lid-r">
          <path d="M108 78 H142 V124 L108 110 Z" fill={CREAM} />
          <path d="M108 110 L142 124" fill="none" stroke={OUTLINE} strokeWidth={4} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

function Mouth() {
  return (
    <g className="mouth">
      <path
        className="mouth-smile"
        d="M100 117 V121 M100 121 Q96 125 92 123 M100 121 Q104 125 108 123"
        fill="none"
        stroke={OUTLINE}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <ellipse className="mouth-open" cx={100} cy={126} rx={5} ry={4.2} fill="#8A3A2A" stroke={OUTLINE} strokeWidth={1.8} />
    </g>
  );
}

function Whiskers() {
  return (
    <g className="whiskers" fill="none" stroke={WHISKER} strokeWidth={1.6} strokeLinecap="round">
      <path d="M82 116 L44 110 M82 121 L44 124 M118 116 L156 110 M118 121 L156 124" />
    </g>
  );
}

// Toque: narrow enough to sit between the ears, tilted a little.
function Hat() {
  return (
    <g className="hat">
      <g transform="rotate(-7 100 38)">
        <path
          d="M76 32 C66 30 63 20 70 15 C70 6 83 3 88 9 C93 1 107 1 112 9 C117 3 130 6 130 15 C137 20 134 30 124 32 Z"
          fill={TOQUE}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <rect x={74} y={30} width={52} height={14} rx={5} fill={TOQUE} stroke={OUTLINE} strokeWidth={SW} />
        <g fill={FLOUR}>
          <circle cx={82} cy={20} r={1.8} />
          <circle cx={96} cy={11} r={1.6} />
          <circle cx={110} cy={15} r={1.8} />
          <circle cx={121} cy={21} r={1.6} />
          <circle cx={84} cy={39} r={1.4} />
          <circle cx={117} cy={38} r={1.4} />
        </g>
      </g>
    </g>
  );
}

// Head and face parts that the full figure and the app icon share.
function HeadArt() {
  const clipId = `hiiva-eyes-${useId().replace(/:/g, "")}`;
  return (
    <>
      <Ears />
      <Head />
      <Whiskers />
      <Eyes />
      <Eyelids clipId={clipId} />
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
        <ellipse cx={100} cy={194} rx={62} ry={5} fill={OUTLINE} fillOpacity={0.18} />
      </g>

      <g className="tail">
        <path
          d="M146 184 C178 190 194 172 188 148 C184 134 171 136 173 148 C176 162 166 170 148 170 Z"
          fill={CREAM}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path d="M186 160 Q180 162 176 158 M182 175 Q176 174 174 169" fill="none" stroke={CREAM_DARK} strokeWidth={3} strokeLinecap="round" />
      </g>

      <g className="body">
        {/* Sitting body: cream sides and haunches, white chest and belly */}
        <path
          d="M100 118 C142 118 158 152 156 178 C154 190 140 193 100 193 C60 193 46 190 44 178 C42 152 58 118 100 118 Z"
          fill={CREAM}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path
          d="M100 124 C122 124 130 150 128 176 C127 188 116 192 100 192 C84 192 73 188 72 176 C70 150 78 124 100 124 Z"
          fill={WHITE}
        />
        <path d="M54 160 Q60 170 56 182 M146 160 Q140 170 144 182" fill="none" stroke={CREAM_DARK} strokeWidth={3} strokeLinecap="round" />
        <path d="M76 146 V184 M124 146 V184" fill="none" stroke={WHITE_SHADE} strokeWidth={2} strokeLinecap="round" />
      </g>

      <g className="dough">
        <ellipse cx={100} cy={182} rx={34} ry={12} fill={DOUGH} stroke={OUTLINE} strokeWidth={SW} />
      </g>

      <g className="paws" fill={WHITE} stroke={OUTLINE} strokeWidth={SW}>
        <ellipse className="paw paw-l" cx={82} cy={187} rx={13} ry={8} />
        <ellipse className="paw paw-r" cx={118} cy={187} rx={13} ry={8} />
      </g>

      <HeadArt />

      <g className="bubble">
        <path d="M164 60 L156 74 L172 64 Z" fill={TOQUE} stroke={OUTLINE} strokeWidth={2.5} strokeLinejoin="round" />
        <ellipse cx={178} cy={50} rx={18} ry={14} fill={TOQUE} stroke={OUTLINE} strokeWidth={2.5} />
        <circle className="bubble-dot" cx={170} cy={50} r={2.6} fill={OUTLINE} />
        <circle className="bubble-dot" cx={178} cy={50} r={2.6} fill={OUTLINE} />
        <circle className="bubble-dot" cx={186} cy={50} r={2.6} fill={OUTLINE} />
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
      <g transform="translate(100 100) scale(1.05) translate(-100 -78)">
        <HeadArt />
      </g>
    </svg>
  );
}
