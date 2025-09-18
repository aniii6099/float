import React, { useState, useRef } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

interface ChatBoxProps {
  onSendMessage: (content: string) => void;
}

const ChatBox: React.FC<ChatBoxProps> = ({ onSendMessage }) => {
  const { theme } = useTheme();
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Here you would implement actual speech recognition
    if (!isRecording) {
      // Start recording
      console.log('Starting voice recording...');
    } else {
      // Stop recording
      console.log('Stopping voice recording...');
    }
  };

  return (
    <div className={`p-6 border-t backdrop-blur-sm ${
      theme === 'dark'
        ? 'bg-slate-900/50 border-slate-700'
        : 'bg-white/50 border-white/30'
    }`}>
      <div className="max-w-4xl mx-auto">
        <div className={`relative flex items-end space-x-4 p-4 rounded-2xl border-2 backdrop-blur-sm transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-slate-800/50 border-slate-600 focus-within:border-cyan-500'
            : 'bg-white/70 border-white/50 focus-within:border-blue-500'
        } shadow-lg`}>
          
          {/* Voice Recording Button */}
          <button
            onClick={toggleRecording}
            className={`p-3 rounded-full transition-all duration-200 ${
              isRecording
                ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                : theme === 'dark'
                ? 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-600'
            } shadow-lg hover:shadow-xl transform hover:scale-105`}
            title={isRecording ? 'Stop recording' : 'Start voice message'}
          >
            {isRecording ? (
              <MicOff className="w-5 h-5" />
            ) : (
              <Mic className="w-5 h-5" />
            )}
          </button>

          {/* Text Input */}
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleTextareaChange}
              onKeyPress={handleKeyPress}
              placeholder={isRecording ? "Recording..." : "Type your message... (Press Enter to send)"}
              disabled={isRecording}
              className={`w-full resize-none bg-transparent border-none outline-none text-base leading-relaxed ${
                theme === 'dark' ? 'text-white placeholder-slate-400' : 'text-slate-800 placeholder-slate-500'
              } ${isRecording ? 'opacity-50' : ''}`}
              rows={1}
              style={{ maxHeight: '150px', minHeight: '24px' }}
            />
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!message.trim() || isRecording}
            className={`p-3 rounded-full transition-all duration-200 ${
              message.trim() && !isRecording
                ? theme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white'
                : theme === 'dark'
                ? 'bg-slate-700 text-slate-500'
                : 'bg-gray-200 text-gray-400'
            } shadow-lg hover:shadow-xl transform hover:scale-105 disabled:hover:scale-100`}
            title="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {/* Recording Indicator */}
        {isRecording && (
          <div className="flex items-center justify-center mt-4 space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className={`text-sm ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Recording... Click the mic button to stop
            </span>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatBox;