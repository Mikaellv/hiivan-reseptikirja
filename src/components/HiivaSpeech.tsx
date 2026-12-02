import type { ReactNode } from "react";
import Hiiva, { type HiivaMood } from "./Hiiva";

interface Props {
  mood: HiivaMood;
  size?: number;
  children?: ReactNode;
}

/** Hiiva with a speech bubble next to it. */
export default function HiivaSpeech({ mood, size = 120, children }: Props) {
  return (
    <div className="speech">
      <div className="speech__cat">
        <Hiiva mood={mood} size={size} />
      </div>
      {children ? <div className="speech-bubble">{children}</div> : null}
    </div>
  );
}
