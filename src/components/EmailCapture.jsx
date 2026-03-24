import { useState } from 'react';
import GlassButton from './ui/GlassButton';

/**
 * EmailCapture - Glass modal for email gate
 */
export default function EmailCapture({ onClose, coinName }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const overlayStyles = {
    position: 'absolute',
    inset: 0,
    zIndex: 50,
    background: 'rgba(10, 10, 15, 0.9)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    animation: 'fadeIn 0.3s ease-out',
  };

  const modalStyles = {
    textAlign: 'center',
    maxWidth: 400,
    padding: 40,
    animation: 'scaleIn 0.3s ease-out',
  };

  const iconStyles = {
    fontSize: 48,
    marginBottom: 20,
    animation: 'float 3s ease-in-out infinite',
  };

  const titleStyles = {
    fontSize: 24,
    fontWeight: 700,
    color: '#fff',
    marginBottom: 10,
    fontFamily: "'Inter', -apple-system, sans-serif",
    lineHeight: 1.3,
  };

  const descriptionStyles = {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.6)',
    lineHeight: 1.7,
    marginBottom: 28,
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const inputContainerStyles = {
    display: 'flex',
    gap: 10,
    marginBottom: 14,
  };

  const inputStyles = {
    flex: 1,
    background: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    padding: '14px 18px',
    color: '#fff',
    fontSize: 15,
    outline: 'none',
    fontFamily: "'Inter', -apple-system, sans-serif",
    transition: 'all 0.2s ease',
  };

  const footerTextStyles = {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.35)',
    fontFamily: "'Inter', -apple-system, sans-serif",
  };

  const successTitleStyles = {
    ...titleStyles,
    color: '#00D897',
  };

  const handleSubmit = () => {
    if (email.includes('@') && email.includes('.')) {
      setSubmitted(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div style={overlayStyles}>
      <div style={modalStyles}>
        {!submitted ? (
          <>
            <div style={iconStyles}>📊</div>
            <h3 style={titleStyles}>Unlock Multi-Coin DCA Analysis</h3>
            <p style={descriptionStyles}>
              Get access to portfolio DCA simulations, optimal timing analysis, and weekly alpha
              reports from the Kaizen research team.
            </p>

            <div style={inputContainerStyles}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{
                  ...inputStyles,
                  borderColor: isHovered ? 'rgba(0, 216, 151, 0.3)' : 'rgba(255, 255, 255, 0.12)',
                }}
                onFocus={() => setIsHovered(true)}
                onBlur={() => setIsHovered(false)}
              />
              <GlassButton variant="primary" size="lg" onClick={handleSubmit}>
                Unlock →
              </GlassButton>
            </div>

            <div style={footerTextStyles}>
              Join 50,000+ traders in the Kaizen community
            </div>
          </>
        ) : (
          <>
            <div style={iconStyles}>✅</div>
            <h3 style={successTitleStyles}>You're In!</h3>
            <p style={descriptionStyles}>
              Check your inbox for your welcome email with advanced DCA strategies.
            </p>

            <GlassButton variant="secondary" size="lg" onClick={onClose}>
              Continue to Tool →
            </GlassButton>
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
