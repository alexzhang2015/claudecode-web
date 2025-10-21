import { useState, useRef, useEffect } from 'react';
import { useChatContext } from '../context/ChatContext';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import './Chat.css';

const Chat = () => {
  const { clearChat, selectedAgent } = useChatContext();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleClear = () => {
    clearChat();
    setShowClearConfirm(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-title">
          <h2>Conversation</h2>
          {selectedAgent && (
            <span className="selected-agent-badge">
              Chatting with: {selectedAgent.name}
            </span>
          )}
        </div>
        <button
          className="clear-button"
          onClick={() => setShowClearConfirm(true)}
        >
          Clear Chat
        </button>
      </div>

      <MessageList />
      <MessageInput />

      {showClearConfirm && (
        <div className="modal-overlay" onClick={() => setShowClearConfirm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Clear Chat History?</h3>
            <p>This will delete all messages in the current session.</p>
            <div className="modal-buttons">
              <button className="button-cancel" onClick={() => setShowClearConfirm(false)}>
                Cancel
              </button>
              <button className="button-confirm" onClick={handleClear}>
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
