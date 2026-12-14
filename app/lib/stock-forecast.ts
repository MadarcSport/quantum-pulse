export function calculateStockWeather(cmfSpread: number, mfVelocity: number) {
  if (cmfSpread > 0.02 && mfVelocity > 15) {
    return { weather: "sunny", headline: "Strengthening money flow" } as const;
  }

  if (cmfSpread < -0.02 && mfVelocity < -15) {
    return { weather: "rainy", headline: "Weakening money flow" } as const;
  }

  return { weather: "cloudy", headline: "Mixed money flow" } as const;
}
