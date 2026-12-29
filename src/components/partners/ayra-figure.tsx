import { useEffect, useRef, useState } from "react";

import blinkEyes from "@/assets/ayra-blink.webp.asset.json";
import leftEyes from "@/assets/ayra-look-left.webp.asset.json";
import portrait from "@/assets/ayra-portrait.webp.asset.json";
import rightEyes from "@/assets/ayra-look-right.webp.asset.json";
import smileMouth from "@/assets/ayra-smile.webp.asset.json";
import smallMouth from "@/assets/ayra-talk1.webp.asset.json";
import openMouth from "@/assets/ayra-talk2.webp.asset.json";
import thinkEyes from "@/assets/ayra-thinking.webp.asset.json";

export type Mood = "idle" | "thinking" | "talking";
export type Mouth = "rest" | "small" | "open";
type Gaze = "front" | "left" | "right";

/** Where the eye and mouth pictures sit on the portrait, as a share of its size. */
const EYES = { left: "18.5764%", top: "28.418%", width: "59.2014%" };
const LIPS = { left: "27.6042%", top: "39.8438%", width: "38.5417%" };

/** The mouth shape for one letter of what she is saying. */
export function mouthFor(letter: string | undefined): Mouth {
  if (!letter || !/[\p{L}\p{M}]/u.test(letter)) return "rest";
  return /[aeiouअ-औा-ौ]/i.test(letter) ? "open" : "small";
}

const clamp = (n: number) => Math.max(-1, Math.min(1, n));
const between = (a: number, b: number) => a + Math.random() * (b - a);

function Layer({ src, at, on, ms }: { src: string; at: typeof EYES; on: boolean; ms: number }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      draggable={false}
      style={{ ...at, opacity: on ? 1 : 0, transitionDuration: `${ms}ms` }}
      className="h-auto transition-opacity ease-out"
    />
  );
}

/**
 * AYRA's portrait, alive: she breathes, blinks, smiles, follows the pointer with her eyes and
 * head, looks up while thinking and moves her lips while talking. The portrait itself is untouched;
 * each expression is a small picture of the eyes or the mouth laid over it.
 */
export function AyraFigure({ mood, mouth }: { mood: Mood; mouth: Mouth }) {
  const frame = useRef<HTMLDivElement>(null);
  const pose = useRef<HTMLDivElement>(null);
  const moodNow = useRef(mood);
  moodNow.current = mood;
  const [gaze, setGaze] = useState<Gaze>("front");
  const [blink, setBlink] = useState(false);
  const [smile, setSmile] = useState(false);
  const [near, setNear] = useState(false);

  // A warm smile once she has finished speaking.
  const before = useRef(mood);
  useEffect(() => {
    const was = before.current;
    before.current = mood;
    if (was !== "talking" || mood !== "idle") return;
    setSmile(true);
    const t = window.setTimeout(() => setSmile(false), 3200);
    return () => window.clearTimeout(t);
  }, [mood]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const t = window.setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };

    const blinkOnce = () => {
      setBlink(true);
      later(() => setBlink(false), 130);
    };
    const blinkLoop = () =>
      later(
        () => {
          blinkOnce();
          if (Math.random() < 0.18) later(blinkOnce, 300);
          blinkLoop();
        },
        between(2200, 5800),
      );
    blinkLoop();

    const smileLoop = () =>
      later(
        () => {
          setSmile(true);
          later(() => setSmile(false), between(2400, 3600));
          smileLoop();
        },
        between(9000, 17000),
      );
    smileLoop();

    const aim = { x: 0, y: 0 };
    const head = { x: 0, y: 0 };
    let moved = -Infinity;
    let looking: Gaze = "front";
    let close = false;

    const onMove = (e: PointerEvent) => {
      const box = frame.current?.getBoundingClientRect();
      if (!box) return;
      // Beside the screen edge there is little room, so a short move that way already counts.
      const mid = box.left + box.width / 2;
      const room = (e.clientX < mid ? mid : window.innerWidth - mid) * 0.85;
      aim.x = clamp((e.clientX - mid) / Math.max(120, Math.min(520, room)));
      aim.y = clamp((e.clientY - (box.top + box.height * 0.45)) / 420);
      moved = performance.now();
      const inside =
        e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
      if (inside !== close) {
        close = inside;
        setNear(inside);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const thinking = moodNow.current === "thinking";
      const resting = now - moved > 3500;

      // Her eyes lead: they glide to the pointer before her head has turned.
      let want: Gaze = looking;
      if (thinking || resting) want = "front";
      else if (aim.x < -0.45) want = "left";
      else if (aim.x > 0.45) want = "right";
      else if (Math.abs(aim.x) < 0.3) want = "front";
      if (want !== looking) {
        looking = want;
        setGaze(want);
        if (Math.random() < 0.35) blinkOnce();
      }

      const gx = thinking ? 0.3 : resting ? aim.x * 0.2 : aim.x;
      const gy = thinking ? -0.45 : resting ? aim.y * 0.2 : aim.y;
      const ease = 1 - Math.exp(-dt * (resting ? 1.6 : 4.2));
      head.x += (gx - head.x) * ease;
      head.y += (gy - head.y) * ease;

      const talking = moodNow.current === "talking";
      const x = head.x + Math.sin(t * 0.61) * 0.05 + Math.sin(t * 0.23) * 0.04;
      const y = head.y + Math.sin(t * 0.47) * 0.05 + (talking ? Math.sin(t * 6.4) * 0.035 : 0);
      if (pose.current) {
        pose.current.style.transform =
          `perspective(900px) translate3d(${(x * 1.5).toFixed(3)}%, ${(y * 0.9).toFixed(3)}%, 0) ` +
          `rotateY(${(x * 9).toFixed(3)}deg) rotateX(${(-y * 6).toFixed(3)}deg) ` +
          `rotateZ(${(x * 1.8 + (thinking ? 1.2 : 0)).toFixed(3)}deg) scale(1.07)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const thinking = mood === "thinking";
  return (
    <div ref={frame} className="ayra-frame avatar-zone relative mx-3 h-44 shrink-0 rounded-xl bg-navy-deep">
      <div className="ayra-figure">
        <div className="ayra-breath">
          <div ref={pose} className="ayra-pose">
            <img src={portrait.url} alt="AYRA" draggable={false} className="inset-0 size-full" />
            <Layer src={leftEyes.url} at={EYES} on={!thinking && gaze === "left"} ms={220} />
            <Layer src={rightEyes.url} at={EYES} on={!thinking && gaze === "right"} ms={220} />
            <Layer src={thinkEyes.url} at={EYES} on={thinking} ms={420} />
            <Layer src={blinkEyes.url} at={EYES} on={blink} ms={70} />
            <Layer src={smileMouth.url} at={LIPS} on={mouth === "rest" && !thinking && (smile || near)} ms={480} />
            <Layer src={smallMouth.url} at={LIPS} on={mouth === "small"} ms={80} />
            <Layer src={openMouth.url} at={LIPS} on={mouth === "open"} ms={80} />
          </div>
        </div>
      </div>
    </div>
  );
}
