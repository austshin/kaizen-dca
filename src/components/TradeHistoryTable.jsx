import { formatTableDate, formatUSD, formatCrypto, pctColor } from '../lib/utils/formatters';

/**
 * TradeHistoryTable - Scrollable trade history showing each DCA purchase
 */
export default function TradeHistoryTable({ purchases, symbol }) {
  if (!purchases || purchases.length === 0) return null;

  const containerStyles = {
    background: 'rgba(255, 255, 255, 0.02)',
    backdropFilter: 'blur(40px)',
    WebkitBackdropFilter: 'blur(40px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 20,
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.03)',
  };

  const headerContainerStyles = {
    padding: '18px 20px 14px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const titleStyles = {
    fontSize: 14,
    fontWeight: 600,
    color: '#fff',
    fontFamily: "'Inter', -apple-system, sans-serif",
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  };

  const countStyles = {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const tableContainerStyles = {
    maxHeight: 320,
    overflowY: 'auto',
    position: 'relative',
  };

  const tableStyles = {
    width: '100%',
    borderCollapse: 'collapse',
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const thStyles = {
    position: 'sticky',
    top: 0,
    background: 'rgba(15, 15, 20, 0.98)',
    backdropFilter: 'blur(20px)',
    padding: '12px 16px',
    fontSize: 10,
    fontWeight: 600,
    color: 'rgba(255, 255, 255, 0.4)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    textAlign: 'left',
    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
    zIndex: 1,
  };

  const tdStyles = (isEven) => ({
    padding: '12px 16px',
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    background: isEven ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
    fontFamily: "'JetBrains Mono', monospace",
  });

  const actionBadgeStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '4px 8px',
    background: 'rgba(0, 216, 151, 0.1)',
    border: '1px solid rgba(0, 216, 151, 0.2)',
    borderRadius: 6,
    fontSize: 11,
    fontWeight: 600,
    color: '#00D897',
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const fadeBottomStyles = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    background: 'linear-gradient(transparent, rgba(10, 10, 15, 0.9))',
    pointerEvents: 'none',
  };

  return (
    <div style={containerStyles}>
      <div style={headerContainerStyles}>
        <div style={titleStyles}>
          <span style={{ fontSize: 16 }}>📋</span>
          Trade History
        </div>
        <div style={countStyles}>{purchases.length} purchases</div>
      </div>

      <div style={tableContainerStyles}>
        <table style={tableStyles}>
          <thead>
            <tr>
              <th style={thStyles}>Date</th>
              <th style={thStyles}>Action</th>
              <th style={thStyles}>Price</th>
              <th style={thStyles}>Amount</th>
              <th style={thStyles}>Total Invested</th>
              <th style={thStyles}>Portfolio Value</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((purchase, index) => {
              const isEven = index % 2 === 0;
              const isProfit = purchase.portfolioValue >= purchase.totalInvested;

              return (
                <tr key={purchase.date}>
                  <td style={{ ...tdStyles(isEven), fontFamily: "'Inter', -apple-system, sans-serif" }}>
                    {formatTableDate(purchase.date)}
                  </td>
                  <td style={tdStyles(isEven)}>
                    <span style={actionBadgeStyles}>
                      <span>↓</span>
                      Buy
                    </span>
                  </td>
                  <td style={tdStyles(isEven)}>{formatUSD(purchase.price)}</td>
                  <td style={tdStyles(isEven)}>
                    {formatCrypto(purchase.coinsBought, symbol)}
                  </td>
                  <td style={tdStyles(isEven)}>{formatUSD(purchase.totalInvested)}</td>
                  <td style={{ ...tdStyles(isEven), color: pctColor(isProfit ? 1 : -1), fontWeight: 600 }}>
                    {formatUSD(purchase.portfolioValue)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {purchases.length > 5 && <div style={fadeBottomStyles} />}
      </div>
    </div>
  );
}
