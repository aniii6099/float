import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Sidebar from './Sidebar';
import ChatBox from './ChatBox';
import MessageArea from './MessageArea';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../hooks/useTheme';

interface ChatInterfaceProps {
  onBackToLanding: () => void;
}

export interface Message {
  id: string;
  content: string;
  type: 'user' | 'assistant';
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  name: string;
  messages: Message[];
  createdAt: Date;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onBackToLanding }) => {
  const { theme } = useTheme();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load sessions from localStorage
    const savedSessions = localStorage.getItem('chatSessions');
    if (savedSessions) {
      const parsed = JSON.parse(savedSessions);
      setSessions(parsed.map((s: any) => ({
        ...s,
        messages: s.messages.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        })),
        createdAt: new Date(s.createdAt)
      })));
    } else {
      // Create initial session
      const initialSession: ChatSession = {
        id: 'session-1',
        name: 'New Chat',
        messages: [],
        createdAt: new Date()
      };
      setSessions([initialSession]);
      setActiveSessionId(initialSession.id);
    }
    
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  useEffect(() => {
    // Save sessions to localStorage whenever they change
    if (sessions.length > 0) {
      localStorage.setItem('chatSessions', JSON.stringify(sessions));
    }
  }, [sessions]);

  const activeSession = sessions.find(s => s.id === activeSessionId);

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: `session-${Date.now()}`,
      name: 'New Chat',
      messages: [],
      createdAt: new Date()
    };
    setSessions([newSession, ...sessions]);
    setActiveSessionId(newSession.id);
  };

  const deleteSession = (sessionId: string) => {
    const updatedSessions = sessions.filter(s => s.id !== sessionId);
    setSessions(updatedSessions);
    
    if (activeSessionId === sessionId) {
      if (updatedSessions.length > 0) {
        setActiveSessionId(updatedSessions[0].id);
      } else {
        createNewSession();
      }
    }
  };

  const renameSession = (sessionId: string, newName: string) => {
    setSessions(sessions.map(s => 
      s.id === sessionId ? { ...s, name: newName } : s
    ));
  };

  const addMessage = (content: string, type: 'user' | 'assistant') => {
    if (!activeSessionId) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      content,
      type,
      timestamp: new Date()
    };

    setSessions(sessions.map(s => 
      s.id === activeSessionId 
        ? { 
            ...s, 
            messages: [...s.messages, newMessage],
            name: s.messages.length === 0 ? content.slice(0, 30) + (content.length > 30 ? '...' : '') : s.name
          }
        : s
    ));

    // Simulate AI response
    if (type === 'user') {
      setTimeout(() => {
        const aiResponse: Message = {
          id: `msg-${Date.now()}-ai`,
          content: `I'm Float, your AI ocean companion! I received your message: "${content}". How can I help you explore the depths of conversation today? 🌊`,
          type: 'assistant',
          timestamp: new Date()
        };

        setSessions(prev => prev.map(s => 
          s.id === activeSessionId 
            ? { ...s, messages: [...s.messages, aiResponse] }
            : s
        ));
      }, 1000 + Math.random() * 2000);
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900' 
        : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100'
    }`}>
      {/* Ocean Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Deep Ocean Atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-blue-950/40"></div>
        
        {/* Underwater Caustics */}
        <div className="absolute inset-0 opacity-30">
          <div className="underwater-caustic caustic-1"></div>
          <div className="underwater-caustic caustic-2"></div>
          <div className="underwater-caustic caustic-3"></div>
        </div>
        
        {/* Floating Debris and Particles */}
        <div className={`ocean-particles ${theme}`}>
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="ocean-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 25}s`,
                animationDuration: `${15 + Math.random() * 15}s`,
                width: `${2 + Math.random() * 6}px`,
                height: `${2 + Math.random() * 6}px`
              }}
            />
          ))}
        </div>
        
        {/* Enhanced Marine Life */}
        <div className="chat-marine-life">
          {/* Swimming Fish */}
          {[...Array(8)].map((_, i) => (
            <div
              key={`chat-fish-${i}`}
              className="chat-fish"
              style={{
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 4}s`,
                animationDuration: `${18 + Math.random() * 8}s`,
                fontSize: `${16 + Math.random() * 8}px`
              }}
            >
              {['🐠', '🐟', '🐡'][Math.floor(Math.random() * 3)]}
            </div>
          ))}
          
          {/* Jellyfish */}
          {[...Array(3)].map((_, i) => (
            <div
              key={`chat-jellyfish-${i}`}
              className="chat-jellyfish"
              style={{
                left: `${20 + i * 30}%`,
                top: `${15 + Math.random() * 25}%`,
                animationDelay: `${i * 3}s`
              }}
            >
              🎐
            </div>
          ))}
          
          {/* Sea Turtles */}
          <div
            className="chat-turtle"
            style={{
              top: '45%',
              animationDelay: '5s',
              animationDuration: '35s'
            }}
          >
            🐢
          </div>
        </div>
        
        {/* Underwater Currents */}
        <div className="underwater-currents">
          {[...Array(6)].map((_, i) => (
            <div
              key={`current-${i}`}
              className="current-stream"
              style={{
                top: `${15 + i * 15}%`,
                animationDelay: `${i * 2}s`,
                animationDuration: `${8 + i}s`
              }}
            />
          ))}
        </div>
        
        {/* Bubble Streams */}
        <div className="bubble-streams">
          {[...Array(25)].map((_, i) => (
            <div
              key={`bubble-${i}`}
              className="chat-bubble"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 12}s`,
                animationDuration: `${8 + Math.random() * 8}s`,
                width: `${3 + Math.random() * 8}px`,
                height: `${3 + Math.random() * 8}px`
              }}
            />
          ))}
        </div>
        
        {/* Ocean Floor Elements */}
        <div className="chat-ocean-floor">
          {/* Coral */}
          {[...Array(6)].map((_, i) => (
            <div
              key={`floor-coral-${i}`}
              className="floor-coral"
              style={{
                left: `${10 + i * 15}%`,
                animationDelay: `${i * 0.8}s`
              }}
            >
              🪸
            </div>
          ))}
          
          {/* Seaweed */}
          {[...Array(12)].map((_, i) => (
            <div
              key={`floor-seaweed-${i}`}
              className="floor-seaweed"
              style={{
                left: `${i * 8}%`,
                height: `${40 + Math.random() * 30}px`,
                animationDelay: `${i * 0.3}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Header */}
      <div className={`relative z-20 flex items-center justify-between p-4 backdrop-blur-sm border-b transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-slate-900/50 border-slate-700' 
          : 'bg-white/50 border-white/30'
      }`}>
        <button
          onClick={onBackToLanding}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
            theme === 'dark'
              ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              : 'text-slate-700 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Ocean</span>
        </button>
        
        <h1 className={`text-xl font-bold ${
          theme === 'dark' ? 'text-white' : 'text-slate-800'
        }`}>
          Float Chat
        </h1>
        
        <ThemeToggle />
      </div>

      {/* Main Chat Area */}
      <div className={`relative z-10 flex h-[calc(100vh-80px)] transform transition-all duration-1000 ${
        isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
      }`}>
        {/* Sidebar */}
        <Sidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSessionSelect={setActiveSessionId}
          onNewSession={createNewSession}
          onDeleteSession={deleteSession}
          onRenameSession={renameSession}
        />

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <MessageArea messages={activeSession?.messages || []} />
          
          {/* Chat Input */}
          <ChatBox onSendMessage={(content) => addMessage(content, 'user')} />
        </div>
      </div>

      <style jsx>{`
        .underwater-caustic {
          position: absolute;
          width: 100%;
          height: 100%;
          background: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 100'%3e%3cpath d='M0,50 Q50,30 100,50 T200,50 L200,70 Q150,60 100,70 T0,70 Z' fill='%23ffffff' opacity='0.08'/%3e%3c/svg%3e");
          background-size: 300px 150px;
          animation: caustic-movement 10s infinite ease-in-out;
        }
        
        .caustic-1 { animation-delay: 0s; }
        .caustic-2 { animation-delay: 3s; transform: scaleX(-1); }
        .caustic-3 { animation-delay: 6s; transform: scaleY(-1); }
        
        @keyframes caustic-movement {
          0%, 100% { 
            transform: translateX(0) translateY(0);
            opacity: 0.08;
          }
          25% { 
            transform: translateX(30px) translateY(-15px);
            opacity: 0.15;
          }
          50% { 
            transform: translateX(-20px) translateY(20px);
            opacity: 0.12;
          }
          75% { 
            transform: translateX(25px) translateY(-10px);
            opacity: 0.18;
          }
        }
        
        .ocean-particles .ocean-particle {
          position: absolute;
          border-radius: 50%;
          animation: enhanced-particle-float infinite linear;
          box-shadow: 0 0 8px rgba(255,255,255,0.3);
        }

        .ocean-particles.light .ocean-particle {
          background: radial-gradient(circle, rgba(59,130,246,0.6) 0%, rgba(147,197,253,0.3) 70%, transparent 100%);
        }

        .ocean-particles.dark .ocean-particle {
          background: radial-gradient(circle, rgba(56,189,248,0.7) 0%, rgba(125,211,252,0.4) 70%, transparent 100%);
        }
        
        @keyframes enhanced-particle-float {
          0% {
            transform: translateX(0) translateY(0) rotate(0deg) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translateX(15px) translateY(-20px) rotate(90deg) scale(1.2);
            opacity: 0.8;
          }
          50% {
            transform: translateX(-10px) translateY(25px) rotate(180deg) scale(0.8);
            opacity: 0.6;
          }
          75% {
            transform: translateX(20px) translateY(-15px) rotate(270deg) scale(1.1);
            opacity: 0.9;
          }
          100% {
            transform: translateX(0) translateY(0) rotate(360deg) scale(1);
            opacity: 0.3;
          }
        }
        
        .chat-fish {
          position: absolute;
          animation: chat-fish-swim infinite linear;
          z-index: 5;
          filter: drop-shadow(0 0 12px rgba(59,130,246,0.6));
        }
        
        @keyframes chat-fish-swim {
          0% {
            transform: translateX(-100px) scaleX(1) translateY(0);
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          25% {
            transform: translateX(25vw) scaleX(1) translateY(-20px);
          }
          50% {
            transform: translateX(50vw) scaleX(-1) translateY(15px);
          }
          75% {
            transform: translateX(75vw) scaleX(-1) translateY(-10px);
          }
          95% {
            opacity: 1;
          }
          100% {
            transform: translateX(calc(100vw + 100px)) scaleX(-1) translateY(0);
            opacity: 0;
          }
        }
        
        .chat-jellyfish {
          position: absolute;
          font-size: 24px;
          animation: chat-jellyfish-float 12s infinite ease-in-out;
          z-index: 4;
          filter: drop-shadow(0 0 18px rgba(147,197,253,0.7));
        }
        
        @keyframes chat-jellyfish-float {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          25% {
            transform: translateY(-30px) translateX(15px) rotate(3deg);
          }
          50% {
            transform: translateY(-15px) translateX(-10px) rotate(0deg);
          }
          75% {
            transform: translateY(-45px) translateX(20px) rotate(-2deg);
          }
        }
        
        .chat-turtle {
          position: absolute;
          font-size: 32px;
          animation: chat-turtle-glide infinite linear;
          z-index: 6;
          filter: drop-shadow(0 0 20px rgba(34,197,94,0.7));
        }
        
        @keyframes chat-turtle-glide {
          0% {
            transform: translateX(-150px) scaleX(1) translateY(0);
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          92% {
            opacity: 1;
          }
          100% {
            transform: translateX(calc(100vw + 150px)) scaleX(-1) translateY(0);
            opacity: 0;
          }
        }
        
        .current-stream {
          position: absolute;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, 
            transparent 0%,
            rgba(56,189,248,0.3) 20%,
            rgba(147,197,253,0.5) 50%,
            rgba(56,189,248,0.3) 80%,
            transparent 100%
          );
          animation: current-flow infinite linear;
          filter: blur(1px);
        }
        
        @keyframes current-flow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .chat-bubble {
          position: absolute;
          background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(147,197,253,0.4) 60%, transparent 100%);
          border-radius: 50%;
          animation: chat-bubble-rise infinite linear;
          box-shadow: 0 0 8px rgba(255,255,255,0.4);
        }
        
        @keyframes chat-bubble-rise {
          0% {
            transform: translateY(100vh) scale(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(90vh) scale(1) rotate(45deg);
          }
          50% {
            transform: translateY(50vh) scale(1.1) rotate(180deg) translateX(15px);
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-50px) scale(0) rotate(360deg) translateX(-15px);
            opacity: 0;
          }
        }
        
        .chat-ocean-floor {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to top, 
            rgba(15,23,42,0.8) 0%,
            rgba(30,41,59,0.6) 50%,
            transparent 100%
          );
        }
        
        .floor-coral {
          position: absolute;
          bottom: 0;
          font-size: 20px;
          animation: floor-coral-sway 6s infinite ease-in-out;
          transform-origin: bottom center;
          filter: drop-shadow(0 0 12px rgba(255,127,80,0.6));
        }
        
        @keyframes floor-coral-sway {
          0%, 100% { transform: rotate(-2deg) scale(1); }
          50% { transform: rotate(2deg) scale(1.03); }
        }
        
        .floor-seaweed {
          position: absolute;
          bottom: 0;
          width: 4px;
          background: linear-gradient(to top, 
            #1e40af 0%,
            #3b82f6 40%,
            #10b981 80%,
            #34d399 100%
          );
          border-radius: 2px 2px 0 0;
          animation: floor-seaweed-sway 5s infinite ease-in-out;
          transform-origin: bottom center;
          box-shadow: 0 0 8px rgba(16,185,129,0.4);
        }
        
        @keyframes floor-seaweed-sway {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
      `}</style>
    </div>
  );
};

export default ChatInterface;