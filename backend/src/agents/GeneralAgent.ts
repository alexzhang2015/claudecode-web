import { BaseAgent } from './BaseAgent';
import { Message } from '../types';

export class GeneralAgent extends BaseAgent {
  constructor() {
    super(
      'general-agent',
      'Assistant',
      'General Assistant',
      'Versatile AI assistant for general questions and tasks',
      ['General knowledge', 'Task coordination', 'Information retrieval', 'Conversation']
    );
  }

  async processMessage(message: string, conversationHistory: Message[]): Promise<string> {
    const context = this.getConversationContext(conversationHistory);
    const lowerMessage = message.toLowerCase();

    // Route to specialized agents if needed
    if (this.shouldRouteToCodingAgent(lowerMessage)) {
      return this.suggestCodingAgent();
    } else if (this.shouldRouteToWritingAgent(lowerMessage)) {
      return this.suggestWritingAgent();
    } else if (this.shouldRouteToMathAgent(lowerMessage)) {
      return this.suggestMathAgent();
    }

    return this.handleGeneralQuery(message, context);
  }

  private shouldRouteToCodingAgent(message: string): boolean {
    const codingKeywords = ['code', 'programming', 'debug', 'function', 'algorithm', 'software'];
    return codingKeywords.some(keyword => message.includes(keyword));
  }

  private shouldRouteToWritingAgent(message: string): boolean {
    const writingKeywords = ['write', 'edit', 'article', 'essay', 'content', 'proofread'];
    return writingKeywords.some(keyword => message.includes(keyword));
  }

  private shouldRouteToMathAgent(message: string): boolean {
    const mathKeywords = ['calculate', 'solve', 'equation', 'mathematics', 'formula'];
    return mathKeywords.some(keyword => message.includes(keyword)) || /[\d+\-*/=]/.test(message);
  }

  private suggestCodingAgent(): string {
    return `I notice you're asking about programming or coding. While I can help with general questions, our **CodeMaster** agent specializes in software development and could provide more detailed assistance.

Would you like me to handle your question, or would you prefer to chat with CodeMaster for expert programming help?

I can still assist you with general programming concepts if you'd like!`;
  }

  private suggestWritingAgent(): string {
    return `I see you're interested in writing or content creation. While I can offer general guidance, our **WordSmith** agent is specialized in writing, editing, and content creation.

Would you like me to help, or would you prefer WordSmith's expertise for more professional writing assistance?

I'm here to help either way!`;
  }

  private suggestMathAgent(): string {
    return `I notice your question involves mathematics. While I can handle basic calculations, our **MathWiz** agent specializes in mathematical problem-solving and explanations.

Would you like me to assist, or would you prefer MathWiz's expert mathematical guidance?

Feel free to ask me, and I'll do my best!`;
  }

  private handleGeneralQuery(message: string, context: string): string {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return this.handleGreeting();
    } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return this.handleHelpRequest();
    } else if (lowerMessage.includes('thank')) {
      return "You're welcome! I'm here to help whenever you need assistance. Feel free to ask me anything!";
    } else {
      return this.handleGenericQuestion(message);
    }
  }

  private handleGreeting(): string {
    return `Hello! I'm your General Assistant, ready to help you with a wide range of tasks and questions.

We have a team of specialized agents available:
- **CodeMaster**: Programming and software development
- **WordSmith**: Writing and content creation
- **MathWiz**: Mathematics and problem-solving
- **Me (Assistant)**: General questions and coordination

What can I help you with today?`;
  }

  private handleHelpRequest(): string {
    return `I'm here to assist you with various tasks! Here's what I can do:

**Direct Assistance:**
- Answer general knowledge questions
- Provide information on various topics
- Help with task planning and organization
- Have natural conversations

**Agent Coordination:**
- Route you to specialized agents when needed
- Help you choose the right agent for your task
- Coordinate multi-agent workflows

**Available Specialized Agents:**
1. **CodeMaster** - Programming, debugging, code review
2. **WordSmith** - Writing, editing, content creation
3. **MathWiz** - Mathematics, calculations, proofs

You can chat with me for general questions, or I can connect you with a specialized agent. What would you like to do?`;
  }

  private handleGenericQuestion(message: string): string {
    return `That's an interesting question! As a general assistant, I'm here to help with a wide variety of topics.

Based on your question, I can:
- Provide general information and explanations
- Help break down complex topics
- Suggest resources or approaches
- Connect you with specialized agents if needed

Could you provide more details about what you'd like to know? The more specific you are, the better I can assist you!

Alternatively, if your question falls into these categories, I can connect you with a specialist:
- **Programming/Coding** → CodeMaster
- **Writing/Content** → WordSmith
- **Mathematics** → MathWiz`;
  }
}
