import React, { useState } from 'react';
import { Plus, MoreVertical, Edit2, Trash2, MessageSquare } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { ChatSession } from './ChatInterface';

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSessionSelect: (sessionId: string) => void;
  onNewSession: () => void;
  onDeleteSession: (sessionId: string) => void;
  onRenameSession: (sessionId: string, newName: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  activeSessionId,
  onSessionSelect,
  onNewSession,
  onDeleteSession,
  onRenameSession
}) => {
  const { theme } = useTheme();
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleRename = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setEditingSessionId(sessionId);
      setEditingName(session.name);
      setActiveDropdown(null);
    }
  };

  const confirmRename = () => {
    if (editingSessionId && editingName.trim()) {
      onRenameSession(editingSessionId, editingName.trim());
    }
    setEditingSessionId(null);
    setEditingName('');
  };

  const cancelRename = () => {
    setEditingSessionId(null);
    setEditingName('');
  };

  return (
    <div className={`w-80 h-full border-r backdrop-blur-sm transition-all duration-300 ${
      theme === 'dark'
        ? 'bg-slate-900/50 border-slate-700'
        : 'bg-white/50 border-white/30'
    }`}>
      {/* New Chat Button */}
      <div className="p-4 border-b border-current border-opacity-20">
        <button
          onClick={onNewSession}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white'
              : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white'
          } shadow-lg hover:shadow-xl transform hover:scale-105`}
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold">New Chat</span>
        </button>
      </div>

      {/* Chat Sessions */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <h3 className={`text-sm font-medium mb-4 ${
          theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
        }`}>
          Chat History
        </h3>
        
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`relative group rounded-xl transition-all duration-200 ${
              activeSessionId === session.id
                ? theme === 'dark'
                  ? 'bg-cyan-900/30 border border-cyan-500/30'
                  : 'bg-blue-100/70 border border-blue-300/50'
                : theme === 'dark'
                ? 'hover:bg-slate-800/50'
                : 'hover:bg-white/70'
            }`}
          >
            <div
              onClick={() => onSessionSelect(session.id)}
              className="flex items-center space-x-3 p-3 cursor-pointer"
            >
              <MessageSquare className={`w-5 h-5 flex-shrink-0 ${
                activeSessionId === session.id
                  ? theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                  : theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`} />
              
              {editingSessionId === session.id ? (
                <input
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={confirmRename}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') confirmRename();
                    if (e.key === 'Escape') cancelRename();
                  }}
                  className={`flex-1 bg-transparent border-b-2 outline-none ${
                    theme === 'dark'
                      ? 'border-cyan-400 text-white'
                      : 'border-blue-500 text-slate-800'
                  }`}
                  autoFocus
                />
              ) : (
                <span className={`flex-1 truncate text-sm ${
                  activeSessionId === session.id
                    ? theme === 'dark' ? 'text-white' : 'text-slate-800'
                    : theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  {session.name}
                </span>
              )}
            </div>

            {/* Dropdown Menu */}
            <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveDropdown(activeDropdown === session.id ? null : session.id);
                }}
                className={`p-1 rounded-lg transition-colors ${
                  theme === 'dark'
                    ? 'hover:bg-slate-700 text-slate-400'
                    : 'hover:bg-white/80 text-slate-600'
                }`}
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {activeDropdown === session.id && (
                <div className={`absolute right-0 top-8 w-32 rounded-lg shadow-lg border z-30 ${
                  theme === 'dark'
                    ? 'bg-slate-800 border-slate-600'
                    : 'bg-white border-gray-200'
                }`}>
                  <button
                    onClick={() => handleRename(session.id)}
                    className={`w-full flex items-center space-x-2 px-3 py-2 text-sm rounded-t-lg transition-colors ${
                      theme === 'dark'
                        ? 'hover:bg-slate-700 text-slate-300'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Rename</span>
                  </button>
                  <button
                    onClick={() => {
                      onDeleteSession(session.id);
                      setActiveDropdown(null);
                    }}
                    className={`w-full flex items-center space-x-2 px-3 py-2 text-sm rounded-b-lg transition-colors ${
                      theme === 'dark'
                        ? 'hover:bg-red-900/50 text-red-400'
                        : 'hover:bg-red-50 text-red-600'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Click outside to close dropdown */}
      {activeDropdown && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setActiveDropdown(null)}
        />
      )}
    </div>
  );
};

export default Sidebar;