import { forwardRef, useState } from 'react';

/**
 * GlassButton - Primary/secondary/ghost button variants with glass effect
 */
const GlassButton = forwardRef(function GlassButton(
  {
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    active = false,
    style = {},
    ...props
  },
  ref
) {
  const [isHovered, setIsHovered] = useState(false);

  const sizeStyles = {
    sm: {
      padding: '8px 16px',
      fontSize: 12,
      borderRadius: 8,
    },
    md: {
      padding: '12px 24px',
      fontSize: 14,
      borderRadius: 10,
    },
    lg: {
      padding: '14px 32px',
      fontSize: 15,
      borderRadius: 12,
    },
  };

  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: "'Inter', -apple-system, sans-serif",
    fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    transition: 'all 0.2s ease',
    opacity: disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
    ...sizeStyles[size],
  };

  const variantStyles = {
    primary: {
      background: isHovered && !disabled
        ? 'linear-gradient(135deg, #00FFAA, #00D897)'
        : 'linear-gradient(135deg, #00D897, #00B27A)',
      color: '#000',
      boxShadow: isHovered && !disabled
        ? '0 8px 24px rgba(0, 216, 151, 0.4)'
        : '0 4px 16px rgba(0, 216, 151, 0.2)',
      transform: isHovered && !disabled ? 'translateY(-1px)' : 'none',
    },
    secondary: {
      background: isHovered && !disabled
        ? 'rgba(255, 255, 255, 0.12)'
        : 'rgba(255, 255, 255, 0.08)',
      color: '#fff',
      border: '1px solid rgba(255, 255, 255, 0.12)',
      boxShadow: isHovered && !disabled
        ? '0 8px 24px rgba(0, 0, 0, 0.3)'
        : 'none',
      transform: isHovered && !disabled ? 'translateY(-1px)' : 'none',
    },
    ghost: {
      background: isHovered && !disabled
        ? 'rgba(255, 255, 255, 0.06)'
        : 'transparent',
      color: '#fff',
      border: '1px solid rgba(255, 255, 255, 0.15)',
    },
    segment: {
      background: active
        ? 'rgba(0, 216, 151, 0.15)'
        : isHovered && !disabled
          ? 'rgba(255, 255, 255, 0.06)'
          : 'rgba(255, 255, 255, 0.04)',
      color: active ? '#00D897' : '#8A8F98',
      border: `1px solid ${active ? 'rgba(0, 216, 151, 0.3)' : 'rgba(255, 255, 255, 0.08)'}`,
    },
  };

  return (
    <button
      ref={ref}
      disabled={disabled}
      style={{
        ...baseStyles,
        ...variantStyles[variant],
        ...style,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </button>
  );
});

export default GlassButton;
