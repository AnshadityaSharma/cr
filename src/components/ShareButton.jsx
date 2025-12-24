import { motion } from 'framer-motion';
import { Share2, Check } from 'lucide-react';
import { useState } from 'react';

export default function ShareButton({ cardName }) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const shareText = `I got ${cardName} in the Clash Royale Personality Quiz! 🎮 Which card are you?`;
    
    // Try native share API first (mobile)
    if (navigator.share) {
      navigator.share({
        title: 'Clash Royale Personality Quiz',
        text: shareText,
      }).catch(() => {
        // Fallback to clipboard
        copyToClipboard(shareText);
      });
    } else {
      // Fallback to clipboard
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleShare}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        padding: '16px 32px',
        background: copied 
          ? 'linear-gradient(135deg, #10b981, #059669)'
          : 'linear-gradient(135deg, #a855f7, #6366f1)',
        border: 'none',
        borderRadius: '12px',
        color: '#ffffff',
        fontSize: '16px',
        fontWeight: '700',
        cursor: 'pointer',
        boxShadow: '0 10px 30px rgba(168, 85, 247, 0.4)',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Shine effect */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: '200%' }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
          pointerEvents: 'none'
        }}
      />

      {/* Icon and text */}
      <motion.div
        initial={false}
        animate={{ rotate: copied ? 360 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {copied ? <Check size={20} /> : <Share2 size={20} />}
      </motion.div>
      <span>{copied ? 'Copied!' : 'Share Result'}</span>
    </motion.button>
  );
}