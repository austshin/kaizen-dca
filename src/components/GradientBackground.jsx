/**
 * GradientBackground - Multi-orb ambient gradient effect with cool colors
 */
export default function GradientBackground() {
  const orbStyles = {
    position: 'fixed',
    pointerEvents: 'none',
    borderRadius: '50%',
    filter: 'blur(100px)',
    opacity: 0.12,
    transition: 'all 1s ease',
  };

  return (
    <>
      {/* Primary orb - top right (green) */}
      <div
        style={{
          ...orbStyles,
          top: -250,
          right: -200,
          width: 700,
          height: 700,
          background: 'radial-gradient(circle, #00D897 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite',
        }}
      />

      {/* Secondary orb - bottom left (purple/violet) */}
      <div
        style={{
          ...orbStyles,
          bottom: -200,
          left: -200,
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
          animation: 'float 10s ease-in-out infinite reverse',
          animationDelay: '-2s',
        }}
      />

      {/* Accent orb - top left (blue) */}
      <div
        style={{
          ...orbStyles,
          top: '10%',
          left: -100,
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
          animation: 'float 12s ease-in-out infinite',
          animationDelay: '-4s',
          opacity: 0.08,
        }}
      />

      {/* Subtle center glow (teal) */}
      <div
        style={{
          ...orbStyles,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)',
          animation: 'float 14s ease-in-out infinite',
          animationDelay: '-6s',
          opacity: 0.05,
        }}
      />

      {/* Keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-30px) scale(1.05);
          }
        }
      `}</style>
    </>
  );
}
