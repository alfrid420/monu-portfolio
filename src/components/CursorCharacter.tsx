import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./HeroCharacter.css";

// Your frames: 180 files, ezgif-frame-001.jpg to ezgif-frame-180.jpg
const FRAME_COUNT = 180;

// SET THIS to the number that looked straight in ?frame=89 / 90 / 91
const DEFAULT_REST_FRAME = 20;

// Cursor range on each side of the character's centre, as a share of screen width
const RANGE_RATIO = 0.35;

// Flip left/right: set to true if the mouse is left but he looks right
const FLIP_X = false;

// Idle return: glide back to the resting frame after this many ms without movement
const IDLE_MS = 1500;

// Up/down look: how far the image tilts and shifts at the top/bottom of the screen
const MAX_TILT_DEG = 8;
const MAX_SHIFT_PX = 6;

const frameSrc = (i: number) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;

const REST_FRAME = (() => {
  const q = new URLSearchParams(window.location.search).get("frame");
  const n = q === null ? NaN : parseInt(q, 10);
  return Number.isFinite(n) && n >= 0 && n < FRAME_COUNT ? n : DEFAULT_REST_FRAME;
})();

type Props = { variant?: "plain" | "card" };

export default function HeroCharacter({ variant = "card" }: Props) {
  const [frame, setFrame] = useState(REST_FRAME);
  const proxy = useRef({ f: REST_FRAME });
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Preload every frame so swapping never flickers
  useEffect(() => {
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = frameSrc(i);
    }
  }, []);

  // Sample the exact background colour from the resting frame's corners
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      try {
        const size = 6;
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext("2d", { willReadFrequently: true })!;
        ctx.drawImage(img, 0, 0);
        const w = c.width, h = c.height;
        const spots = [[0, 0], [w - size, 0], [0, h - size], [w - size, h - size]];
        let r = 0, g = 0, b = 0, n = 0;
        for (const [x, y] of spots) {
          const d = ctx.getImageData(x, y, size, size).data;
          for (let i = 0; i < d.length; i += 4) {
            r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
          }
        }
        const rgb = `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`;
        document.documentElement.style.setProperty("--hero-bg", rgb);
      } catch (e) {
        console.warn("Could not sample frame background", e);
      }
    };
    img.src = frameSrc(REST_FRAME);
  }, []);

  // Cursor tracking: left/right swaps frames, up/down tilts, idle returns to rest
  useEffect(() => {
    const imgEl = imgRef.current;
    if (!imgEl) return;

    gsap.set(imgEl, { transformPerspective: 800, transformOrigin: "50% 50%" });

    const setF = gsap.quickTo(proxy.current, "f", {
      duration: 0.5,
      ease: "power3.out",
      onUpdate: () => {
        const idx = Math.round(
          gsap.utils.clamp(0, FRAME_COUNT - 1, proxy.current.f)
        );
        setFrame((prev) => (prev === idx ? prev : idx));
      },
    });

    const setTilt = gsap.quickTo(imgEl, "rotationX", { duration: 0.6, ease: "power3.out" });
    const setShift = gsap.quickTo(imgEl, "y", { duration: 0.6, ease: "power3.out" });

    let idleTimer: number | undefined;

    const goToRest = () => {
      setF(REST_FRAME); // glide back to the front-facing frame
      setTilt(0);
      setShift(0);
    };

    const onMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;

      // Left/right: measured from the character's centre
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const range = window.innerWidth * RANGE_RATIO;
      let t = gsap.utils.clamp(-1, 1, (e.clientX - centerX) / range);
      if (FLIP_X) t = -t;

      const target =
        t >= 0
          ? REST_FRAME + t * (FRAME_COUNT - 1 - REST_FRAME)
          : REST_FRAME + t * REST_FRAME;
      setF(target);

      // Up/down: -1 = top of screen, +1 = bottom of screen
      const ty = gsap.utils.clamp(-1, 1, (e.clientY / window.innerHeight) * 2 - 1);
      setTilt(-ty * MAX_TILT_DEG);
      setShift(ty * MAX_SHIFT_PX);

      // Restart the idle countdown on every move
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(goToRest, IDLE_MS);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`hero-character hero-character--${variant}`}
    >
      <img
        ref={imgRef}
        className="hero-character__img"
        src={frameSrc(frame)}
        alt="Monu's character looking toward the cursor"
        draggable={false}
      />
    </div>
  );
}