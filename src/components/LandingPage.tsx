import React, { useState, useEffect } from 'react';
import { Waves, MessageCircle, Fish } from 'lucide-react';
import { getRandomOceanContent } from '../data/oceanFacts';

interface LandingPageProps {
  onStartChat: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartChat }) => {
  const [oceanContent, setOceanContent] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    setOceanContent(getRandomOceanContent());
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
      {/* Animated Ocean Background */}
      <div className="absolute inset-0">
        {/* Deep Ocean Layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/30 to-blue-950/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
        
        {/* Caustic Light Effects */}
        <div className="absolute inset-0 opacity-40">
          <div className="caustic-light caustic-1"></div>
          <div className="caustic-light caustic-2"></div>
          <div className="caustic-light caustic-3"></div>
        </div>
        
        {/* Volumetric Light Rays */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="light-ray"
              style={{
                left: `${10 + i * 12}%`,
                animationDelay: `${i * 0.5}s`,
                transform: `rotate(${-10 + i * 3}deg)`
              }}
            />
          ))}
        </div>
        
        <div className="absolute inset-0 opacity-30">
          <div className="ocean-wave wave1" style={{ height: '120px' }}></div>
          <div className="ocean-wave wave2" style={{ height: '100px' }}></div>
          <div className="ocean-wave wave3" style={{ height: '80px' }}></div>
          <div className="ocean-wave wave4" style={{ height: '60px' }}></div>
        </div>
        
        {/* Enhanced Bubble System */}
        <div className="bubble-system">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="ocean-bubble"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 15}s`,
                animationDuration: `${10 + Math.random() * 15}s`,
                width: `${4 + Math.random() * 12}px`,
                height: `${4 + Math.random() * 12}px`
              }}
            />
          ))}
        </div>
        
        {/* Marine Life Ecosystem */}
        <div className="marine-life">
          {/* Large Fish */}
          {[...Array(6)].map((_, i) => (
            <div
              key={`large-fish-${i}`}
              className="large-fish"
              style={{
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 3}s`,
                animationDuration: `${20 + Math.random() * 10}s`
              }}
            >
              🐟
            </div>
          ))}
          
          {/* School of Small Fish */}
          {[...Array(15)].map((_, i) => (
            <div
              key={`small-fish-${i}`}
              className="small-fish-school"
              style={{
                top: `${30 + Math.random() * 40}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${15 + Math.random() * 8}s`
              }}
            >
              🐠
            </div>
          ))}
          
          {/* Jellyfish */}
          {[...Array(4)].map((_, i) => (
            <div
              key={`jellyfish-${i}`}
              className="floating-jellyfish"
              style={{
                left: `${10 + i * 25}%`,
                top: `${20 + Math.random() * 30}%`,
                animationDelay: `${i * 2}s`
              }}
            >
              🎐
            </div>
          ))}
          
          {/* Sea Turtles */}
          {[...Array(2)].map((_, i) => (
            <div
              key={`turtle-${i}`}
              className="sea-turtle"
              style={{
                top: `${40 + i * 20}%`,
                animationDelay: `${i * 8}s`,
                animationDuration: `${25 + i * 5}s`
              }}
            >
              🐢
            </div>
          ))}
          
          {/* Dolphins */}
          <div className="dolphin-pod">
            {[...Array(3)].map((_, i) => (
              <div
                key={`dolphin-${i}`}
                className="dolphin"
                style={{
                  animationDelay: `${i * 1.5}s`,
                  transform: `translateY(${i * 20}px)`
                }}
              >
                🐬
              </div>
            ))}
          </div>
        </div>
        
        {/* Ocean Floor */}
        <div className="ocean-floor">
          {/* Coral Reef */}
          {[...Array(12)].map((_, i) => (
            <div
              key={`coral-${i}`}
              className="coral-piece"
              style={{
                left: `${i * 8 + Math.random() * 5}%`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              {['🪸', '🌿', '🪴'][Math.floor(Math.random() * 3)]}
            </div>
          ))}
          
          {/* Seaweed Forest */}
          {[...Array(20)].map((_, i) => (
            <div
              key={`seaweed-${i}`}
              className="seaweed-strand"
              style={{
                left: `${i * 5}%`,
                height: `${60 + Math.random() * 40}px`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
          
          {/* Sea Anemones */}
          {[...Array(8)].map((_, i) => (
            <div
              key={`anemone-${i}`}
              className="sea-anemone"
              style={{
                left: `${10 + i * 12}%`,
                animationDelay: `${i * 0.8}s`
              }}
            >
              🌺
            </div>
          ))}
        </div>
        
        {/* Floating Plankton */}
        <div className="plankton-field">
          {[...Array(100)].map((_, i) => (
            <div
              key={`plankton-${i}`}
              className="plankton-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 20}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
        
        {/* Animated Water Ripples */}
        <div className="water-ripples">
          <div className="ripple ripple-1"></div>
          <div className="ripple ripple-2"></div>
          <div className="ripple ripple-3"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`relative z-10 min-h-screen flex flex-col items-center justify-center px-6 transform transition-all duration-1000 ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        
        {/* Logo/Icon Area */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-lg border border-white/30 shadow-2xl floating-icon">
            <Fish className="w-12 h-12 text-white animate-pulse" />
          </div>
          <div className="absolute -inset-4 rounded-full bg-white/10 animate-ping"></div>
        </div>

        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-bold text-white text-center mb-6 tracking-wide">
          <span className="inline-block animate-wave-text">Welcome</span>{' '}
          <span className="inline-block animate-wave-text" style={{ animationDelay: '0.1s' }}>to</span>{' '}
          <span className="inline-block animate-wave-text text-cyan-300" style={{ animationDelay: '0.2s' }}>Flat</span>{' '}
          <span className="inline-block animate-wave-text text-cyan-300" style={{ animationDelay: '0.3s' }}>Chat</span>
        </h1>

        {/* Ocean Fact/Quote */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-start space-x-4">
              <Waves className="w-8 h-8 text-cyan-300 flex-shrink-0 mt-1 animate-bounce" />
              <p className="text-lg md:text-xl text-white leading-relaxed font-medium">
                {oceanContent}
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action Button */}
        <button
          onClick={onStartChat}
          className="group relative px-12 py-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xl font-bold rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 border-2 border-white/30 hover:border-white/50"
        >
          <div className="flex items-center space-x-3">
            <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
            <span>Chat with Float</span>
          </div>
          <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 opacity-30 group-hover:opacity-50 blur-lg transition-opacity duration-300"></div>
        </button>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 left-10 text-white/60">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span className="text-sm">Dive into conversations</span>
          </div>
        </div>

        <div className="absolute bottom-10 right-10 text-white/60">
          <div className="flex items-center space-x-2">
            <span className="text-sm">Explore the depths</span>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .caustic-light {
          position: absolute;
          width: 100%;
          height: 100%;
          background: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3e%3cpath d='M20,20 Q40,10 60,20 T100,20 L100,40 Q80,30 60,40 T20,40 Z' fill='%23ffffff' opacity='0.1'/%3e%3c/svg%3e");
          background-size: 200px 100px;
          animation: caustic-shimmer 8s infinite ease-in-out;
        }
        
        .caustic-1 { animation-delay: 0s; }
        .caustic-2 { animation-delay: 2s; transform: scaleX(-1); }
        .caustic-3 { animation-delay: 4s; transform: scaleY(-1); }
        
        @keyframes caustic-shimmer {
          0%, 100% { 
            transform: translateX(0) translateY(0) scale(1);
            opacity: 0.1;
          }
          25% { 
            transform: translateX(20px) translateY(-10px) scale(1.1);
            opacity: 0.2;
          }
          50% { 
            transform: translateX(-10px) translateY(15px) scale(0.9);
            opacity: 0.15;
          }
          75% { 
            transform: translateX(15px) translateY(-5px) scale(1.05);
            opacity: 0.25;
          }
        }
        
        .light-ray {
          position: absolute;
          top: -50px;
          width: 3px;
          height: 120vh;
          background: linear-gradient(to bottom, 
            rgba(255,255,255,0.3) 0%,
            rgba(135,206,250,0.2) 30%,
            rgba(100,149,237,0.1) 60%,
            transparent 100%
          );
          animation: light-ray-dance 12s infinite ease-in-out;
          filter: blur(1px);
        }
        
        @keyframes light-ray-dance {
          0%, 100% { 
            transform: translateX(0) rotate(0deg);
            opacity: 0.3;
          }
          25% { 
            transform: translateX(10px) rotate(2deg);
            opacity: 0.6;
          }
          50% { 
            transform: translateX(-5px) rotate(-1deg);
            opacity: 0.4;
          }
          75% { 
            transform: translateX(8px) rotate(1.5deg);
            opacity: 0.7;
          }
        }
        
        .ocean-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          background: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 1200 120'%3e%3cpath d='M0,60 C150,80 350,40 600,60 C850,80 1050,40 1200,60 L1200,120 L0,120 Z' fill='%23ffffff15'/%3e%3c/svg%3e");
          background-size: 1200px 120px;
          animation: wave-animation 10s infinite linear;
          filter: blur(0.5px);
        }

        .wave2 {
          animation-duration: 15s;
          animation-direction: reverse;
          opacity: 0.7;
        }

        .wave3 {
          animation-duration: 20s;
          opacity: 0.5;
        }
        
        .wave4 {
          animation-duration: 25s;
          animation-direction: reverse;
          opacity: 0.3;
        }

        @keyframes wave-animation {
          0% { background-position-x: 0; }
          100% { background-position-x: 1200px; }
        }

        .ocean-bubble {
          position: absolute;
          background: radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(135,206,250,0.4) 40%, rgba(100,149,237,0.2) 70%, transparent 100%);
          border-radius: 50%;
          animation: enhanced-bubble-rise infinite linear;
          box-shadow: 
            0 0 10px rgba(255,255,255,0.4),
            inset 0 0 10px rgba(255,255,255,0.2);
        }

        @keyframes enhanced-bubble-rise {
          0% {
            transform: translateY(100vh) scale(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(90vh) scale(1) rotate(45deg);
          }
          30% {
            transform: translateY(70vh) scale(1.2) rotate(90deg) translateX(20px);
          }
          50% {
            transform: translateY(50vh) scale(1) rotate(180deg) translateX(-15px);
          }
          70% {
            transform: translateY(30vh) scale(0.8) rotate(270deg) translateX(25px);
          }
          90% {
            opacity: 1;
            transform: translateY(10vh) scale(1.1) rotate(315deg);
          }
          100% {
            transform: translateY(-50px) scale(0) rotate(360deg) translateX(-10px);
            opacity: 0;
          }
        }
        
        .large-fish {
          position: absolute;
          font-size: 32px;
          animation: large-fish-swim infinite linear;
          z-index: 5;
          filter: drop-shadow(0 0 15px rgba(100,149,237,0.6));
        }
        
        @keyframes large-fish-swim {
          0% {
            transform: translateX(-150px) scaleX(1) translateY(0);
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          20% {
            transform: translateX(20vw) scaleX(1) translateY(-30px) rotate(5deg);
          }
          40% {
            transform: translateX(40vw) scaleX(-1) translateY(20px) rotate(-3deg);
          }
          60% {
            transform: translateX(60vw) scaleX(-1) translateY(-10px) rotate(2deg);
          }
          80% {
            transform: translateX(80vw) scaleX(1) translateY(15px) rotate(-1deg);
          }
          95% {
            opacity: 1;
          }
          100% {
            transform: translateX(calc(100vw + 150px)) scaleX(1) translateY(0);
            opacity: 0;
          }
        }
        
        .small-fish-school {
          position: absolute;
          font-size: 16px;
          animation: school-swim infinite linear;
          z-index: 4;
          filter: drop-shadow(0 0 8px rgba(135,206,250,0.5));
        }
        
        @keyframes school-swim {
          0% {
            transform: translateX(-80px) scaleX(1) translateY(0);
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          25% {
            transform: translateX(25vw) scaleX(1) translateY(-15px);
          }
          50% {
            transform: translateX(50vw) scaleX(-1) translateY(10px);
          }
          75% {
            transform: translateX(75vw) scaleX(-1) translateY(-8px);
          }
          92% {
            opacity: 1;
          }
          100% {
            transform: translateX(calc(100vw + 80px)) scaleX(-1) translateY(0);
            opacity: 0;
          }
        }
        
        .floating-jellyfish {
          position: absolute;
          font-size: 28px;
          animation: jellyfish-drift 15s infinite ease-in-out;
          z-index: 3;
          filter: drop-shadow(0 0 20px rgba(147,197,253,0.7));
        }
        
        @keyframes jellyfish-drift {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          25% {
            transform: translateY(-40px) translateX(20px) rotate(5deg);
          }
          50% {
            transform: translateY(-20px) translateX(-15px) rotate(0deg);
          }
          75% {
            transform: translateY(-60px) translateX(25px) rotate(-3deg);
          }
        }
        
        .sea-turtle {
          position: absolute;
          font-size: 36px;
          animation: turtle-glide infinite linear;
          z-index: 6;
          filter: drop-shadow(0 0 25px rgba(34,197,94,0.6));
        }
        
        @keyframes turtle-glide {
          0% {
            transform: translateX(-200px) scaleX(1) translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          30% {
            transform: translateX(30vw) scaleX(1) translateY(-20px) rotate(2deg);
          }
          70% {
            transform: translateX(70vw) scaleX(-1) translateY(10px) rotate(-1deg);
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateX(calc(100vw + 200px)) scaleX(-1) translateY(0) rotate(0deg);
            opacity: 0;
          }
        }
        
        .dolphin-pod {
          position: absolute;
          top: 25%;
          left: -200px;
          animation: dolphin-pod-swim 30s infinite linear;
          z-index: 7;
        }
        
        .dolphin {
          position: absolute;
          font-size: 40px;
          animation: dolphin-jump 3s infinite ease-in-out;
          filter: drop-shadow(0 0 30px rgba(59,130,246,0.8));
        }
        
        @keyframes dolphin-pod-swim {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(100vw + 400px));
          }
        }
        
        @keyframes dolphin-jump {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-50px) rotate(15deg);
          }
        }
        
        .coral-piece {
          position: absolute;
          bottom: 0;
          font-size: 24px;
          animation: coral-sway 8s infinite ease-in-out;
          transform-origin: bottom center;
          z-index: 2;
          filter: drop-shadow(0 0 15px rgba(255,127,80,0.6));
        }
        
        @keyframes coral-sway {
          0%, 100% { 
            transform: rotate(-3deg) scale(1); 
          }
          50% { 
            transform: rotate(3deg) scale(1.05); 
          }
        }
        
        .seaweed-strand {
          position: absolute;
          bottom: 0;
          width: 6px;
          background: linear-gradient(to top, 
            #1e3a8a 0%,
            #3b82f6 30%,
            #10b981 60%,
            #34d399 100%
          );
          border-radius: 3px 3px 0 0;
          animation: seaweed-sway 6s infinite ease-in-out;
          transform-origin: bottom center;
          z-index: 1;
          box-shadow: 0 0 10px rgba(16,185,129,0.4);
        }
        
        .seaweed-strand::before {
          content: '';
          position: absolute;
          top: 30%;
          left: -2px;
          width: 4px;
          height: 40%;
          background: linear-gradient(to top, #10b981, #34d399);
          border-radius: 2px;
          animation: seaweed-sway 4s infinite ease-in-out reverse;
        }
        
        @keyframes seaweed-sway {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(8deg); }
        }
        
        .sea-anemone {
          position: absolute;
          bottom: 0;
          font-size: 20px;
          animation: anemone-pulse 4s infinite ease-in-out;
          z-index: 2;
          filter: drop-shadow(0 0 12px rgba(236,72,153,0.6));
        }
        
        @keyframes anemone-pulse {
          0%, 100% { 
            transform: scale(1) rotate(0deg); 
          }
          50% { 
            transform: scale(1.2) rotate(5deg); 
          }
        }
        
        .plankton-particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgba(255,255,255,0.6);
          border-radius: 50%;
          animation: plankton-drift infinite linear;
          box-shadow: 0 0 4px rgba(255,255,255,0.8);
        }
        
        @keyframes plankton-drift {
          0% {
            transform: translateX(0) translateY(0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translateX(20px) translateY(-10px) scale(1.5);
            opacity: 0.8;
          }
          50% {
            transform: translateX(-15px) translateY(15px) scale(0.8);
            opacity: 0.5;
          }
          75% {
            transform: translateX(25px) translateY(-5px) scale(1.2);
            opacity: 0.9;
          }
          100% {
            transform: translateX(0) translateY(0) scale(1);
            opacity: 0.3;
          }
        }
        
        .water-ripples {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 10;
        }
        
        .ripple {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: ripple-expand 4s infinite ease-out;
        }
        
        .ripple-1 {
          width: 200px;
          height: 200px;
          top: 20%;
          left: 30%;
          animation-delay: 0s;
        }
        
        .ripple-2 {
          width: 150px;
          height: 150px;
          top: 60%;
          left: 70%;
          animation-delay: 1.5s;
        }
        
        .ripple-3 {
          width: 180px;
          height: 180px;
          top: 40%;
          left: 10%;
          animation-delay: 3s;
        }
        
        @keyframes ripple-expand {
          0% {
            transform: scale(0);
            opacity: 0.8;
          }
          50% {
            opacity: 0.4;
          }
          100% {
            transform: scale(3);
            opacity: 0;
          }
        }
        
        .ocean-floor {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 150px;
          background: linear-gradient(to top, 
            #0f172a 0%,
            #1e293b 30%,
            rgba(30,41,59,0.8) 70%,
            transparent 100%
          );
          z-index: 1;
        }
        
        .marine-life {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        
        .bubble-system {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        
        .plankton-field {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .floating-icon {
          animation: floating 3s ease-in-out infinite;
        }

        @keyframes floating {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-wave-text {
          animation: wave-text 2s ease-in-out infinite;
        }

        @keyframes wave-text {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;