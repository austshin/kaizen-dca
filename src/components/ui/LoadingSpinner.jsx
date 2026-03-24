/**
 * LoadingSpinner - Animated loading state with optional skeleton
 */
export default function LoadingSpinner({
  size = 32,
  color = '#00D897',
  text,
  variant = 'spinner',
  count = 1,
}) {
  if (variant === 'skeleton') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            style={{
              height: 60,
              background: 'linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 2s infinite',
              borderRadius: 12,
            }}
          />
        ))}
        <style>{`
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `}</style>
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: size / 4,
              height: size / 4,
              borderRadius: '50%',
              background: color,
              animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
        <style>{`
          @keyframes pulse {
            0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
            40% { opacity: 1; transform: scale(1); }
          }
        `}</style>
      </div>
    );
  }

  // Default spinner
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 32,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          border: `2px solid rgba(255, 255, 255, 0.1)`,
          borderTopColor: color,
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      {text && (
        <div
          style={{
            fontSize: 14,
            color: 'rgba(255, 255, 255, 0.5)',
            fontFamily: "'Inter', -apple-system, sans-serif",
          }}
        >
          {text}
        </div>
      )}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
