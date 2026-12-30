"use client";

import { OrthographicCamera, useAnimations, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";

const MODEL_URL = "/Quantum_Pulse_Animated_Book_2.glb";
const PAGE_TURN_CLIP = "Cover_to_Page_12";

// Resting poses between consecutive page turns, in GLB timeline seconds.
const SPREADS = [
  { time: 0.52, label: "Cover" },
  { time: 2.47, label: "Inside cover" },
  { time: 3.92, label: "Pages 1–2" },
  { time: 5.25, label: "Pages 3–4" },
  { time: 6.55, label: "Pages 5–6" },
  { time: 7.83, label: "Pages 7–8" },
  { time: 9.18, label: "Pages 9–10" },
  { time: 10.77, label: "Pages 11–12" },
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
    const destination = spread + direction;
    if (turn || !SPREADS[destination]) return;

    setTurn({
      from: SPREADS[spread].time,
      to: SPREADS[destination].time,
      destination,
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
        <span aria-live="polite">{SPREADS[spread].label}</span>
        <button
          type="button"
          aria-label="Next page"
          aria-disabled={spread === SPREADS.length - 1 || turn !== null}
          onClick={() => turnPage(1)}
        >
          →
        </button>
      </div>
    </section>
  );
}
