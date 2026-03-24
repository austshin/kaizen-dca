import { useMemo } from 'react';
import { formatUSD, pctColor } from '../lib/utils/formatters';
import { calculateLumpSum } from '../lib/utils/dca';

/**
 * LumpSumComparison - DCA vs Lump Sum comparison with glass cards
 */
export default function LumpSumComparison({ result }) {
  const lumpSum = useMemo(() => calculateLumpSum(result), [result]);

  if (!result || !lumpSum) return null;

  const containerStyles = {
    background: 'rgba(255, 255, 255, 0.02)',
    backdropFilter: 'blur(40px)',
    WebkitBackdropFilter: 'blur(40px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 20,
    padding: 24,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.03)',
  };

  const headerStyles = {
    fontSize: 14,
    fontWeight: 700,
    color: '#fff',
    marginBottom: 18,
    fontFamily: "'Inter', -apple-system, sans-serif",
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  };

  const cardsContainerStyles = {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
  };

  const cardStyles = (isWinner) => ({
    flex: 1,
    minWidth: 160,
    padding: 18,
    background: isWinner ? 'rgba(0, 216, 151, 0.08)' : 'rgba(255, 255, 255, 0.02)',
    border: `1px solid ${isWinner ? 'rgba(0, 216, 151, 0.25)' : 'rgba(255, 255, 255, 0.06)'}`,
    borderRadius: 14,
    transition: 'all 0.2s ease',
    position: 'relative',
    overflow: 'hidden',
  });

  const winnerBadgeStyles = {
    position: 'absolute',
    top: 10,
    right: 10,
    background: 'rgba(0, 216, 151, 0.2)',
    border: '1px solid rgba(0, 216, 151, 0.3)',
    borderRadius: 6,
    padding: '3px 8px',
    fontSize: 10,
    fontWeight: 700,
    color: '#00D897',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  };

  const labelStyles = {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 8,
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const valueStyles = (isWinner) => ({
    fontSize: 22,
    fontWeight: 700,
    color: isWinner ? '#00D897' : '#fff',
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '-0.02em',
  });

  const returnStyles = (value) => ({
    fontSize: 13,
    color: pctColor(value),
    marginTop: 6,
    fontFamily: "'JetBrains Mono', monospace",
  });

  const summaryStyles = {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 16,
    fontFamily: "'Inter', -apple-system, sans-serif",
    lineHeight: 1.6,
    padding: '14px 16px',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: 10,
    border: '1px solid rgba(255, 255, 255, 0.04)',
  };

  return (
    <div style={containerStyles}>
      <h4 style={headerStyles}>
        <span style={{ fontSize: 18 }}>⚔️</span>
        DCA vs. Lump Sum
      </h4>

      <div style={cardsContainerStyles}>
        {/* DCA Card */}
        <div style={cardStyles(lumpSum.dcaWins)}>
          {lumpSum.dcaWins && <div style={winnerBadgeStyles}>Winner</div>}
          <div style={labelStyles}>DCA Strategy</div>
          <div style={valueStyles(lumpSum.dcaWins)}>{formatUSD(result.finalValue)}</div>
          <div style={returnStyles(result.totalReturnPct)}>
            {result.totalReturnPct >= 0 ? '+' : ''}{result.totalReturnPct.toFixed(1)}%
          </div>
        </div>

        {/* Lump Sum Card */}
        <div style={cardStyles(!lumpSum.dcaWins)}>
          {!lumpSum.dcaWins && <div style={winnerBadgeStyles}>Winner</div>}
          <div style={labelStyles}>Lump Sum</div>
          <div style={valueStyles(!lumpSum.dcaWins)}>{formatUSD(lumpSum.lumpSumValue)}</div>
          <div style={returnStyles(lumpSum.lumpSumReturn)}>
            {lumpSum.lumpSumReturn >= 0 ? '+' : ''}{lumpSum.lumpSumReturn.toFixed(1)}%
          </div>
        </div>
      </div>

      <div style={summaryStyles}>
        {lumpSum.dcaWins ? (
          <>
            <strong style={{ color: '#00D897' }}>DCA outperformed</strong> by{' '}
            <strong style={{ color: '#fff' }}>{formatUSD(lumpSum.difference)}</strong> — averaging
            into volatility worked in your favor.
          </>
        ) : (
          <>
            <strong style={{ color: '#00D897' }}>Lump sum outperformed</strong> by{' '}
            <strong style={{ color: '#fff' }}>{formatUSD(lumpSum.difference)}</strong> — the
            uptrend favored early full exposure.
          </>
        )}
      </div>
    </div>
  );
}
