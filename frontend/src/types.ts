export interface Message {
  id: string;
  sessionId: string;
  role: 'user' | 'agent';
  content: string;
  agentId?: string;
  agentName?: string;
  agentRole?: string;
  timestamp: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  capabilities: string[];
}

export interface TypingIndicator {
  agentId: string;
  agentName: string;
}
