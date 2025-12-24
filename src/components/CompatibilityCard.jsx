import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function CompatibilityCard({ card, onClick, index }) {
  const { name, compatibility, label, color, image } = card;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        background: 'rgba(26, 35, 50, 0.6)',
        backdropFilter: 'blur(10px)',
        border: `2px solid ${color}40`,
        borderRadius: '16px',
        padding: '24px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Gradient overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `linear-gradient(135deg, ${color}10, transparent)`,
        pointerEvents: 'none'
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Card image */}
        <div style={{
          width: '80px',
          height: '100px',
          margin: '0 auto 16px',
          background: `linear-gradient(135deg, ${color}40, ${color}20)`,
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `2px solid ${color}60`,
          overflow: 'hidden',
          position: 'relative'
        }}>
          {image ? (
            <img 
              src={image} 
              alt={name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
              onError={(e) => {
                // Fallback if image fails to load
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div style="font-size: 36px;">🃏</div>';
              }}
            />
          ) : (
            <div style={{ fontSize: '36px' }}>🃏</div>
          )}
        </div>

        {/* Card name */}
        <h3 style={{
          fontSize: '20px',
          fontWeight: '700',
          color: '#ffffff',
          marginBottom: '12px',
          textAlign: 'center'
        }}>
          {name}
        </h3>

        {/* Compatibility percentage */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '8px'
        }}>
          <Heart size={20} color={color} fill={color} />
          <span style={{
            fontSize: '28px',
            fontWeight: 'bold',
            background: `linear-gradient(135deg, ${color}, #ffffff)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {compatibility}%
          </span>
        </div>

        {/* Compatibility label */}
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          background: `${color}30`,
          border: `1px solid ${color}60`,
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: '600',
          color: color,
          width: '100%',
          textAlign: 'center'
        }}>
          {label}
        </div>
      </div>

      {/* Shine effect */}
      <motion.div
        initial={{ x: '-100%' }}
        whileHover={{ x: '200%' }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
          pointerEvents: 'none'
        }}
      />
    </motion.div>
  );
}