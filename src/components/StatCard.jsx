import { useState } from 'react';

/**
 * StatCard - Enhanced portfolio metric card with glass effect and hover lift
 */
export default function StatCard({ label, value, sub, accent, icon }) {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyles = {
    background: isHovered
      ? 'rgba(255, 255, 255, 0.06)'
      : 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(40px)',
    WebkitBackdropFilter: 'blur(40px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 16,
    padding: '20px 22px',
    flex: 1,
    minWidth: 140,
    transition: 'all 0.2s ease',
    transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
    boxShadow: isHovered
      ? '0 12px 32px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.05)'
      : '0 4px 16px rgba(0, 0, 0, 0.1)',
  };

  const labelStyles = {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: 8,
    fontFamily: "'Inter', -apple-system, sans-serif",
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  };

  const valueStyles = {
    fontSize: 26,
    fontWeight: 700,
    color: accent || '#fff',
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
  };

  const subStyles = {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 6,
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  return (
    <div
      style={cardStyles}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={labelStyles}>
        {icon && <span style={{ fontSize: 14 }}>{icon}</span>}
        {label}
      </div>
      <div style={valueStyles}>{value}</div>
      {sub && <div style={subStyles}>{sub}</div>}
    </div>
  );
}
