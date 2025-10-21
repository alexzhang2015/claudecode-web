import { Agent, Message } from '../types';

export abstract class BaseAgent implements Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  capabilities: string[];

  constructor(id: string, name: string, role: string, description: string, capabilities: string[]) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.description = description;
    this.capabilities = capabilities;
  }

  abstract processMessage(message: string, conversationHistory: Message[]): Promise<string>;

  protected getConversationContext(history: Message[], limit: number = 5): string {
    const recentMessages = history.slice(-limit);
    return recentMessages
      .map(msg => `${msg.role === 'user' ? 'User' : 'Agent'}: ${msg.content}`)
      .join('\n');
  }
}
