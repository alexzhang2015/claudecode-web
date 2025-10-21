import { v4 as uuidv4 } from 'uuid';
import { Session, Message } from './types';

export class SessionManager {
  private sessions: Map<string, Session>;

  constructor() {
    this.sessions = new Map();
  }

  createSession(): Session {
    const session: Session = {
      id: uuidv4(),
      messages: [],
      activeAgents: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    this.sessions.set(session.id, session);
    return session;
  }

  getSession(sessionId: string): Session | undefined {
    return this.sessions.get(sessionId);
  }

  addMessage(sessionId: string, message: Message): void {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    session.messages.push(message);
    session.updatedAt = Date.now();

    // Track active agents
    if (message.agentId && !session.activeAgents.includes(message.agentId)) {
      session.activeAgents.push(message.agentId);
    }
  }

  getConversationHistory(sessionId: string, limit?: number): Message[] {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return [];
    }

    if (limit) {
      return session.messages.slice(-limit);
    }
    return session.messages;
  }

  clearSession(sessionId: string): void {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.messages = [];
      session.activeAgents = [];
      session.updatedAt = Date.now();
    }
  }

  deleteSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }

  getAllSessions(): Session[] {
    return Array.from(this.sessions.values());
  }
}
