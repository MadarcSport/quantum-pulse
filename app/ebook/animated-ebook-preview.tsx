"use client";

import { OrthographicCamera, useAnimations, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";

const MODEL_URL = "/Quantum_Pulse_Animated_Book_2.glb";
const PAGE_TURN_CLIP = "Cover_to_Page_12";

// Edit start and end in seconds on the GLB timeline. Each row moves to
// the listed spread. The left arrow plays that same range in reverse.
const PAGE_TURNS = [
  { start: 0.9, end: 2.45, spread: "Inside cover" },
  { start: 3.35, end: 4.9, spread: "Pages 1–2" },
  { start: 5.8, end: 7.35, spread: "Pages 3–4" },
  { start: 8.25, end: 9.8, spread: "Pages 5–6" },
  { start: 10.7, end: 12.25, spread: "Pages 7–8" },
  { start: 13.15, end: 14.7, spread: "Pages 9–10" },
  { start: 15.6, end: 17.15, spread: "Pages 11–12" },
];

type PageTurn = {
  from: number;
  to: number;
  destination: number;
  instant: boolean;
};

function AnimatedBook({
  turn,
  onTurnEnd,
}: {
  turn: PageTurn | null;
  onTurnEnd: (destination: number) => void;
}) {
  const { scene, animations } = useGLTF(MODEL_URL, false);
  const book = useMemo(() => scene.clone(), [scene]);
  const { actions, mixer } = useAnimations(animations, book);
  const { width, height } = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const action = actions[PAGE_TURN_CLIP];
    if (!action) return;

    action.paused = true;
    action.play();
    if (turn) action.time = turn.from;
    mixer.update(0);
    invalidate();
  }, [actions, mixer, invalidate, turn]);

  useFrame((_, delta) => {
    const action = actions[PAGE_TURN_CLIP];
    if (!turn || !action) return;

    const remaining = turn.to - action.time;
    // Demand rendering may resume after a long idle period.
    const step = Math.min(delta, 0.05);
    const finished = turn.instant || Math.abs(remaining) <= step;
    action.time = finished
      ? turn.to
      : action.time + Math.sign(remaining) * step;
    mixer.update(0);

    if (finished) {
      onTurnEnd(turn.destination);
    } else {
      invalidate();
    }
  });

  return (
    <>
      <OrthographicCamera
        makeDefault
        position={[0, 0.27, 3]}
        zoom={Math.min(width / 2.45, height / 2.05)}
      />
      <group rotation={[Math.PI / 3, 0, 0]} position={[-0.2, 0, 0]}>
        <primitive object={book} />
      </group>
    </>
  );
}

export function AnimatedEbookPreview() {
  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState<PageTurn | null>(null);

  function turnPage(direction: -1 | 1) {
    const segment = PAGE_TURNS[direction === 1 ? spread : spread - 1];
    if (turn || !segment) return;

    setTurn({
      from: direction === 1 ? segment.start : segment.end,
      to: direction === 1 ? segment.end : segment.start,
      destination: spread + direction,
      instant: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }

  return (
    <section
      className={styles.animatedPreview}
      aria-label="Animated ebook preview"
    >
      <div className={styles.bookCanvas}>
        <Canvas
          dpr={[1, 2]}
          frameloop="demand"
          fallback={<p>The 3D ebook preview requires WebGL.</p>}
        >
          <hemisphereLight args={["#ffffff", "#94a3b8", 1.6]} />
          <directionalLight position={[2, 4, 5]} intensity={1.8} />
          <Suspense fallback={null}>
            <AnimatedBook
              turn={turn}
              onTurnEnd={(destination) => {
                setSpread(destination);
                setTurn(null);
              }}
            />
          </Suspense>
        </Canvas>
      </div>
      <div className={styles.pageControls}>
        <button
          type="button"
          aria-label="Previous page"
          aria-disabled={spread === 0 || turn !== null}
          onClick={() => turnPage(-1)}
        >
          ←
        </button>
        <span aria-live="polite">
          {PAGE_TURNS[spread - 1]?.spread ?? "Cover"}
        </span>
        <button
          type="button"
          aria-label="Next page"
          aria-disabled={spread === PAGE_TURNS.length || turn !== null}
          onClick={() => turnPage(1)}
        >
          →
        </button>
      </div>
    </section>
  );
}
