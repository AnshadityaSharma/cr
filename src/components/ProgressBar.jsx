import { motion } from 'framer-motion';

export default function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100;

  return (
    <div style={{
      width: '100%',
      marginBottom: '40px'
    }}>
      {/* Question counter */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
        fontSize: '14px',
        fontWeight: '600',
        color: '#94a3b8'
      }}>
        <span>Question {current} of {total}</span>
        <span>{Math.round(percentage)}%</span>
      </div>

      {/* Progress bar container */}
      <div style={{
        width: '100%',
        height: '8px',
        background: 'rgba(148, 163, 184, 0.2)',
        borderRadius: '999px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Animated progress fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #ea0303ff, #a855f7, #3b82f6)',
            borderRadius: '999px',
            position: 'relative'
          }}
        >
          {/* Shimmer effect */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '200%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            animation: 'shimmer 2s infinite'
          }} />
        </motion.div>
      </div>

      {/* Step indicators */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '12px',
        gap: '8px'
      }}>
        {Array.from({ length: total }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
            style={{
              flex: 1,
              height: '4px',
              borderRadius: '2px',
              background: index < current ? '#a855f7' : 'rgba(148, 163, 184, 0.2)',
              transition: 'background 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
}