import { motion } from 'framer-motion';
import { Sparkles, Zap, Trophy } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import logo from '../assets/main_icon.png';
export default function Landing({ onStart }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <AnimatedBackground />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          maxWidth: '800px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1
        }}
      >
        

       

        {/* Logo placeholder */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          style={{
            width: '120px',
            height: '120px',
            margin: '0 auto 30px',
            background: 'linear-gradient(135deg, #4c00ffff, #ea321eff)',
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '64px',
            boxShadow: '0 20px 60px rgba(168, 85, 247, 0.5)',
            transform: 'rotate(-5deg)'
          }}
        >
          <img src={logo} style={{eight: '85%',width: '85%', objectFit: 'contain', borderRadius:'30px' }} />
        </motion.div>

        {/* Title */}
        
        <motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.6 }}
  style={{
    fontFamily: '"Supercell-Magic", Impact, sans-serif',
    fontSize: 'clamp(36px, 8vw, 72px)',
    fontWeight: '900',
    lineHeight: '1.1',
    textAlign: 'center',
    marginBottom: '20px',
    // Base style for the white text parts ("Which", "Card Are You")
    color: '#FFFFFF',
    // This creates the hard block shadow for the white text
    textShadow: '4px 4px 0 #000', 
  }}
>
  Which<br />
  
  {/* SILVER "CLASH" STYLE */}
  <span style={{
    display: 'inline-block',
    // 1. The Gradient
    backgroundImage: 'linear-gradient(to bottom, #ffffff 45%, #c0c0c0 50%, #8a8a8a 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    
    // 2. The Outline (Fixes the "All Black" bug)
    WebkitTextStroke: 'clamp(1px, 0.6vw, 2px) black', 
    
    // 3. Crucial: Draws the stroke BEHIND the gradient so it stays readable
    paintOrder: 'stroke fill',
    
    // 4. Reset shadow so it doesn't muddy the gradient
    textShadow: 'none',
    
    // 5. Add a generic drop-shadow (safe method for depth)
    filter: 'drop-shadow(3px 3px 0px black)',
    marginRight: '15px'
  }}>
    Clash
  </span>

  {/* GOLD "ROYALE" STYLE */}
  <span style={{
    display: 'inline-block',
    backgroundImage: 'linear-gradient(to bottom, #ffe86a 45%, #ffa800 50%, #d87600 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    
    WebkitTextStroke: 'clamp(2px, 0.6vw, 2px) black',
    paintOrder: 'stroke fill',
    textShadow: 'none',
    filter: 'drop-shadow(3px 3px 0px black)'
  }}>
    Royale
  </span>
  
  <br />Card Are You?
</motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            fontSize: 'clamp(18px, 3vw, 24px)',
            color: '#94a3b8',
            marginBottom: '40px',
            fontWeight: '500',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}
        >
          Discover your personality match, find your ideal partner,
          and explore compatibility with all cards
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginBottom: '50px'
          }}
        >
          {[
            { icon: <Sparkles size={24} />, text: '10 Questions' },
            { icon: <Zap size={24} />, text: 'Instant Results' },
            { icon: <Trophy size={24} />, text: 'Full Compatibility' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              style={{
                padding: '20px',
                background: 'rgba(26, 35, 50, 0.6)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                color: '#a855f7',
                transition: 'all 0.3s ease'
              }}
            >
              {feature.icon}
              <span style={{ color: '#ffffff', fontWeight: '600', fontSize: '16px' }}>
                {feature.text}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5, type: 'spring' }}
          whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(168, 85, 247, 0.6)' }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          style={{
            padding: '20px 50px',
            fontSize: '24px',
            fontWeight: '800',
            background: 'linear-gradient(135deg, var(--theme-red), var(--theme-purple))',
            border: 'none',
            borderRadius: '16px',
            color: '#ffffff',
            cursor: 'pointer',
            boxShadow: '0 10px 40px rgba(168, 85, 247, 0.5)',
            position: 'relative',
            overflow: 'hidden',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
          
        >
          {/* Animated shine */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '50%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
              pointerEvents: 'none'
            }}
          />
          Start Quiz
        </motion.button>
        

        {/* Bottom tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{
            marginTop: '30px',
            fontSize: '14px',
            color: '#64748b',
            fontWeight: '500'
          }}
        >
          ⚡ Takes less than 2 minutes
        </motion.p>
      </motion.div>
    </div>
  );
}