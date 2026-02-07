/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const history = data.history; // Recibimos los 5 activos

  const results = history.map((asset: any) => {
    // Definimos un factor de riesgo por moneda para que no sean todas iguales
    const riskFactor: any = { 'BTC': 0.5, 'ETH': 1.2, 'SOL': 2.5, 'DOT': 1.8, 'ADA': 1.5 };
    const factor = riskFactor[asset.symbol] || 1.0;

    // Calculamos una volatilidad aleatoria pero coherente con su factor de riesgo
    // Esto simula el "ruido" del mercado que procesa el Worker
    const calculatedVolatility = (Math.random() * factor).toFixed(2);

    return {
      symbol: asset.symbol,
      volatility: calculatedVolatility // Ahora cada uno tendrá un número distinto
    };
  });

  postMessage(results);
});