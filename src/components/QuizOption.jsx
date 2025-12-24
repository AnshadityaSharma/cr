import { motion } from 'framer-motion';
import { useState } from 'react';

export default function QuizOption({ text, onClick, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.02, x: 10 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      style={{
        width: '100%',
        padding: '24px 28px',
        background: isHovered 
          ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(59, 130, 246, 0.3))'
          : 'rgba(26, 35, 50, 0.6)',
        border: `2px solid ${isHovered ? '#a855f7' : 'rgba(255, 255, 255, 0.1)'}`,
        borderRadius: '16px',
        color: '#ffffff',
        fontSize: '18px',
        fontWeight: '600',
        textAlign: 'left',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(10px)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: isHovered 
          ? '0 10px 40px rgba(168, 85, 247, 0.4)'
          : '0 4px 20px rgba(0, 0, 0, 0.3)'
      }}
    >
      {/* Hover glow effect */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)',
            pointerEvents: 'none'
          }}
        />
      )}
      
      {/* Option letter */}
      <span style={{
        display: 'inline-block',
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        background: isHovered ? '#a855f7' : 'rgba(168, 85, 247, 0.3)',
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: '16px',
        lineHeight: '32px',
        textAlign: 'center',
        marginRight: '16px',
        transition: 'all 0.3s ease'
      }}>
        {String.fromCharCode(65 + index)}
      </span>
      
      {/* Option text */}
      <span style={{ position: 'relative', zIndex: 1 }}>
        {text}
      </span>

      {/* Shine effect on hover */}
      {isHovered && (
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '50%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
            pointerEvents: 'none'
          }}
        />
      )}
    </motion.button>
  );
}