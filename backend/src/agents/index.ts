import { BaseAgent } from './BaseAgent';
import { CodingAgent } from './CodingAgent';
import { WritingAgent } from './WritingAgent';
import { MathAgent } from './MathAgent';
import { GeneralAgent } from './GeneralAgent';

export class AgentManager {
  private agents: Map<string, BaseAgent>;

  constructor() {
    this.agents = new Map();
    this.initializeAgents();
  }

  private initializeAgents(): void {
    const agentInstances = [
      new CodingAgent(),
      new WritingAgent(),
      new MathAgent(),
      new GeneralAgent(),
    ];

    agentInstances.forEach(agent => {
      this.agents.set(agent.id, agent);
    });
  }

  getAgent(agentId: string): BaseAgent | undefined {
    return this.agents.get(agentId);
  }

  getAllAgents(): BaseAgent[] {
    return Array.from(this.agents.values());
  }

  selectAgent(message: string, preferredAgentId?: string): BaseAgent {
    // If user specifies an agent, use that
    if (preferredAgentId && this.agents.has(preferredAgentId)) {
      return this.agents.get(preferredAgentId)!;
    }

    // Auto-select based on message content
    const lowerMessage = message.toLowerCase();

    // Check for coding-related keywords
    if (this.isCodingRelated(lowerMessage)) {
      return this.agents.get('coding-agent')!;
    }

    // Check for writing-related keywords
    if (this.isWritingRelated(lowerMessage)) {
      return this.agents.get('writing-agent')!;
    }

    // Check for math-related keywords
    if (this.isMathRelated(lowerMessage)) {
      return this.agents.get('math-agent')!;
    }

    // Default to general agent
    return this.agents.get('general-agent')!;
  }

  private isCodingRelated(message: string): boolean {
    const keywords = [
      'code', 'program', 'function', 'debug', 'bug', 'error',
      'algorithm', 'api', 'class', 'javascript', 'python', 'typescript',
      'implement', 'refactor', 'optimize'
    ];
    return keywords.some(keyword => message.includes(keyword));
  }

  private isWritingRelated(message: string): boolean {
    const keywords = [
      'write', 'edit', 'article', 'blog', 'essay', 'content',
      'proofread', 'grammar', 'paragraph', 'story', 'draft'
    ];
    return keywords.some(keyword => message.includes(keyword));
  }

  private isMathRelated(message: string): boolean {
    const keywords = [
      'calculate', 'solve', 'equation', 'math', 'formula',
      'derivative', 'integral', 'proof', 'theorem', 'algebra'
    ];
    const hasKeyword = keywords.some(keyword => message.includes(keyword));
    const hasNumbers = /\d+[\+\-\*\/]\d+/.test(message);
    return hasKeyword || hasNumbers;
  }
}

export { BaseAgent, CodingAgent, WritingAgent, MathAgent, GeneralAgent };
