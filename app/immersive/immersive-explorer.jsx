"use client";

import { Suspense, useState } from "react";
import { Bounds, Html, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import CanvasErrorBoundary from "../canva/CanvasErrorBoundary";
import Lightroom3 from "../canva/Lightroom3";
import { QuantumPulse } from "../canva/QuantumPulse";
import taxonomy from "../data/quantum-taxonomy.json";
import stocks from "../data/stocks.json";
import styles from "./immersive.module.css";

const coreHardwareId = "core-hardware";
const coreModalities = taxonomy.categories.find(
  ({ id }) => id === coreHardwareId,
).modalities;
const taxonomyByTicker = new Map(
  taxonomy.tickers.map((entry) => [entry.ticker, entry]),
);

export function ImmersiveExplorer() {
  const [selection, setSelection] = useState({ categoryId: "", modality: "" });
  const { categoryId, modality = "" } = selection;
  const matchingStocks = stocks.filter(({ symbol, enabled }) => {
    if (!enabled) return false;
    if (!categoryId) return true;

    const entry = taxonomyByTicker.get(symbol);
    return (
      entry &&
      (entry.primaryCategory === categoryId ||
        entry.secondaryCategories.includes(categoryId)) &&
      (!modality || entry.modality === modality)
    );
  });

  return (
    <div className={styles.explorer}>
      <div
        className={styles.viewer}
        role="region"
        aria-label="Quantum Pulse 3D board"
      >
        <CanvasErrorBoundary>
          <Canvas
            camera={{ position: [6, 9, 10], fov: 40 }}
            // gl={{ toneMapping: THREE.ACESFilmicToneMapping }}
            gl={{ toneMapping: THREE.NeutralToneMapping }}
            dpr={[1, 1.75]}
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
              maxDistance={22}
            />
            <Suspense
              fallback={
                <Html center>
                  <span className={styles.loading}>Loading 3D board…</span>
                </Html>
              }
            >
              <Lightroom3
                profileId="sundowner_1"
                // profileId="sundowner_1"
                environmentIntensity={2.1}
                hemisphereIntensity={2.65}
                ambientIntensity={0.82}
              />
              <Bounds fit observe margin={1.2}>
                <QuantumPulse onSelect={setSelection} selection={selection} />
              </Bounds>
            </Suspense>
          </Canvas>
        </CanvasErrorBoundary>
      </div>

      <section
        className={styles.panel}
        aria-labelledby="immersive-stocks-title"
      >
        <h2 id="immersive-stocks-title">Explore stocks</h2>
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
        <ul className={styles.stocks}>
          {matchingStocks.map(({ symbol, name }) => (
            <li key={symbol}>
              <strong>{symbol}</strong>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
