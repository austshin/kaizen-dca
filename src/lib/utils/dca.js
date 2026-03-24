/**
 * Simulate a Dollar-Cost Averaging (DCA) strategy
 * @param {Array<[number, number]>} priceData - Array of [timestamp, price] tuples
 * @param {number} amount - USD amount to invest each period
 * @param {number} frequencyDays - Days between each purchase
 * @returns {Object|null} DCA simulation results or null if no data
 */
export function simulateDCA(priceData, amount, frequencyDays) {
  if (!priceData || priceData.length === 0) return null;

  let totalInvested = 0;
  let totalCoins = 0;
  let nextBuyIndex = 0;
  const chartData = [];
  const purchases = [];

  for (let i = 0; i < priceData.length; i++) {
    const [timestamp, price] = priceData[i];

    if (i === nextBuyIndex) {
      const coinsBought = amount / price;
      totalCoins += coinsBought;
      totalInvested += amount;
      nextBuyIndex += frequencyDays;

      // Record purchase with portfolio value at time of purchase
      const portfolioValueAtPurchase = totalCoins * price;
      purchases.push({
        date: timestamp,
        price,
        amount,
        coinsBought,
        totalInvested,
        portfolioValue: portfolioValueAtPurchase,
        totalCoins,
      });
    }

    const currentValue = totalCoins * price;
    chartData.push({
      date: timestamp,
      invested: totalInvested,
      value: currentValue,
      price,
    });
  }

  const finalValue = totalCoins * priceData[priceData.length - 1][1];
  const totalReturn = finalValue - totalInvested;
  const totalReturnPct = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0;
  const avgCost = totalInvested / (totalCoins || 1);
  const currentPrice = priceData[priceData.length - 1][1];

  return {
    chartData,
    purchases,
    totalInvested,
    finalValue,
    totalReturn,
    totalReturnPct,
    totalCoins,
    avgCost,
    currentPrice,
    numPurchases: purchases.length,
    startDate: priceData[0][0],
    endDate: priceData[priceData.length - 1][0],
  };
}

/**
 * Calculate lump sum investment results for comparison
 * @param {Object} dcaResult - Result from simulateDCA
 * @returns {Object} Lump sum comparison data
 */
export function calculateLumpSum(dcaResult) {
  if (!dcaResult || !dcaResult.chartData || dcaResult.chartData.length === 0) {
    return null;
  }

  const firstPrice = dcaResult.chartData[0]?.price || 1;
  const lastPrice = dcaResult.currentPrice;
  const lumpSumCoins = dcaResult.totalInvested / firstPrice;
  const lumpSumValue = lumpSumCoins * lastPrice;
  const lumpSumReturn = ((lumpSumValue - dcaResult.totalInvested) / dcaResult.totalInvested) * 100;
  const dcaWins = dcaResult.finalValue > lumpSumValue;
  const difference = Math.abs(dcaResult.finalValue - lumpSumValue);

  return {
    lumpSumValue,
    lumpSumReturn,
    lumpSumCoins,
    dcaWins,
    difference,
  };
}
