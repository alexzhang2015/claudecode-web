export interface Message {
  id: string;
  sessionId: string;
  role: 'user' | 'agent';
  content: string;
  agentId?: string;
  timestamp: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  capabilities: string[];
}

export interface Session {
  id: string;
  messages: Message[];
  activeAgents: string[];
  createdAt: number;
  updatedAt: number;
}

export interface ChatRequest {
  sessionId: string;
  message: string;
  targetAgentId?: string;
}

export interface ChatResponse {
  message: Message;
  activeAgent: Agent;
}
