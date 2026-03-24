import { forwardRef } from 'react';

/**
 * GlassCard - Reusable glass panel component with Apple-like glassmorphism
 */
const GlassCard = forwardRef(function GlassCard(
  {
    children,
    className = '',
    variant = 'default',
    hover = false,
    padding = 'md',
    style = {},
    ...props
  },
  ref
) {
  const paddingValues = {
    none: 0,
    sm: '12px 16px',
    md: '18px 20px',
    lg: '24px',
    xl: '32px',
  };

  const baseStyles = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(40px)',
    WebkitBackdropFilter: 'blur(40px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.05)',
    padding: paddingValues[padding] || padding,
    transition: 'all 0.2s ease',
    ...style,
  };

  const hoverStyles = hover
    ? {
        cursor: 'pointer',
      }
    : {};

  const variantStyles = {
    default: {},
    elevated: {
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.05)',
    },
    subtle: {
      background: 'rgba(255, 255, 255, 0.03)',
      border: '1px solid rgba(255, 255, 255, 0.06)',
      borderRadius: 16,
    },
    outlined: {
      background: 'transparent',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
  };

  const handleMouseEnter = (e) => {
    if (hover) {
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow =
        '0 12px 40px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.05)';
    }
    props.onMouseEnter?.(e);
  };

  const handleMouseLeave = (e) => {
    if (hover) {
      e.currentTarget.style.background = baseStyles.background;
      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = baseStyles.boxShadow;
    }
    props.onMouseLeave?.(e);
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...baseStyles,
        ...hoverStyles,
        ...variantStyles[variant],
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </div>
  );
});

export default GlassCard;
