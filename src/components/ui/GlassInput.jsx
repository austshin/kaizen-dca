import { forwardRef, useState } from 'react';

/**
 * GlassInput - Styled input with glass effect and focus states
 */
const GlassInput = forwardRef(function GlassInput(
  {
    label,
    prefix,
    suffix,
    error,
    type = 'text',
    style = {},
    inputStyle = {},
    ...props
  },
  ref
) {
  const [isFocused, setIsFocused] = useState(false);

  const containerStyles = {
    position: 'relative',
    width: '100%',
  };

  const wrapperStyles = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    background: isFocused ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.04)',
    border: `1px solid ${
      error
        ? 'rgba(255, 77, 106, 0.5)'
        : isFocused
          ? 'rgba(0, 216, 151, 0.5)'
          : 'rgba(255, 255, 255, 0.08)'
    }`,
    borderRadius: 12,
    transition: 'all 0.2s ease',
    boxShadow: isFocused
      ? '0 0 0 3px rgba(0, 216, 151, 0.1)'
      : 'none',
    ...style,
  };

  const inputStyles = {
    width: '100%',
    boxSizing: 'border-box',
    background: 'transparent',
    border: 'none',
    padding: '12px 16px',
    paddingLeft: prefix ? 32 : 16,
    paddingRight: suffix ? 40 : 16,
    color: '#fff',
    fontSize: 15,
    fontWeight: 600,
    fontFamily: "'JetBrains Mono', monospace",
    outline: 'none',
    ...inputStyle,
  };

  const prefixStyles = {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 15,
    fontFamily: "'JetBrains Mono', monospace",
    pointerEvents: 'none',
  };

  const suffixStyles = {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
    fontFamily: "'Inter', -apple-system, sans-serif",
    pointerEvents: 'none',
  };

  return (
    <div style={containerStyles}>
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
      <div style={wrapperStyles}>
        {prefix && <span style={prefixStyles}>{prefix}</span>}
        <input
          ref={ref}
          type={type}
          style={inputStyles}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
        {suffix && <span style={suffixStyles}>{suffix}</span>}
      </div>
      {error && (
        <div
          style={{
            fontSize: 12,
            color: '#FF4D6A',
            marginTop: 6,
            fontFamily: "'Inter', -apple-system, sans-serif",
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
});

export default GlassInput;
