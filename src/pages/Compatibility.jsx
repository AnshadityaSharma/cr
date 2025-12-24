import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import CompatibilityCard from '../components/CompatibilityCard';

export default function Compatibility({ 
  userCard, 
  compatibilityData, 
  onBack 
}) {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px',
      position: 'relative'
    }}>
      <AnimatedBackground />

      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
        paddingTop: '40px'
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginBottom: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px'
          }}
        >
          <motion.button
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(26, 35, 50, 0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              flexShrink: 0
            }}
          >
            <ArrowLeft size={24} />
          </motion.button>

          <div style={{ flex: 1 }}>
            <h1 style={{
              fontSize: 'clamp(28px, 5vw, 48px)',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #ffd700, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '8px'
            }}>
              Compatibility Analysis
            </h1>
            <p style={{
              fontSize: '18px',
              color: '#94a3b8',
              fontWeight: '500'
            }}>
              Your card: <span style={{ color: '#ffd700', fontWeight: '700' }}>{userCard.name}</span>
            </p>
          </div>
        </motion.div>

        {/* Compatibility grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '40px'
          }}
        >
          {compatibilityData.map((card, index) => (
            <CompatibilityCard
              key={card.id}
              card={card}
              index={index}
              onClick={() => setSelectedCard(card)}
            />
          ))}
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            padding: '24px',
            background: 'rgba(26, 35, 50, 0.6)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            marginTop: '40px'
          }}
        >
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            color: '#ffffff',
            marginBottom: '20px'
          }}>
            Compatibility Guide
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            {[
              { label: 'Soulmates', color: '#ffd700', range: '85-100%' },
              { label: 'Strong Match', color: '#a855f7', range: '70-84%' },
              { label: 'Compatible', color: '#3b82f6', range: '50-69%' },
              { label: 'Challenging', color: '#f59e0b', range: '30-49%' },
              { label: 'Toxic', color: '#ef4444', range: '0-29%' }
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  background: item.color,
                  boxShadow: `0 0 20px ${item.color}40`
                }} />
                <div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#ffffff'
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#94a3b8'
                  }}>
                    {item.range}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '20px'
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '500px',
                width: '100%',
                padding: '32px',
                background: 'linear-gradient(135deg, rgba(26, 35, 50, 0.95), rgba(20, 27, 45, 0.95))',
                backdropFilter: 'blur(20px)',
                border: `2px solid ${selectedCard.color}`,
                borderRadius: '24px',
                boxShadow: `0 20px 60px ${selectedCard.color}40`,
                position: 'relative'
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedCard(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <X size={24} />
              </button>

              {/* Card details */}
              <div style={{ textAlign: 'center' }}>
                {/* Card image */}
                <div style={{
                  width: '180px',
                  height: '225px',
                  margin: '0 auto 24px',
                  background: `linear-gradient(135deg, ${selectedCard.color}60, ${selectedCard.color}20)`,
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `3px solid ${selectedCard.color}`,
                  overflow: 'hidden'
                }}>
                  {selectedCard.image ? (
                    <img 
                      src={selectedCard.image} 
                      alt={selectedCard.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.style.fontSize = '64px';
                        fallback.innerHTML = '🃏';
                        e.target.parentElement.appendChild(fallback);
                      }}
                    />
                  ) : (
                    <div style={{ fontSize: '64px' }}>🃏</div>
                  )}
                </div>

                <h2 style={{
                  fontSize: '36px',
                  fontWeight: '900',
                  color: '#ffffff',
                  marginBottom: '8px'
                }}>
                  {selectedCard.name}
                </h2>

                {selectedCard.rarity && (
                  <p style={{
                    fontSize: '16px',
                    color: '#a855f7',
                    fontWeight: '600',
                    marginBottom: '16px'
                  }}>
                    {selectedCard.rarity} • {selectedCard.role}
                  </p>
                )}

                <div style={{
                  fontSize: '56px',
                  fontWeight: 'bold',
                  background: `linear-gradient(135deg, ${selectedCard.color}, #ffffff)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '16px'
                }}>
                  {selectedCard.compatibility}%
                </div>

                <div style={{
                  display: 'inline-block',
                  padding: '12px 28px',
                  background: `${selectedCard.color}30`,
                  border: `2px solid ${selectedCard.color}`,
                  borderRadius: '24px',
                  fontSize: '18px',
                  fontWeight: '700',
                  color: selectedCard.color,
                  marginBottom: '24px'
                }}>
                  {selectedCard.label}
                </div>

                <p style={{
                  fontSize: '16px',
                  lineHeight: '1.8',
                  color: '#94a3b8',
                  marginTop: '20px'
                }}>
                  {selectedCard.description}
                </p>

                {/* Relationship style */}
                {selectedCard.relationship_style && (
                  <div style={{
                    marginTop: '20px',
                    padding: '16px',
                    background: 'rgba(168, 85, 247, 0.1)',
                    borderRadius: '12px',
                    border: '1px solid rgba(168, 85, 247, 0.3)'
                  }}>
                    <p style={{
                      fontSize: '14px',
                      color: '#a855f7',
                      fontWeight: '600',
                      marginBottom: '8px'
                    }}>
                      Relationship Style
                    </p>
                    <p style={{
                      fontSize: '15px',
                      color: '#cbd5e1',
                      lineHeight: '1.6'
                    }}>
                      {selectedCard.relationship_style}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}