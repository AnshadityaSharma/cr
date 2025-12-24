import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import ProgressBar from '../components/ProgressBar';
import QuizOption from '../components/QuizOption';

export default function Quiz({ questions, onComplete, onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [direction, setDirection] = useState(1);

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setDirection(1);
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      // Quiz complete
      setTimeout(() => {
        onComplete(newAnswers);
      }, 500);
    }
  };

  const question = questions[currentQuestion];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px',
      position: 'relative'
    }}>
      <AnimatedBackground />

      {/* Content container */}
      <div style={{
        maxWidth: '800px',
        width: '100%',
        margin: '0 auto',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 1,
        paddingTop: '40px'
      }}>
        {/* Back button */}
        {currentQuestion === 0 && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            style={{
              position: 'absolute',
              top: '20px',
              left: '0',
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
              transition: 'all 0.3s ease'
            }}
          >
            <ArrowLeft size={24} />
          </motion.button>
        )}

        {/* Progress bar */}
        <ProgressBar 
          current={currentQuestion + 1} 
          total={questions.length} 
        />

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: direction * 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -100 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Question text */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                marginBottom: '40px'
              }}
            >
              <h2 style={{
                fontSize: 'clamp(28px, 5vw, 42px)',
                fontWeight: '800',
                color: '#ffffff',
                marginBottom: '16px',
                lineHeight: '1.2'
              }}>
                {question.question}
              </h2>
              
              <p style={{
                fontSize: '16px',
                color: '#94a3b8',
                fontWeight: '500'
              }}>
                Choose the option that best describes you
              </p>
            </motion.div>

            {/* Options */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              {question.options.map((option, index) => (
                <QuizOption
                  key={index}
                  text={option.text}
                  index={index}
                  onClick={() => handleAnswer(option)}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Decorative elements */}
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: 'linear' 
          }}
          style={{
            position: 'absolute',
            top: '10%',
            right: '-10%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />
      </div>
    </div>
  );
}