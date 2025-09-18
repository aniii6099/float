import React, { useEffect, useRef } from 'react';
import { Bot, User } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { Message } from './ChatInterface';

interface MessageAreaProps {
  messages: Message[];
}

const MessageArea: React.FC<MessageAreaProps> = ({ messages }) => {
  const { theme } = useTheme();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
            theme === 'dark'
              ? 'bg-gradient-to-br from-cyan-500 to-blue-600'
              : 'bg-gradient-to-br from-blue-500 to-cyan-500'
          } shadow-lg`}>
            <Bot className="w-8 h-8 text-white" />
          </div>
          <h3 className={`text-xl font-semibold ${
            theme === 'dark' ? 'text-white' : 'text-slate-800'
          }`}>
            Welcome to Float Chat! 🌊
          </h3>
          <p className={`text-center max-w-md ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            I'm Float, your AI ocean companion. Start a conversation and let's dive deep into any topic! 🐠
          </p>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              {/* Avatar */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.type === 'user'
                  ? theme === 'dark'
                    ? 'bg-gradient-to-br from-purple-500 to-pink-600'
                    : 'bg-gradient-to-br from-purple-400 to-pink-500'
                  : theme === 'dark'
                    ? 'bg-gradient-to-br from-cyan-500 to-blue-600'
                    : 'bg-gradient-to-br from-blue-500 to-cyan-500'
              } shadow-lg`}>
                {message.type === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>

              {/* Message Content */}
              <div className={`flex-1 max-w-3xl ${
                message.type === 'user' ? 'text-right' : ''
              }`}>
                <div className={`inline-block px-6 py-4 rounded-2xl shadow-lg backdrop-blur-sm ${
                  message.type === 'user'
                    ? theme === 'dark'
                      ? 'bg-gradient-to-r from-purple-600/80 to-pink-600/80 text-white'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : theme === 'dark'
                      ? 'bg-slate-800/80 text-slate-200 border border-slate-700'
                      : 'bg-white/80 text-slate-800 border border-white/50'
                } ${message.type === 'user' ? 'rounded-br-sm' : 'rounded-bl-sm'}`}>
                  <p className="whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>
                </div>
                <p className={`text-xs mt-2 ${
                  theme === 'dark' ? 'text-slate-500' : 'text-slate-500'
                }`}>
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
};

export default MessageArea;