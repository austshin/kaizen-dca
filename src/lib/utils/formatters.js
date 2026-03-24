/**
 * Format a number as USD currency with compact notation for large values
 * @param {number} n - The number to format
 * @returns {string} Formatted currency string
 */
export function formatUSD(n) {
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(2)}K`;
  return `$${n.toFixed(2)}`;
}

/**
 * Format a timestamp to short month/year format
 * @param {number} ts - Unix timestamp in milliseconds
 * @returns {string} Formatted date (e.g., "Jan '24")
 */
export function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}

/**
 * Format a timestamp to full date format
 * @param {number} ts - Unix timestamp in milliseconds
 * @returns {string} Formatted date (e.g., "Jan 15, 2024")
 */
export function formatFullDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/**
 * Format a timestamp to table-friendly format
 * @param {number} ts - Unix timestamp in milliseconds
 * @returns {string} Formatted date (e.g., "Jan 15, 2024")
 */
export function formatTableDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/**
 * Get color based on positive/negative value
 * @param {number} v - The value to check
 * @returns {string} CSS color string (green for positive, red for negative)
 */
export function pctColor(v) {
  return v >= 0 ? "#00D897" : "#FF4D6A";
}

/**
 * Format a number with sign prefix
 * @param {number} n - The number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted number with +/- prefix
 */
export function formatWithSign(n, decimals = 1) {
  const prefix = n >= 0 ? "+" : "";
  return `${prefix}${n.toFixed(decimals)}`;
}

/**
 * Format cryptocurrency amount with appropriate precision
 * @param {number} amount - The amount of coins
 * @param {string} symbol - The coin symbol
 * @returns {string} Formatted coin amount
 */
export function formatCrypto(amount, symbol) {
  if (amount >= 1000) {
    return `${amount.toFixed(2)} ${symbol}`;
  } else if (amount >= 1) {
    return `${amount.toFixed(4)} ${symbol}`;
  } else if (amount >= 0.0001) {
    return `${amount.toFixed(6)} ${symbol}`;
  }
  return `${amount.toFixed(8)} ${symbol}`;
}
