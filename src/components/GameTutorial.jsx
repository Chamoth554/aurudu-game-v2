import { motion } from 'framer-motion';

export default function GameTutorial({ game, onStart }) {
  const tutorials = {
    'kotta-pora': {
      title: 'Kotta Pora - Tap Battle!',
      description: 'Two warriors challenge each other. Tap as fast as you can to win!',
      steps: [
        '👥 Two men sit facing each other',
        '⏱️ Tap rapidly within the time limit',
        '🎯 Score points with each tap',
        '🏆 Beat the target to advance to next level',
      ],
      visual: '🥊',
    },
    'kana-mutti': {
      title: 'Kana Mutti - Break It!',
      description: 'A clay pot swings back and forth. Time your hit perfectly!',
      steps: [
        '🏺 The pot swings from side to side',
        '👆 Tap at the right moment to hit it',
        '🎯 Accuracy matters more than speed',
        '💥 More accurate hits = higher score',
      ],
      visual: '🏺',
    },
    'aliyata-aha': {
      title: 'Aliyata Aha - Pin The Eye!',
      description: 'Place the pin on the elephant\'s eye blindfolded style!',
      steps: [
        '🐘 An elephant appears on screen',
        '👁️ Try to tap exactly on its eye',
        '🎯 Closer to center = higher score',
        '⏱️ Limited time and attempts',
      ],
      visual: '🐘',
    },
    'lissana-gaha': {
      title: 'Lissana Gaha - Climb!',
      description: 'The pole is greasy and slippery. Tap fast to climb!',
      steps: [
        '🧗 A greasy pole stands before you',
        '⏱️ Tap rapidly to climb up',
        '🎯 Reach the target height',
        '💪 Strength and persistence needed',
      ],
      visual: '🧗‍♂️',
    },
    'banis-kaema': {
      title: 'Banis Kaema - Eat!',
      description: 'Eat as many buns as you can before time runs out!',
      steps: [
        '🥯 Buns fall from above',
        '👅 Tap buns to eat them',
        '🎯 Collect as many as possible',
        '⚡ Speed is essential!',
      ],
      visual: '🥯',
    },
    'kamba-adeema': {
      title: 'Kamba Adeema - Tug of War!',
      description: 'Pull the rope with all your might!',
      steps: [
        '🤝 Grab the rope with teammates',
        '💪 Tap to pull harder and faster',
        '🎯 Pull more than the opposing team',
        '🏆 Victory means winning strength',
      ],
      visual: '🤝',
    },
  };

  const tutorial = tutorials[game] || tutorials['kotta-pora'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onStart}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{
          background: 'linear-gradient(135deg, rgba(245,166,35,0.1), rgba(192,57,43,0.1))',
          border: '2px solid rgba(255,248,231,0.2)',
          borderRadius: 24,
          padding: '2rem',
          maxWidth: 420,
          margin: '1.5rem',
          textAlign: 'center',
          backdropFilter: 'blur(8px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: '3rem', marginBottom: '1rem' }}
        >
          {tutorial.visual}
        </motion.div>

        <h2 style={{
          fontSize: 'clamp(1.3rem, 5vw, 1.8rem)',
          fontWeight: 900,
          color: '#FFD700',
          marginBottom: '0.5rem',
        }}>
          {tutorial.title}
        </h2>

        <p style={{
          color: 'rgba(255,248,231,0.7)',
          marginBottom: '1.5rem',
          fontSize: '0.95rem',
        }}>
          {tutorial.description}
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          textAlign: 'left',
        }}>
          {tutorial.steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              style={{
                padding: '0.75rem',
                background: 'rgba(255,248,231,0.05)',
                borderRadius: 8,
                color: 'rgba(255,248,231,0.9)',
                fontSize: '0.9rem',
              }}
            >
              {step}
            </motion.div>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          style={{
            background: 'linear-gradient(135deg, #F5A623, #FF8C00)',
            border: 'none',
            color: 'white',
            padding: '0.75rem 2rem',
            fontSize: '1rem',
            fontWeight: 700,
            borderRadius: 12,
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Let's Play! 🎮
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
