import { useState, useRef, useEffect } from 'react';

/**
 * GlassDropdown - Animated dropdown selector with glass effect
 */
export default function GlassDropdown({
  options,
  value,
  onChange,
  label,
  renderOption,
  renderValue,
  placeholder = 'Select...',
  style = {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectedOption = options.find((opt) => {
    const optValue = typeof opt === 'object' ? opt.id || opt.value : opt;
    return optValue === value;
  });

  const triggerStyles = {
    width: '100%',
    background: isOpen ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.04)',
    border: `1px solid ${isOpen ? 'rgba(0, 216, 151, 0.5)' : 'rgba(255, 255, 255, 0.08)'}`,
    borderRadius: 12,
    padding: '12px 16px',
    color: '#fff',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: "'Inter', -apple-system, sans-serif",
    transition: 'all 0.2s ease',
    boxShadow: isOpen ? '0 0 0 3px rgba(0, 216, 151, 0.1)' : 'none',
    ...style,
  };

  const dropdownStyles = {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    zIndex: 40,
    background: 'rgba(22, 23, 31, 0.98)',
    backdropFilter: 'blur(40px)',
    WebkitBackdropFilter: 'blur(40px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginTop: 4,
    overflow: 'hidden',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
    maxHeight: 280,
    overflowY: 'auto',
    animation: 'slideInDown 0.15s ease-out',
  };

  const optionStyles = (isSelected, isHovered) => ({
    width: '100%',
    background: isSelected
      ? 'rgba(0, 216, 151, 0.1)'
      : isHovered
        ? 'rgba(255, 255, 255, 0.06)'
        : 'transparent',
    border: 'none',
    padding: '10px 16px',
    color: isSelected ? '#00D897' : '#fff',
    fontSize: 14,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontFamily: "'Inter', -apple-system, sans-serif",
    borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
    transition: 'background 0.1s ease',
    textAlign: 'left',
  });

  const chevronStyles = {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: 'transform 0.2s ease',
  };

  const defaultRenderValue = (option) => {
    if (!option) return <span style={{ color: 'rgba(255, 255, 255, 0.5)' }}>{placeholder}</span>;
    if (typeof option === 'object') {
      return (
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {option.color && (
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: option.color,
              }}
            />
          )}
          <span style={{ fontWeight: 600 }}>{option.symbol || option.label}</span>
          {option.name && (
            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontWeight: 400, fontSize: 13 }}>
              {option.name}
            </span>
          )}
        </span>
      );
    }
    return option;
  };

  const defaultRenderOption = (option) => {
    if (typeof option === 'object') {
      return (
        <>
          {option.color && (
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: option.color,
                flexShrink: 0,
              }}
            />
          )}
          <span style={{ fontWeight: 600 }}>{option.symbol || option.label}</span>
          {option.name && (
            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 13 }}>{option.name}</span>
          )}
        </>
      );
    }
    return option;
  };

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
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
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={triggerStyles}
      >
        {renderValue ? renderValue(selectedOption) : defaultRenderValue(selectedOption)}
        <span style={chevronStyles}>▼</span>
      </button>

      {isOpen && (
        <div style={dropdownStyles}>
          {options.map((option, index) => {
            const optValue = typeof option === 'object' ? option.id || option.value : option;
            const isSelected = optValue === value;
            const isHovered = hoveredIndex === index;

            return (
              <button
                key={optValue}
                type="button"
                onClick={() => {
                  onChange(optValue, option);
                  setIsOpen(false);
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={optionStyles(isSelected, isHovered)}
              >
                {renderOption ? renderOption(option) : defaultRenderOption(option)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
