import { DEFAULT_PRICES } from '../constants';

// CoinGecko Pro API configuration
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;
const BASE_URL = API_KEY
  ? 'https://pro-api.coingecko.com/api/v3'
  : 'https://api.coingecko.com/api/v3';

/**
 * Get headers for API requests
 */
function getHeaders() {
  const headers = {
    'Accept': 'application/json',
  };
  if (API_KEY) {
    headers['x-cg-pro-api-key'] = API_KEY;
  }
  return headers;
}

/**
 * Fetch historical price data from CoinGecko API
 * @param {string} coinId - CoinGecko coin ID (e.g., 'bitcoin')
 * @param {number} lookbackDays - Number of days to look back (used if no custom dates)
 * @param {string} startDate - Optional start date (YYYY-MM-DD)
 * @param {string} endDate - Optional end date (YYYY-MM-DD)
 * @returns {Promise<{data: Array<[number, number]>, isSynthetic: boolean, error: string|null}>}
 */
export async function fetchPriceData(coinId, lookbackDays, startDate = null, endDate = null) {
  try {
    let from, to;

    if (startDate && endDate) {
      // Use custom date range
      from = new Date(startDate);
      to = new Date(endDate);
      // Set to end of day for end date
      to.setHours(23, 59, 59, 999);
    } else {
      // Use lookback days from today
      to = new Date();
      from = new Date(to.getTime() - lookbackDays * 24 * 60 * 60 * 1000);
    }

    const response = await fetch(
      `${BASE_URL}/coins/${coinId}/market_chart/range?vs_currency=usd&from=${Math.floor(from.getTime() / 1000)}&to=${Math.floor(to.getTime() / 1000)}`,
      { headers: getHeaders() }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.prices || data.prices.length === 0) {
      throw new Error('No price data returned');
    }

    // Sample to daily data points
    const daily = sampleToDaily(data.prices);

    return {
      data: daily,
      isSynthetic: false,
      error: null,
    };
  } catch (err) {
    // Generate synthetic data as fallback
    const days = startDate && endDate
      ? Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))
      : lookbackDays;
    const syntheticData = generateSyntheticData(coinId, days, startDate);

    return {
      data: syntheticData,
      isSynthetic: true,
      error: 'Using simulated data — CoinGecko API unavailable',
    };
  }
}

/**
 * Sample price data to daily intervals
 * @param {Array<[number, number]>} prices - Raw price data from API
 * @returns {Array<[number, number]>} Daily sampled data
 */
function sampleToDaily(prices) {
  const daily = [];
  let lastDay = -1;

  for (const [ts, price] of prices) {
    const day = Math.floor(ts / 86400000);
    if (day !== lastDay) {
      daily.push([ts, price]);
      lastDay = day;
    }
  }

  return daily;
}

/**
 * Generate synthetic price data for fallback/demo purposes
 * @param {string} coinId - CoinGecko coin ID
 * @param {number} lookbackDays - Number of days to generate
 * @param {string} startDate - Optional start date
 * @returns {Array<[number, number]>} Synthetic price data
 */
export function generateSyntheticData(coinId, lookbackDays, startDate = null) {
  const points = [];
  const endTime = startDate
    ? new Date(startDate).getTime() + lookbackDays * 86400000
    : Date.now();
  let price = DEFAULT_PRICES[coinId] || 50;

  const volatility = 0.04;
  const drift = -0.48;

  for (let i = lookbackDays; i >= 0; i--) {
    const ts = endTime - i * 86400000;
    price *= 1 + (Math.random() + drift) * volatility;
    price = Math.max(price, 0.01);
    points.push([ts, price]);
  }

  return points;
}

/**
 * Get current price for a coin
 * @param {string} coinId - CoinGecko coin ID
 * @returns {Promise<{price: number, error: string|null}>}
 */
export async function getCurrentPrice(coinId) {
  try {
    const response = await fetch(
      `${BASE_URL}/simple/price?ids=${coinId}&vs_currencies=usd`,
      { headers: getHeaders() }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const price = data[coinId]?.usd;

    if (!price) {
      throw new Error('Price not found');
    }

    return { price, error: null };
  } catch (err) {
    return {
      price: DEFAULT_PRICES[coinId] || 0,
      error: err.message,
    };
  }
}
