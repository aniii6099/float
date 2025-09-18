/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'wave-text': 'wave-text 2s ease-in-out infinite',
        'float-up': 'float-up 15s infinite linear',
        'ocean-float': 'ocean-float 20s infinite linear',
        'floating': 'floating 3s ease-in-out infinite',
        'bubble-rise': 'bubble-rise 10s infinite linear',
        'swim-across': 'swim-across 25s infinite linear',
        'sway': 'sway 4s ease-in-out infinite',
        'jellyfish-float': 'jellyfish-float 8s infinite ease-in-out',
        'current-flow': 'current-flow 8s infinite linear',
        'coral-sway': 'coral-sway 6s ease-in-out infinite',
        'small-fish-swim': 'small-fish-swim 30s infinite linear',
        'caustic-shimmer': 'caustic-shimmer 8s infinite ease-in-out',
        'light-ray-dance': 'light-ray-dance 12s infinite ease-in-out',
        'enhanced-bubble-rise': 'enhanced-bubble-rise 12s infinite linear',
        'large-fish-swim': 'large-fish-swim 25s infinite linear',
        'school-swim': 'school-swim 18s infinite linear',
        'jellyfish-drift': 'jellyfish-drift 15s infinite ease-in-out',
        'turtle-glide': 'turtle-glide 30s infinite linear',
        'dolphin-pod-swim': 'dolphin-pod-swim 30s infinite linear',
        'dolphin-jump': 'dolphin-jump 3s infinite ease-in-out',
        'seaweed-sway': 'seaweed-sway 6s infinite ease-in-out',
        'anemone-pulse': 'anemone-pulse 4s infinite ease-in-out',
        'plankton-drift': 'plankton-drift 20s infinite linear',
        'caustic-movement': 'caustic-movement 10s infinite ease-in-out',
        'enhanced-particle-float': 'enhanced-particle-float 25s infinite linear',
        'chat-fish-swim': 'chat-fish-swim 22s infinite linear',
        'chat-jellyfish-float': 'chat-jellyfish-float 12s infinite ease-in-out',
        'chat-turtle-glide': 'chat-turtle-glide 35s infinite linear',
        'chat-bubble-rise': 'chat-bubble-rise 10s infinite linear',
        'floor-coral-sway': 'floor-coral-sway 6s infinite ease-in-out',
        'floor-seaweed-sway': 'floor-seaweed-sway 5s infinite ease-in-out',
      },
      keyframes: {
        'wave-text': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'float-up': {
          '0%': { transform: 'translateY(100vh) scale(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(1)', opacity: '0' },
        },
        'ocean-float': {
          '0%': { transform: 'translateY(100vh) translateX(0) scale(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translateY(50vh) translateX(20px) scale(1)', opacity: '0.8' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100px) translateX(-20px) scale(0)', opacity: '0' },
        },
        'floating': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'bubble-rise': {
          '0%': { transform: 'translateY(100vh) scale(0)', opacity: '0' },
          '10%': { opacity: '1', transform: 'translateY(90vh) scale(1)' },
          '50%': { transform: 'translateY(50vh) scale(1) translateX(20px)' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-50px) scale(0) translateX(-20px)', opacity: '0' },
        },
        'swim-across': {
          '0%': { transform: 'translateX(-100px) scaleX(1)' },
          '25%': { transform: 'translateX(25vw) scaleX(1) translateY(-10px)' },
          '50%': { transform: 'translateX(50vw) scaleX(-1) translateY(10px)' },
          '75%': { transform: 'translateX(75vw) scaleX(-1) translateY(-5px)' },
          '100%': { transform: 'translateX(calc(100vw + 100px)) scaleX(1)' },
        },
        'sway': {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        'jellyfish-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '25%': { transform: 'translateY(-20px) rotate(2deg)' },
          '50%': { transform: 'translateY(-10px) rotate(0deg)' },
          '75%': { transform: 'translateY(-30px) rotate(-2deg)' },
        },
        'current-flow': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'coral-sway': {
          '0%, 100%': { transform: 'rotate(-3deg) scale(1)' },
          '50%': { transform: 'rotate(3deg) scale(1.05)' },
        },
        'small-fish-swim': {
          '0%': { transform: 'translateX(-50px) scaleX(1)', opacity: '0' },
          '10%': { opacity: '1' },
          '30%': { transform: 'translateX(30vw) scaleX(1) translateY(-15px)' },
          '60%': { transform: 'translateX(60vw) scaleX(-1) translateY(15px)' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateX(calc(100vw + 50px)) scaleX(-1)', opacity: '0' },
        },
        'caustic-shimmer': {
          '0%, 100%': { 
            transform: 'translateX(0) translateY(0) scale(1)',
            opacity: '0.1',
          },
          '25%': { 
            transform: 'translateX(20px) translateY(-10px) scale(1.1)',
            opacity: '0.2',
          },
          '50%': { 
            transform: 'translateX(-10px) translateY(15px) scale(0.9)',
            opacity: '0.15',
          },
          '75%': { 
            transform: 'translateX(15px) translateY(-5px) scale(1.05)',
            opacity: '0.25',
          },
        },
        'light-ray-dance': {
          '0%, 100%': { 
            transform: 'translateX(0) rotate(0deg)',
            opacity: '0.3',
          },
          '25%': { 
            transform: 'translateX(10px) rotate(2deg)',
            opacity: '0.6',
          },
          '50%': { 
            transform: 'translateX(-5px) rotate(-1deg)',
            opacity: '0.4',
          },
          '75%': { 
            transform: 'translateX(8px) rotate(1.5deg)',
            opacity: '0.7',
          },
        },
        'enhanced-bubble-rise': {
          '0%': {
            transform: 'translateY(100vh) scale(0) rotate(0deg)',
            opacity: '0',
          },
          '10%': {
            opacity: '1',
            transform: 'translateY(90vh) scale(1) rotate(45deg)',
          },
          '30%': {
            transform: 'translateY(70vh) scale(1.2) rotate(90deg) translateX(20px)',
          },
          '50%': {
            transform: 'translateY(50vh) scale(1) rotate(180deg) translateX(-15px)',
          },
          '70%': {
            transform: 'translateY(30vh) scale(0.8) rotate(270deg) translateX(25px)',
          },
          '90%': {
            opacity: '1',
            transform: 'translateY(10vh) scale(1.1) rotate(315deg)',
          },
          '100%': {
            transform: 'translateY(-50px) scale(0) rotate(360deg) translateX(-10px)',
            opacity: '0',
          },
        },
        'large-fish-swim': {
          '0%': {
            transform: 'translateX(-150px) scaleX(1) translateY(0)',
            opacity: '0',
          },
          '5%': {
            opacity: '1',
          },
          '20%': {
            transform: 'translateX(20vw) scaleX(1) translateY(-30px) rotate(5deg)',
          },
          '40%': {
            transform: 'translateX(40vw) scaleX(-1) translateY(20px) rotate(-3deg)',
          },
          '60%': {
            transform: 'translateX(60vw) scaleX(-1) translateY(-10px) rotate(2deg)',
          },
          '80%': {
            transform: 'translateX(80vw) scaleX(1) translateY(15px) rotate(-1deg)',
          },
          '95%': {
            opacity: '1',
          },
          '100%': {
            transform: 'translateX(calc(100vw + 150px)) scaleX(1) translateY(0)',
            opacity: '0',
          },
        },
        'school-swim': {
          '0%': {
            transform: 'translateX(-80px) scaleX(1) translateY(0)',
            opacity: '0',
          },
          '8%': {
            opacity: '1',
          },
          '25%': {
            transform: 'translateX(25vw) scaleX(1) translateY(-15px)',
          },
          '50%': {
            transform: 'translateX(50vw) scaleX(-1) translateY(10px)',
          },
          '75%': {
            transform: 'translateX(75vw) scaleX(-1) translateY(-8px)',
          },
          '92%': {
            opacity: '1',
          },
          '100%': {
            transform: 'translateX(calc(100vw + 80px)) scaleX(-1) translateY(0)',
            opacity: '0',
          },
        },
        'jellyfish-drift': {
          '0%, 100%': {
            transform: 'translateY(0) translateX(0) rotate(0deg)',
          },
          '25%': {
            transform: 'translateY(-40px) translateX(20px) rotate(5deg)',
          },
          '50%': {
            transform: 'translateY(-20px) translateX(-15px) rotate(0deg)',
          },
          '75%': {
            transform: 'translateY(-60px) translateX(25px) rotate(-3deg)',
          },
        },
        'turtle-glide': {
          '0%': {
            transform: 'translateX(-200px) scaleX(1) translateY(0) rotate(0deg)',
            opacity: '0',
          },
          '10%': {
            opacity: '1',
          },
          '30%': {
            transform: 'translateX(30vw) scaleX(1) translateY(-20px) rotate(2deg)',
          },
          '70%': {
            transform: 'translateX(70vw) scaleX(-1) translateY(10px) rotate(-1deg)',
          },
          '90%': {
            opacity: '1',
          },
          '100%': {
            transform: 'translateX(calc(100vw + 200px)) scaleX(-1) translateY(0) rotate(0deg)',
            opacity: '0',
          },
        },
        'dolphin-pod-swim': {
          '0%': {
            transform: 'translateX(0)',
          },
          '100%': {
            transform: 'translateX(calc(100vw + 400px))',
          },
        },
        'dolphin-jump': {
          '0%, 100%': {
            transform: 'translateY(0) rotate(0deg)',
          },
          '50%': {
            transform: 'translateY(-50px) rotate(15deg)',
          },
        },
        'seaweed-sway': {
          '0%, 100%': { transform: 'rotate(-8deg)' },
          '50%': { transform: 'rotate(8deg)' },
        },
        'anemone-pulse': {
          '0%, 100%': { 
            transform: 'scale(1) rotate(0deg)', 
          },
          '50%': { 
            transform: 'scale(1.2) rotate(5deg)', 
          },
        },
        'plankton-drift': {
          '0%': {
            transform: 'translateX(0) translateY(0) scale(1)',
            opacity: '0.3',
          },
          '25%': {
            transform: 'translateX(20px) translateY(-10px) scale(1.5)',
            opacity: '0.8',
          },
          '50%': {
            transform: 'translateX(-15px) translateY(15px) scale(0.8)',
            opacity: '0.5',
          },
          '75%': {
            transform: 'translateX(25px) translateY(-5px) scale(1.2)',
            opacity: '0.9',
          },
          '100%': {
            transform: 'translateX(0) translateY(0) scale(1)',
            opacity: '0.3',
          },
        },
        'caustic-movement': {
          '0%, 100%': { 
            transform: 'translateX(0) translateY(0)',
            opacity: '0.08',
          },
          '25%': { 
            transform: 'translateX(30px) translateY(-15px)',
            opacity: '0.15',
          },
          '50%': { 
            transform: 'translateX(-20px) translateY(20px)',
            opacity: '0.12',
          },
          '75%': { 
            transform: 'translateX(25px) translateY(-10px)',
            opacity: '0.18',
          },
        },
        'enhanced-particle-float': {
          '0%': {
            transform: 'translateX(0) translateY(0) rotate(0deg) scale(1)',
            opacity: '0.3',
          },
          '25%': {
            transform: 'translateX(15px) translateY(-20px) rotate(90deg) scale(1.2)',
            opacity: '0.8',
          },
          '50%': {
            transform: 'translateX(-10px) translateY(25px) rotate(180deg) scale(0.8)',
            opacity: '0.6',
          },
          '75%': {
            transform: 'translateX(20px) translateY(-15px) rotate(270deg) scale(1.1)',
            opacity: '0.9',
          },
          '100%': {
            transform: 'translateX(0) translateY(0) rotate(360deg) scale(1)',
            opacity: '0.3',
          },
        },
        'chat-fish-swim': {
          '0%': {
            transform: 'translateX(-100px) scaleX(1) translateY(0)',
            opacity: '0',
          },
          '5%': {
            opacity: '1',
          },
          '25%': {
            transform: 'translateX(25vw) scaleX(1) translateY(-20px)',
          },
          '50%': {
            transform: 'translateX(50vw) scaleX(-1) translateY(15px)',
          },
          '75%': {
            transform: 'translateX(75vw) scaleX(-1) translateY(-10px)',
          },
          '95%': {
            opacity: '1',
          },
          '100%': {
            transform: 'translateX(calc(100vw + 100px)) scaleX(-1) translateY(0)',
            opacity: '0',
          },
        },
        'chat-jellyfish-float': {
          '0%, 100%': {
            transform: 'translateY(0) translateX(0) rotate(0deg)',
          },
          '25%': {
            transform: 'translateY(-30px) translateX(15px) rotate(3deg)',
          },
          '50%': {
            transform: 'translateY(-15px) translateX(-10px) rotate(0deg)',
          },
          '75%': {
            transform: 'translateY(-45px) translateX(20px) rotate(-2deg)',
          },
        },
        'chat-turtle-glide': {
          '0%': {
            transform: 'translateX(-150px) scaleX(1) translateY(0)',
            opacity: '0',
          },
          '8%': {
            opacity: '1',
          },
          '92%': {
            opacity: '1',
          },
          '100%': {
            transform: 'translateX(calc(100vw + 150px)) scaleX(-1) translateY(0)',
            opacity: '0',
          },
        },
        'chat-bubble-rise': {
          '0%': {
            transform: 'translateY(100vh) scale(0) rotate(0deg)',
            opacity: '0',
          },
          '10%': {
            opacity: '1',
            transform: 'translateY(90vh) scale(1) rotate(45deg)',
          },
          '50%': {
            transform: 'translateY(50vh) scale(1.1) rotate(180deg) translateX(15px)',
          },
          '90%': {
            opacity: '1',
          },
          '100%': {
            transform: 'translateY(-50px) scale(0) rotate(360deg) translateX(-15px)',
            opacity: '0',
          },
        },
        'floor-coral-sway': {
          '0%, 100%': { transform: 'rotate(-2deg) scale(1)' },
          '50%': { transform: 'rotate(2deg) scale(1.03)' },
        },
        'floor-seaweed-sway': {
          '0%, 100%': { transform: 'rotate(-6deg)' },
          '50%': { transform: 'rotate(6deg)' },
        },
      },
    },
  },
  plugins: [],
};