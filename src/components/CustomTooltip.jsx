import { formatFullDate, formatUSD, pctColor } from '../lib/utils/formatters';

/**
 * CustomTooltip - Glass tooltip styling for charts
 */
export default function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;

  const d = payload[0]?.payload;
  if (!d) return null;

  const gainLoss = d.value - d.invested;
  const gainLossPct = d.invested > 0 ? ((d.value - d.invested) / d.invested) * 100 : 0;

  const containerStyles = {
    background: 'rgba(26, 27, 35, 0.95)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: '14px 18px',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
    minWidth: 160,
  };

  const dateStyles = {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 10,
    fontFamily: "'Inter', -apple-system, sans-serif",
    letterSpacing: '0.02em',
  };

  const rowStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  };

  const labelStyles = {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const valueStyles = (color) => ({
    fontSize: 13,
    color: color,
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 500,
  });

  return (
    <div style={containerStyles}>
      <div style={dateStyles}>{formatFullDate(d.date)}</div>

      <div style={rowStyles}>
        <span style={labelStyles}>Portfolio</span>
        <span style={valueStyles('#00D897')}>{formatUSD(d.value)}</span>
      </div>

      <div style={rowStyles}>
        <span style={labelStyles}>Invested</span>
        <span style={valueStyles('rgba(255, 255, 255, 0.7)')}>{formatUSD(d.invested)}</span>
      </div>

      <div style={rowStyles}>
        <span style={labelStyles}>Price</span>
        <span style={valueStyles('#627EEA')}>{formatUSD(d.price)}</span>
      </div>

      <div
        style={{
          marginTop: 8,
          paddingTop: 8,
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={rowStyles}>
          <span style={labelStyles}>Gain/Loss</span>
          <span style={valueStyles(pctColor(gainLoss))}>
            {gainLoss >= 0 ? '+' : ''}{formatUSD(gainLoss)} ({gainLossPct >= 0 ? '+' : ''}{gainLossPct.toFixed(1)}%)
          </span>
        </div>
      </div>
    </div>
  );
}
