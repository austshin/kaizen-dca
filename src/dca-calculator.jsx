import { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Utils & Data
import { COINS, FREQUENCIES, PRESETS } from './lib/constants';
import { formatUSD, formatDate, formatFullDate, pctColor, formatCrypto } from './lib/utils/formatters';
import { simulateDCA } from './lib/utils/dca';
import { fetchPriceData } from './lib/api/coingecko';

// Styles
import './styles/tokens.css';

// Logo
import Logo from './assets/logo.svg';

// Components
import DatePicker from './components/DatePicker';

export default function KaizenDCA() {
  const [selectedCoin, setSelectedCoin] = useState(COINS[0]);
  const [amount, setAmount] = useState(100);
  const [frequency, setFrequency] = useState(7);
  const [lookback, setLookback] = useState(365);
  const [priceData, setPriceData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ctaEmail, setCtaEmail] = useState('');
  const [coinDropdownOpen, setCoinDropdownOpen] = useState(false);
  const [coinSearch, setCoinSearch] = useState('');
  const [isCustomDate, setIsCustomDate] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Calculate effective lookback days from custom dates or preset
  const effectiveLookback = useMemo(() => {
    if (isCustomDate && customStartDate && customEndDate) {
      const start = new Date(customStartDate);
      const end = new Date(customEndDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      return Math.max(1, days);
    }
    return lookback;
  }, [isCustomDate, customStartDate, customEndDate, lookback]);

  // Filter coins based on search
  const filteredCoins = useMemo(() => {
    if (!coinSearch.trim()) return COINS;
    const search = coinSearch.toLowerCase();
    return COINS.filter(c =>
      c.name.toLowerCase().includes(search) ||
      c.symbol.toLowerCase().includes(search)
    );
  }, [coinSearch]);

  useEffect(() => {
    let cancelled = false;
    async function loadPrices() {
      setLoading(true);
      setError(null);

      // Pass custom dates if in custom mode, otherwise use lookback
      const startDateParam = isCustomDate && customStartDate ? customStartDate : null;
      const endDateParam = isCustomDate && customEndDate ? customEndDate : null;

      const { data, isSynthetic, error: fetchError } = await fetchPriceData(
        selectedCoin.id,
        effectiveLookback,
        startDateParam,
        endDateParam
      );

      if (!cancelled) {
        setPriceData(data);
        if (isSynthetic && fetchError) setError(fetchError);
        setLoading(false);
      }
    }
    loadPrices();
    return () => { cancelled = true; };
  }, [selectedCoin, effectiveLookback, isCustomDate, customStartDate, customEndDate]);

  const result = useMemo(() => {
    if (!priceData) return null;
    return simulateDCA(priceData, amount, frequency);
  }, [priceData, amount, frequency]);

  const getFrequencyLabel = () => {
    const freq = FREQUENCIES.find((f) => f.value === frequency);
    return freq?.label.toLowerCase() || `${frequency} days`;
  };

  const getLookbackLabel = () => {
    if (isCustomDate && customStartDate && customEndDate) {
      return `${effectiveLookback} days`;
    }
    const preset = PRESETS.find((p) => p.days === lookback);
    return preset?.label || `${lookback}d`;
  };

  // Fey color helper
  const feyPctColor = (v) => (v >= 0 ? '#4ADE80' : '#F87171');

  return (
    <div style={{
      minHeight: '100vh',
      background: '#121214',
      color: '#F5F5F4',
      fontFamily: '"SF Pro Display", "Inter", -apple-system, sans-serif',
      position: 'relative',
    }}>
      {/* Mesh gradient background */}
      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}>
        {/* Top right - green/teal */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '60%',
          height: '60%',
          background: 'radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 60%)',
          filter: 'blur(100px)',
        }} />
        {/* Top left - blue */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          left: '-15%',
          width: '50%',
          height: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 60%)',
          filter: 'blur(100px)',
        }} />
        {/* Center - purple */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '20%',
          width: '40%',
          height: '40%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 60%)',
          filter: 'blur(120px)',
        }} />
        {/* Bottom right - cyan */}
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          right: '10%',
          width: '45%',
          height: '45%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.04) 0%, transparent 60%)',
          filter: 'blur(100px)',
        }} />
        {/* Bottom left - pink/magenta */}
        <div style={{
          position: 'absolute',
          bottom: '5%',
          left: '-10%',
          width: '40%',
          height: '40%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.03) 0%, transparent 60%)',
          filter: 'blur(100px)',
        }} />
      </div>

      <div className="main-container" style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px', position: 'relative' }}>

        {/* Header */}
        <header style={{ marginBottom: 48 }}>
          <img src={Logo} alt="Kaizen" style={{ height: 24, marginBottom: 24, opacity: 0.9 }} />
          <h1 style={{
            fontSize: 32,
            fontWeight: 500,
            margin: 0,
            color: '#F5F5F4',
            letterSpacing: '-0.02em',
          }}>
            DCA Strategy
          </h1>
          <p style={{
            fontSize: 14,
            color: '#78716C',
            marginTop: 8,
          }}>
            See what your portfolio would be worth if you'd been dollar-cost averaging.
          </p>
        </header>

        {/* Controls */}
        <div className="controls-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 16,
          marginBottom: 40,
        }}>
          {/* Coin Selector */}
          <div>
            <label style={{
              fontSize: 10,
              color: '#78716C',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: 8,
            }}>Asset</label>
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setCoinDropdownOpen(!coinDropdownOpen)}
                style={{
                  width: '100%',
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 8,
                  padding: '12px 16px',
                  color: '#F5F5F4',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: selectedCoin.color }} />
                  {selectedCoin.symbol}
                  <span style={{ color: '#78716C', fontWeight: 400 }}>{selectedCoin.name}</span>
                </span>
                <span style={{ color: '#78716C', fontSize: 10 }}>▼</span>
              </button>
              {coinDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  zIndex: 50,
                  background: '#1a1a1c',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 8,
                  marginTop: 4,
                  overflow: 'hidden',
                }}>
                  {/* Search Input */}
                  <div style={{
                    padding: '8px 12px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                  }}>
                    <input
                      type="text"
                      placeholder="Search 250+ tokens..."
                      value={coinSearch}
                      onChange={(e) => setCoinSearch(e.target.value)}
                      autoFocus
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 6,
                        padding: '8px 12px',
                        color: '#F5F5F4',
                        fontSize: 13,
                        outline: 'none',
                        fontFamily: 'inherit',
                      }}
                    />
                  </div>
                  {/* Coin List */}
                  <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                    {filteredCoins.length === 0 ? (
                      <div style={{
                        padding: '16px',
                        textAlign: 'center',
                        color: '#78716C',
                        fontSize: 13,
                      }}>
                        No tokens found
                      </div>
                    ) : (
                      filteredCoins.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setSelectedCoin(c);
                            setCoinDropdownOpen(false);
                            setCoinSearch('');
                          }}
                          style={{
                            width: '100%',
                            background: c.id === selectedCoin.id ? 'rgba(255,255,255,0.04)' : 'transparent',
                            border: 'none',
                            padding: '10px 16px',
                            color: '#F5F5F4',
                            fontSize: 14,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontFamily: 'inherit',
                            borderBottom: '1px solid rgba(255,255,255,0.03)',
                          }}
                        >
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.color }} />
                          <span style={{ fontWeight: 500 }}>{c.symbol}</span>
                          <span style={{ color: '#78716C' }}>{c.name}</span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <label style={{
              fontSize: 10,
              color: '#78716C',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: 8,
            }}>Amount</label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#78716C',
                fontSize: 14,
                fontFamily: '"SF Mono", "JetBrains Mono", monospace',
              }}>$</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Math.max(1, Number(e.target.value)))}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 8,
                  padding: '12px 16px 12px 32px',
                  color: '#F5F5F4',
                  fontSize: 14,
                  fontWeight: 500,
                  fontFamily: '"SF Mono", "JetBrains Mono", monospace',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Frequency */}
          <div>
            <label style={{
              fontSize: 10,
              color: '#78716C',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: 8,
            }}>Frequency</label>
            <div className="frequency-buttons" style={{ display: 'flex', gap: 4 }}>
              {FREQUENCIES.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFrequency(f.value)}
                  style={{
                    flex: 1,
                    background: frequency === f.value ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.2)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 8,
                    padding: '10px 4px',
                    color: frequency === f.value ? '#F5F5F4' : '#78716C',
                    fontSize: 11,
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lookback */}
          <div>
            <label style={{
              fontSize: 10,
              color: '#78716C',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: 8,
            }}>Lookback</label>
            <div className="lookback-buttons" style={{ display: 'flex', gap: 4 }}>
              {PRESETS.map((p) => (
                <button
                  key={p.days}
                  onClick={() => { setLookback(p.days); setIsCustomDate(false); }}
                  style={{
                    flex: 1,
                    background: !isCustomDate && lookback === p.days ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.2)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 8,
                    padding: '10px 4px',
                    color: !isCustomDate && lookback === p.days ? '#F5F5F4' : '#78716C',
                    fontSize: 11,
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {p.label}
                </button>
              ))}
              <button
                onClick={() => setIsCustomDate(!isCustomDate)}
                style={{
                  flex: 1,
                  background: isCustomDate ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 8,
                  padding: '10px 4px',
                  color: isCustomDate ? '#F5F5F4' : '#78716C',
                  fontSize: 11,
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'all 0.15s ease',
                }}
              >
                Custom
              </button>
            </div>
          </div>
        </div>

        {/* Custom Date Range */}
        {isCustomDate && (
          <div className="date-picker-row" style={{
            display: 'flex',
            gap: 12,
            marginBottom: 32,
            marginTop: -16,
          }}>
            <DatePicker
              label="Start Date"
              value={customStartDate}
              onChange={setCustomStartDate}
              maxDate={customEndDate || new Date().toISOString().split('T')[0]}
            />
            <DatePicker
              label="End Date"
              value={customEndDate}
              onChange={setCustomEndDate}
              minDate={customStartDate}
              maxDate={new Date().toISOString().split('T')[0]}
            />
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: 48, color: '#78716C' }}>
            <div style={{
              width: 24,
              height: 24,
              border: '2px solid rgba(255,255,255,0.1)',
              borderTopColor: '#A8A29E',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              margin: '0 auto 12px',
            }} />
            Loading {selectedCoin.name} data...
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{
            background: 'rgba(248, 113, 113, 0.1)',
            border: '1px solid rgba(248, 113, 113, 0.2)',
            borderRadius: 8,
            padding: '10px 16px',
            fontSize: 12,
            color: '#F87171',
            marginBottom: 24,
          }}>
            {error}
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <>
            {/* Current Asset Price */}
            <div style={{ marginBottom: 24 }}>
              <div style={{
                fontSize: 10,
                color: '#78716C',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 8,
              }}>{selectedCoin.symbol} Price</div>
              <div style={{
                fontSize: 28,
                fontWeight: 500,
                fontFamily: '"SF Mono", "JetBrains Mono", monospace',
                letterSpacing: '-0.02em',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}>
                <span style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: selectedCoin.color,
                }} />
                <span style={{ color: '#F5F5F4' }}>
                  {formatUSD(result.currentPrice)}
                </span>
              </div>
            </div>

            {/* Hero Portfolio Value */}
            <div style={{ marginBottom: 32 }}>
              <div style={{
                fontSize: 10,
                color: '#78716C',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 8,
              }}>Portfolio Value</div>
              <div className="hero-value" style={{
                fontSize: 42,
                fontWeight: 500,
                fontFamily: '"SF Mono", "JetBrains Mono", monospace',
                letterSpacing: '-0.02em',
              }}>
                <span style={{ color: '#F5F5F4' }}>
                  ${Math.floor(result.finalValue).toLocaleString()}
                </span>
                <span style={{ color: '#78716C' }}>
                  .{(result.finalValue % 1).toFixed(2).slice(2)}
                </span>
              </div>
              <div style={{
                fontSize: 14,
                color: feyPctColor(result.totalReturnPct),
                marginTop: 4,
                fontFamily: '"SF Mono", "JetBrains Mono", monospace',
              }}>
                {result.totalReturnPct >= 0 ? '+' : ''}{result.totalReturnPct.toFixed(2)}%
                <span style={{ color: '#78716C', marginLeft: 8 }}>
                  ({result.totalReturn >= 0 ? '+' : ''}{formatUSD(result.totalReturn)})
                </span>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="stats-strip" style={{
              display: 'flex',
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 12,
              marginBottom: 32,
            }}>
              {[
                { label: 'INVESTED', value: formatUSD(result.totalInvested) },
                { label: `${selectedCoin.symbol} ACCUMULATED`, value: result.totalCoins >= 1 ? result.totalCoins.toFixed(4) : result.totalCoins.toFixed(6) },
                { label: 'AVG PRICE', value: formatUSD(result.avgCost) },
                { label: `${selectedCoin.symbol} PRICE`, value: formatUSD(result.currentPrice) },
                { label: 'RETURN', value: `${result.totalReturnPct >= 0 ? '+' : ''}${result.totalReturnPct.toFixed(2)}%`, color: feyPctColor(result.totalReturnPct) },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  style={{
                    flex: 1,
                    padding: '16px 16px',
                    borderRight: i < 4 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  }}
                >
                  <div style={{
                    fontSize: 10,
                    color: '#78716C',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: 6,
                  }}>{stat.label}</div>
                  <div style={{
                    fontSize: 16,
                    fontWeight: 500,
                    color: stat.color || '#F5F5F4',
                    fontFamily: '"SF Mono", "JetBrains Mono", monospace',
                  }}>{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 12,
              padding: '20px 16px 16px',
              marginBottom: 32,
            }}>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={result.chartData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                  <defs>
                    <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4ADE80" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#4ADE80" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    tickFormatter={formatDate}
                    tick={{ fontSize: 9, fill: '#78716C' }}
                    axisLine={false}
                    tickLine={false}
                    minTickGap={60}
                  />
                  <YAxis
                    tickFormatter={formatUSD}
                    tick={{ fontSize: 9, fill: '#78716C' }}
                    axisLine={false}
                    tickLine={false}
                    width={50}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0]?.payload;
                      if (!d) return null;
                      return (
                        <div style={{
                          background: 'rgba(26,26,28,0.95)',
                          backdropFilter: 'blur(20px)',
                          WebkitBackdropFilter: 'blur(20px)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: 8,
                          padding: '12px 16px',
                          fontSize: 12,
                        }}>
                          <div style={{ color: '#78716C', marginBottom: 8 }}>{formatFullDate(d.date)}</div>
                          <div style={{ color: '#F5F5F4', marginBottom: 4 }}>
                            Value: <span style={{ fontFamily: '"SF Mono", monospace' }}>{formatUSD(d.value)}</span>
                          </div>
                          <div style={{ color: '#78716C' }}>
                            Invested: <span style={{ fontFamily: '"SF Mono", monospace' }}>{formatUSD(d.invested)}</span>
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="invested"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth={1}
                    strokeDasharray="4 4"
                    fill="none"
                    dot={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#4ADE80"
                    strokeWidth={2}
                    fill="url(#valueGradient)"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Summary */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 12,
              padding: 24,
              marginBottom: 32,
              fontSize: 14,
              color: '#A8A29E',
              lineHeight: 1.7,
            }}>
              If you invested <span style={{ color: '#F5F5F4' }}>{formatUSD(amount)}</span> in{' '}
              <span style={{ color: '#F5F5F4' }}>{selectedCoin.name}</span>{' '}
              <span style={{ color: '#F5F5F4' }}>{getFrequencyLabel()}</span> for the past{' '}
              <span style={{ color: '#F5F5F4' }}>{getLookbackLabel()}</span>, you would have{' '}
              <span style={{ color: '#F5F5F4' }}>{formatCrypto(result.totalCoins, selectedCoin.symbol)}</span>{' '}
              worth <span style={{ color: feyPctColor(result.totalReturn) }}>{formatUSD(result.finalValue)}</span>.
            </div>

            {/* Trade History */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 12,
              marginBottom: 40,
              overflow: 'hidden',
            }}>
              <div style={{
                padding: '16px 20px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                fontSize: 11,
                color: '#78716C',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                Trade History · {result.purchases.length} purchases
              </div>
              <div className="trade-table-wrapper" style={{ maxHeight: 280, overflowY: 'auto' }}>
                <table className="trade-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      {['Date', 'Price', 'Amount', 'Value'].map((h) => (
                        <th key={h} style={{
                          padding: '10px 16px',
                          textAlign: 'left',
                          fontSize: 10,
                          color: '#78716C',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          fontWeight: 500,
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.purchases.map((p, i) => (
                      <tr key={p.date} style={{
                        borderBottom: i < result.purchases.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
                      }}>
                        <td style={{ padding: '10px 16px', color: '#A8A29E' }}>
                          {formatFullDate(p.date)}
                        </td>
                        <td style={{ padding: '10px 16px', fontFamily: '"SF Mono", monospace', color: '#F5F5F4' }}>
                          {formatUSD(p.price)}
                        </td>
                        <td style={{ padding: '10px 16px', fontFamily: '"SF Mono", monospace', color: '#A8A29E' }}>
                          {formatCrypto(p.coinsBought, selectedCoin.symbol)}
                        </td>
                        <td style={{
                          padding: '10px 16px',
                          fontFamily: '"SF Mono", monospace',
                          color: p.portfolioValue >= p.totalInvested ? '#4ADE80' : '#F87171',
                        }}>
                          {formatUSD(p.portfolioValue)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CTA */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 12,
              padding: 32,
              textAlign: 'center',
            }}>
              <h3 style={{
                fontSize: 22,
                fontWeight: 600,
                color: '#F5F5F4',
                marginBottom: 8,
              }}>Want to start trading?</h3>
              <p style={{
                fontSize: 14,
                color: '#78716C',
                marginBottom: 24,
                maxWidth: 360,
                margin: '0 auto 24px',
                lineHeight: 1.5,
              }}>
                Join Kaizen for free trading insights, educational content, and a community of 28K+ traders.
              </p>
              <div className="cta-form" style={{
                display: 'flex',
                gap: 8,
                maxWidth: 380,
                margin: '0 auto',
              }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={ctaEmail}
                  onChange={(e) => setCtaEmail(e.target.value)}
                  style={{
                    flex: 1,
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    padding: '12px 16px',
                    color: '#F5F5F4',
                    fontSize: 14,
                    outline: 'none',
                    fontFamily: 'inherit',
                  }}
                />
                <button style={{
                  background: '#F5F5F4',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 24px',
                  color: '#121214',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                }}>
                  Join Kaizen →
                </button>
              </div>
            </div>

            {/* Footer */}
            <footer style={{
              textAlign: 'center',
              marginTop: 40,
              paddingTop: 24,
              borderTop: '1px solid rgba(255,255,255,0.06)',
              fontSize: 11,
              color: '#57534E',
            }}>
              Built by Kaizen · Data from CoinGecko · Not financial advice
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
