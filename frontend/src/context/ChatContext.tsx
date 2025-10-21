import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { Message, Agent, TypingIndicator } from '../types';

interface ChatContextType {
  messages: Message[];
  agents: Agent[];
  selectedAgent: Agent | null;
  isConnected: boolean;
  typingIndicator: TypingIndicator | null;
  sendMessage: (content: string) => void;
  selectAgent: (agent: Agent | null) => void;
  clearChat: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider');
  }
  return context;
};

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider = ({ children }: ChatProviderProps) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [typingIndicator, setTypingIndicator] = useState<TypingIndicator | null>(null);

  useEffect(() => {
    // Create session
    fetch('http://localhost:3001/api/sessions', {
      method: 'POST',
    })
      .then(res => res.json())
      .then(data => {
        setSessionId(data.sessionId);
      })
      .catch(err => console.error('Failed to create session:', err));

    // Fetch agents
    fetch('http://localhost:3001/api/agents')
      .then(res => res.json())
      .then(data => {
        setAgents(data);
      })
      .catch(err => console.error('Failed to fetch agents:', err));

    // Initialize socket connection
    const newSocket = io('http://localhost:3001');

    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to server');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from server');
    });

    newSocket.on('message', (message: Message) => {
      setMessages(prev => [...prev, message]);
    });

    newSocket.on('conversation-history', (history: Message[]) => {
      setMessages(history);
    });

    newSocket.on('agent-typing', (data: TypingIndicator) => {
      setTypingIndicator(data);
    });

    newSocket.on('agent-stopped-typing', () => {
      setTypingIndicator(null);
    });

    newSocket.on('session-cleared', () => {
      setMessages([]);
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  useEffect(() => {
    if (socket && sessionId) {
      socket.emit('join-session', sessionId);
    }
  }, [socket, sessionId]);

  const sendMessage = (content: string) => {
    if (!socket || !sessionId || !content.trim()) return;

    socket.emit('send-message', {
      sessionId,
      message: content,
      targetAgentId: selectedAgent?.id,
    });
  };

  const selectAgent = (agent: Agent | null) => {
    setSelectedAgent(agent);
  };

  const clearChat = () => {
    if (!socket || !sessionId) return;
    socket.emit('clear-session', sessionId);
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        agents,
        selectedAgent,
        isConnected,
        typingIndicator,
        sendMessage,
        selectAgent,
        clearChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
