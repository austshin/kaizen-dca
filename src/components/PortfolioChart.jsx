import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { formatDate, formatUSD } from '../lib/utils/formatters';
import CustomTooltip from './CustomTooltip';

/**
 * PortfolioChart - Recharts area chart wrapper with glass container and gradient
 */
export default function PortfolioChart({ data, coinColor = '#00D897' }) {
  if (!data || data.length === 0) return null;

  const containerStyles = {
    background: 'rgba(255, 255, 255, 0.02)',
    backdropFilter: 'blur(40px)',
    WebkitBackdropFilter: 'blur(40px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 20,
    padding: '24px 16px 16px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.03)',
  };

  const headerStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    padding: '0 8px',
  };

  const titleStyles = {
    fontSize: 14,
    fontWeight: 600,
    color: '#fff',
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const legendStyles = {
    display: 'flex',
    gap: 16,
  };

  const legendItemStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  };

  const legendDotStyles = (color, dashed = false) => ({
    width: 14,
    height: 3,
    borderRadius: 2,
    background: dashed ? 'transparent' : color,
    border: dashed ? `1px dashed ${color}` : 'none',
  });

  const legendLabelStyles = {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
        <div style={titleStyles}>Portfolio Growth</div>
        <div style={legendStyles}>
          <div style={legendItemStyles}>
            <div style={legendDotStyles('#00D897')} />
            <span style={legendLabelStyles}>Value</span>
          </div>
          <div style={legendItemStyles}>
            <div style={legendDotStyles('rgba(138, 143, 152, 0.5)', true)} />
            <span style={legendLabelStyles}>Invested</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
          <defs>
            <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D897" stopOpacity={0.25} />
              <stop offset="50%" stopColor="#00D897" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#00D897" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="investedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8A8F98" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#8A8F98" stopOpacity={0} />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            tick={{ fontSize: 10, fill: 'rgba(255, 255, 255, 0.3)' }}
            axisLine={false}
            tickLine={false}
            minTickGap={60}
          />

          <YAxis
            tickFormatter={formatUSD}
            tick={{ fontSize: 10, fill: 'rgba(255, 255, 255, 0.3)' }}
            axisLine={false}
            tickLine={false}
            width={55}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: 'rgba(255, 255, 255, 0.1)',
              strokeWidth: 1,
              strokeDasharray: '4 4',
            }}
          />

          <Area
            type="monotone"
            dataKey="invested"
            stroke="rgba(138, 143, 152, 0.4)"
            strokeWidth={1.5}
            fill="url(#investedGradient)"
            dot={false}
            strokeDasharray="4 4"
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#00D897"
            strokeWidth={2}
            fill="url(#valueGradient)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
