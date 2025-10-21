import { useEffect, useRef } from 'react';
import { useChatContext } from '../context/ChatContext';
import './MessageList.css';

const MessageList = () => {
  const { messages, typingIndicator } = useChatContext();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingIndicator]);

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="message-list">
      {messages.length === 0 && (
        <div className="welcome-message">
          <div className="welcome-icon">👋</div>
          <h2>Welcome to Multi-Agent Chat!</h2>
          <p>
            Start a conversation with our specialized AI agents. Choose an agent from the
            panel or let the system auto-select the best one for your question.
          </p>
          <div className="quick-tips">
            <h3>Quick Tips:</h3>
            <ul>
              <li>Ask coding questions for CodeMaster</li>
              <li>Request writing help for WordSmith</li>
              <li>Solve math problems with MathWiz</li>
              <li>General questions go to Assistant</li>
            </ul>
          </div>
        </div>
      )}

      {messages.map(message => (
        <div
          key={message.id}
          className={`message ${message.role}`}
        >
          <div className="message-content">
            {message.role === 'agent' && message.agentName && (
              <div className="message-header">
                <span className="agent-name">{message.agentName}</span>
                <span className="agent-role">{message.agentRole}</span>
              </div>
            )}
            <div className="message-text">{message.content}</div>
            <div className="message-time">{formatTime(message.timestamp)}</div>
          </div>
        </div>
      ))}

      {typingIndicator && (
        <div className="message agent">
          <div className="message-content">
            <div className="message-header">
              <span className="agent-name">{typingIndicator.agentName}</span>
            </div>
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
