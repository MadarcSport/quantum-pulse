import { ImmersiveExplorer } from "./immersive-explorer";
import styles from "./immersive.module.css";

export const metadata = {
  title: "Immersive | Quantum Pulse",
  description: "Explore the quantum industry and its stocks on an interactive 3D board.",
};

export default function ImmersivePage() {
  return (
    <main className={styles.page}>
      <h1>Immersive</h1>
      <p className={styles.instructions}>
        Drag to rotate, scroll or pinch to zoom, and select a component to see matching stocks.
      </p>
      <ImmersiveExplorer />
    </main>
  );
}
