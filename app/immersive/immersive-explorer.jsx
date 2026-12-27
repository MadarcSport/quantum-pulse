"use client";

import { Suspense, useEffect, useState } from "react";
import { Bounds, Html, OrbitControls, useBounds } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import CanvasErrorBoundary from "../canva/CanvasErrorBoundary";
import Lightroom4 from "../canva/Lightroom4";
import { QuantumPulse } from "../canva/QuantumPulse";
import taxonomy from "../data/quantum-taxonomy.json";
import stocks from "../data/stocks.json";
import { SegmentPulse } from "./segment-pulse";
import styles from "./immersive.module.css";

const coreHardwareId = "core-hardware";
const coreModalities = taxonomy.categories.find(
  ({ id }) => id === coreHardwareId,
).modalities;
const taxonomyByTicker = new Map(
  taxonomy.tickers.map((entry) => [entry.ticker, entry]),
);
const enabledStocks = stocks.filter(({ enabled }) => enabled);

function FitBoardCamera() {
  const bounds = useBounds();
  const controls = useThree((state) => state.controls);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);

  // Canvas updates can replace the size object even when the dimensions match.
  useEffect(() => {
    if (controls && width > 0 && height > 0) {
      bounds.refresh().clip();
      controls.maxDistance = bounds.getSize().distance * 1.1;
      bounds.reset();
    }
  }, [bounds, controls, width, height]);

  return null;
}

export function matchesIndustrySelection(symbol, { categoryId, modality }) {
  if (!categoryId) return true;

  const entry = taxonomyByTicker.get(symbol);
  return Boolean(
    entry &&
    (entry.primaryCategory === categoryId ||
      entry.secondaryCategories.includes(categoryId)) &&
    (!modality || entry.modality === modality),
  );
}

export function ImmersiveExplorer({
  selection: controlledSelection,
  onSelectionChange,
  stocks: availableStocks = enabledStocks,
  showStockList = true,
} = {}) {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [localSelection, setLocalSelection] = useState({
    categoryId: "",
    modality: "",
  });
  const selection = controlledSelection ?? localSelection;
  const { categoryId, modality = "" } = selection;
  const setSelection = (nextSelection) => {
    if (onSelectionChange) {
      onSelectionChange(nextSelection);
    } else {
      setLocalSelection(nextSelection);
    }
  };
  const matchingStocks = availableStocks.filter(({ symbol }) =>
    matchesIndustrySelection(symbol, selection),
  );

  return (
    <div className={styles.explorer}>
      <div
        className={styles.viewer}
        role="region"
        aria-label="Quantum Pulse 3D board"
      >
        <CanvasErrorBoundary>
          <Canvas
            camera={{ position: [6, 6, 15], fov: 38 }}
            gl={{ toneMapping: THREE.ACESFilmicToneMapping }}
            // gl={{ toneMapping: THREE.AgXToneMapping }}
            dpr={[1, 1.75]}
            // Page scrolling moves the canvas without changing its dimensions.
            resize={{ scroll: false }}
            fallback={
              <p className={styles.viewerMessage}>WebGL is unavailable.</p>
            }
          >
            <color attach="background" args={["#111d31"]} />
            <OrbitControls
              makeDefault
              enablePan={false}
              maxPolarAngle={Math.PI / 2}
              minDistance={5}
              onStart={() => setHasInteracted(true)}
            />
            <Suspense
              fallback={
                <Html center>
                  <span className={styles.loading}>Loading 3D board…</span>
                </Html>
              }
            >
              <Lightroom4 />
              <Bounds margin={0.9}>
                <QuantumPulse onSelect={setSelection} selection={selection} />
                <FitBoardCamera />
              </Bounds>
            </Suspense>
          </Canvas>
          {!hasInteracted && (
            <div
              className={styles.gestureHint}
              role="img"
              aria-label="Drag to rotate. Scroll or pinch to zoom."
            >
              <span aria-hidden="true">↻</span>
              <span aria-hidden="true">↔</span>
            </div>
          )}
        </CanvasErrorBoundary>
      </div>

      <section
        className={styles.panel}
        aria-labelledby="immersive-stocks-title"
      >
        <h2 id="immersive-stocks-title">Filter by industry sector</h2>
        <label className={styles.field}>
          Industry segment
          <select
            value={categoryId}
            onChange={(event) =>
              setSelection({ categoryId: event.target.value, modality: "" })
            }
          >
            <option value="">All segments</option>
            {taxonomy.categories.map(({ id, shortName }) => (
              <option key={id} value={id}>
                {shortName}
              </option>
            ))}
          </select>
        </label>
        {categoryId === coreHardwareId && (
          <label className={styles.field}>
            QPU technology
            <select
              value={modality}
              onChange={(event) =>
                setSelection({ categoryId, modality: event.target.value })
              }
            >
              <option value="">All technologies</option>
              {coreModalities.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        )}
        <p className={styles.results} role="status">
          {matchingStocks.length === 0
            ? "No stocks in the watchlist match this selection."
            : `${matchingStocks.length} ${matchingStocks.length === 1 ? "stock" : "stocks"}`}
        </p>
        {matchingStocks.length > 0 && (
          <SegmentPulse symbols={matchingStocks.map(({ symbol }) => symbol)} />
        )}
        {showStockList && (
          <ul className={styles.stocks}>
            {matchingStocks.map(({ symbol, name }) => (
              <li key={symbol}>
                <strong>{symbol}</strong>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
