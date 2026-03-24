// Top 25 cryptocurrency coins by market cap (excluding some stablecoins)
// Data from CoinGecko - Feb 2026
export const COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", color: "#F7931A" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", color: "#627EEA" },
  { id: "tether", symbol: "USDT", name: "Tether", color: "#26A17B" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", color: "#F3BA2F" },
  { id: "ripple", symbol: "XRP", name: "XRP", color: "#23292F" },
  { id: "usd-coin", symbol: "USDC", name: "USDC", color: "#2775CA" },
  { id: "solana", symbol: "SOL", name: "Solana", color: "#9945FF" },
  { id: "tron", symbol: "TRX", name: "TRON", color: "#FF0013" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin", color: "#C2A633" },
  { id: "cardano", symbol: "ADA", name: "Cardano", color: "#0033AD" },
  { id: "bitcoin-cash", symbol: "BCH", name: "Bitcoin Cash", color: "#8DC351" },
  { id: "leo-token", symbol: "LEO", name: "LEO Token", color: "#F7931A" },
  { id: "hyperliquid", symbol: "HYPE", name: "Hyperliquid", color: "#00FF88" },
  { id: "monero", symbol: "XMR", name: "Monero", color: "#FF6600" },
  { id: "chainlink", symbol: "LINK", name: "Chainlink", color: "#2A5ADA" },
  { id: "stellar", symbol: "XLM", name: "Stellar", color: "#14B6E7" },
  { id: "litecoin", symbol: "LTC", name: "Litecoin", color: "#345D9D" },
  { id: "zcash", symbol: "ZEC", name: "Zcash", color: "#F4B728" },
  { id: "avalanche-2", symbol: "AVAX", name: "Avalanche", color: "#E84142" },
  { id: "sui", symbol: "SUI", name: "Sui", color: "#6FBCF0" },
  { id: "shiba-inu", symbol: "SHIB", name: "Shiba Inu", color: "#FFA409" },
  { id: "hedera-hashgraph", symbol: "HBAR", name: "Hedera", color: "#3D3D3D" },
  { id: "the-open-network", symbol: "TON", name: "Toncoin", color: "#0098EA" },
  { id: "polkadot", symbol: "DOT", name: "Polkadot", color: "#E6007A" },
  { id: "uniswap", symbol: "UNI", name: "Uniswap", color: "#FF007A" },
];

// DCA frequency options
export const FREQUENCIES = [
  { value: 1, label: "Daily" },
  { value: 7, label: "Weekly" },
  { value: 14, label: "Bi-Weekly" },
  { value: 30, label: "Monthly" },
];

// Lookback period presets
export const PRESETS = [
  { label: "1Y", days: 365 },
  { label: "2Y", days: 730 },
  { label: "3Y", days: 1095 },
  { label: "4Y", days: 1460 },
];

// Default starting prices for synthetic data generation (Feb 2026)
export const DEFAULT_PRICES = {
  bitcoin: 76287,
  ethereum: 2263,
  tether: 1,
  binancecoin: 758,
  ripple: 1.59,
  "usd-coin": 1,
  solana: 99,
  tron: 0.29,
  dogecoin: 0.11,
  cardano: 0.30,
  "bitcoin-cash": 531,
  "leo-token": 8.84,
  hyperliquid: 33.25,
  monero: 383,
  chainlink: 9.66,
  stellar: 0.18,
  litecoin: 60,
  zcash: 277,
  "avalanche-2": 10,
  sui: 1.12,
  "shiba-inu": 0.0000068,
  "hedera-hashgraph": 0.091,
  "the-open-network": 1.40,
  polkadot: 1.52,
  uniswap: 3.92,
};
