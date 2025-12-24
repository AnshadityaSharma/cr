import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Flame, RefreshCw } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import ShareButton from '../components/ShareButton';

export default function Result({ 
  resultCard, 
  bestMatch, 
  worstMatch, 
  onCheckCompatibility,
  onRestart 
}) {
  const getRarityStyles = (rarity = '') => {
    const r = (rarity || '').toLowerCase();
    if (r.includes('legend') || r === 'legendary') {
      return { edge: '#ef4444', text: '#ffffff', glow: 'rgba(239,68,68,0.22)' };
    }
    if (r.includes('epic') || r === 'epic') {
      return { edge: '#7c3aed', text: '#ffffff', glow: 'rgba(124,58,237,0.22)' };
    }
    if (r.includes('rare') || r === 'rare') {
      return { edge: '#3b82f6', text: '#ffffff', glow: 'rgba(59,130,246,0.18)' };
    }
    // common / default
    return { edge: '#6b7280', text: '#ffffff', glow: 'rgba(107,114,128,0.12)' };
  };

  const [showCard, setShowCard] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Dramatic reveal sequence
    const timer1 = setTimeout(() => setShowCard(true), 500);
    const timer2 = setTimeout(() => setShowDetails(true), 2000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <AnimatedBackground />

      {/* Content */}
      <div style={{
        maxWidth: '900px',
        width: '100%',
        position: 'relative',
        zIndex: 1,
        paddingTop: '40px'
      }}>
        {/* Reveal text */}
        <AnimatePresence>
          {!showDetails && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              style={{
                textAlign: 'center',
                marginBottom: '40px'
              }}
            >
              <motion.h1
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  fontSize: 'clamp(32px, 6vw, 56px)',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, var(--theme-red), var(--theme-blue))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: '0 4px 28px rgba(59,130,246,0.12)'
                }}
              >
                Revealing Your Card...
              </motion.h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Card Image reveal */}
        <AnimatePresence>
          {showCard && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
              style={{
                perspective: '1000px',
                marginBottom: '40px'
              }}
            >
              <motion.div
                animate={!showDetails ? { rotateY: [0, 360], scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 2, repeat: showDetails ? 0 : Infinity, ease: 'easeInOut' }}
                style={{
                  width: '280px',
                  height: '350px',
                  margin: '0 auto',
                  background: 'linear-gradient(135deg, #10141b, #1d2430)',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                {/* Glow effect */}
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  pointerEvents: 'none'
                }} />

                {resultCard.image ? (
                  <img 
                    src={resultCard.image} 
                    alt={resultCard.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      position: 'relative',
                      zIndex: 1
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = document.createElement('div');
                      fallback.innerHTML = '<div style="font-size: 120px; text-align: center;">👑</div>';
                      e.target.parentElement.appendChild(fallback);
                    }}
                  />
                ) : (
                  <div style={{
                    fontSize: '120px',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    👑
                  </div>
                )}

                {/* Card name overlay */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px', background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', textAlign: 'center', zIndex: 2 }}>
                  {(() => {
                    const s = getRarityStyles(resultCard.rarity);
                    return (
                      <>
                        <h3 style={{ fontSize: '24px', fontWeight: 700, color: s.text, textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}>{resultCard.name}</h3>
                        {resultCard.rarity && (
                          <p style={{ fontSize: '14px', color: s.edge, fontWeight: 600, marginTop: '4px' }}>{resultCard.rarity} • {resultCard.role}</p>
                        )}
                      </>
                    );
                  })()}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result details */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                marginTop: '40px'
              }}
            >
              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  fontSize: 'clamp(28px, 5vw, 48px)',
                  fontWeight: 700,
                  textAlign: 'center',
                  marginBottom: '20px',
                  background: 'linear-gradient(135deg, var(--theme-red), var(--theme-blue))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                You are: {resultCard.name}
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{
                  fontSize: '18px',
                  lineHeight: '1.8',
                  color: '#94a3b8',
                  textAlign: 'center',
                  maxWidth: '600px',
                  margin: '0 auto 40px',
                  padding: '0 20px'
                }}
              >
                {resultCard.description}
              </motion.p>

              {/* Match cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '24px',
                  marginBottom: '40px'
                }}
              >
                {/* Best Match */}
                {(() => {
                  // Best Match should always be highlighted in red
                  const s = { edge: 'var(--theme-red)', text: '#ffffff', glow: 'rgba(239,68,68,0.22)' };
                  return (
                    <motion.div whileHover={{ scale: 1.02, y: -5 }} style={{ padding: '28px', background: 'rgba(26, 35, 50, 0.8)', backdropFilter: 'blur(20px)', border: `2px solid ${s.edge}`, borderRadius: '20px', boxShadow: `0 10px 40px ${s.glow}` }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
                        <Heart size={28} color={s.edge} fill={s.edge} />
                        <h3 style={{ fontSize: '24px', fontWeight: 700, color: s.edge }}>Best Match</h3>
                      </div>

                      {/* Match card image */}
                      {bestMatch.image && (
                        <div style={{ width: '120px', height: '150px', margin: '0 auto 16px', borderRadius: '12px', overflow: 'hidden', border: `2px solid ${s.edge}` }}>
                          <img src={bestMatch.image} alt={bestMatch.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                      )}

                      <p style={{ fontSize: '28px', fontWeight: 700, color: '#ffffff', marginBottom: '12px', textAlign: 'center' }}>{bestMatch.name}</p>

                      <div style={{ fontSize: '36px', fontWeight: 'bold', textAlign: 'center', color: s.edge, marginBottom: '8px' }}>{bestMatch.compatibility}%</div>

                      <div style={{ textAlign: 'center', padding: '8px 16px', background: 'rgba(255,255,255,0.04)', border: `1px solid ${s.edge}33`, borderRadius: '12px', color: s.edge, fontWeight: 600, fontSize: '16px' }}>{bestMatch.label}</div>
                    </motion.div>
                  );
                })()}

                {(() => {
                  // Worst Match should be gray
                  const s = { edge: '#6b7280', text: '#ffffff', glow: 'rgba(107,114,128,0.12)' };
                  return (
                    <motion.div whileHover={{ scale: 1.02, y: -5 }} style={{ padding: '28px', background: 'rgba(26, 35, 50, 0.8)', backdropFilter: 'blur(20px)', border: `2px solid ${s.edge}`, borderRadius: '20px', boxShadow: `0 10px 40px ${s.glow}` }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
                        <Flame size={28} color={s.edge} />
                        <h3 style={{ fontSize: '24px', fontWeight: 700, color: s.edge }}>Worst Match</h3>
                      </div>

                      {worstMatch.image && (
                        <div style={{ width: '120px', height: '150px', margin: '0 auto 16px', borderRadius: '12px', overflow: 'hidden', border: `2px solid ${s.edge}` }}>
                          <img src={worstMatch.image} alt={worstMatch.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                      )}

                      <p style={{ fontSize: '28px', fontWeight: 700, color: '#ffffff', marginBottom: '12px', textAlign: 'center' }}>{worstMatch.name}</p>

                      <div style={{ fontSize: '36px', fontWeight: 'bold', textAlign: 'center', color: s.edge, marginBottom: '8px' }}>{worstMatch.compatibility}%</div>

                      <div style={{ textAlign: 'center', padding: '8px 16px', background: 'rgba(255,255,255,0.04)', border: `1px solid ${s.edge}33`, borderRadius: '12px', color: s.edge, fontWeight: 600, fontSize: '16px' }}>{worstMatch.label}</div>
                    </motion.div>
                  );
                })()}
              </motion.div>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  alignItems: 'center'
                }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onCheckCompatibility}
                  style={{
                    padding: '18px 40px',
                    fontSize: '20px',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, var(--theme-red), var(--theme-blue))',
                    border: 'none',
                    borderRadius: '14px',
                    color: '#ffffff',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-glow)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    width: '100%',
                    maxWidth: '400px'
                  }}
                >
                  Check All Compatibility
                </motion.button>

                <ShareButton cardName={resultCard.name} />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onRestart}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '14px 32px',
                    fontSize: '16px',
                    fontWeight: '700',
                    background: 'transparent',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = 'var(--theme-purple)';
                    e.target.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    e.target.style.color = '#94a3b8';
                  }}
                >
                  <RefreshCw size={20} />
                  Retake Quiz
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}