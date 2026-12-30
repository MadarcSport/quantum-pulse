import { StockSkeleton } from "./stock-skeleton";

export default function LoadingStocks() {
  return (
    <main style={{ maxWidth: 1120, margin: "auto", padding: "32px 20px", color: "#e2e8f0" }}>
      <h1>Quantum Stocks</h1>
      <StockSkeleton />
    </main>
  );
}
