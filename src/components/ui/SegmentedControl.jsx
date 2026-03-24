import { useState } from 'react';

/**
 * SegmentedControl - Apple-style toggle buttons for selecting options
 */
export default function SegmentedControl({
  options,
  value,
  onChange,
  label,
  fullWidth = true,
  size = 'md',
  style = {},
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const sizeStyles = {
    sm: {
      padding: '8px 8px',
      fontSize: 11,
      gap: 2,
    },
    md: {
      padding: '10px 4px',
      fontSize: 12,
      gap: 4,
    },
    lg: {
      padding: '12px 8px',
      fontSize: 13,
      gap: 6,
    },
  };

  const containerStyles = {
    display: 'flex',
    gap: sizeStyles[size].gap,
    width: fullWidth ? '100%' : 'auto',
    ...style,
  };

  const buttonStyles = (isActive, isHovered) => ({
    flex: fullWidth ? 1 : 'none',
    background: isActive
      ? 'rgba(0, 216, 151, 0.15)'
      : isHovered
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(255, 255, 255, 0.04)',
    border: `1px solid ${isActive ? 'rgba(0, 216, 151, 0.3)' : 'rgba(255, 255, 255, 0.08)'}`,
    borderRadius: 10,
    padding: sizeStyles[size].padding,
    color: isActive ? '#00D897' : '#8A8F98',
    fontSize: sizeStyles[size].fontSize,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: "'Inter', -apple-system, sans-serif",
    transition: 'all 0.15s ease',
    whiteSpace: 'nowrap',
  });

  return (
    <div>
      {label && (
        <label
          style={{
            fontSize: 11,
            color: 'rgba(255, 255, 255, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 6,
            display: 'block',
            fontFamily: "'Inter', -apple-system, sans-serif",
          }}
        >
          {label}
        </label>
      )}
      <div style={containerStyles}>
        {options.map((option, index) => {
          const optionValue = typeof option === 'object' ? option.value : option;
          const optionLabel = typeof option === 'object' ? option.label : option;
          const isActive = value === optionValue;
          const isHovered = hoveredIndex === index;

          return (
            <button
              key={optionValue}
              onClick={() => onChange(optionValue)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={buttonStyles(isActive, isHovered)}
            >
              {optionLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
