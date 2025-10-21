import { BaseAgent } from './BaseAgent';
import { Message } from '../types';

export class CodingAgent extends BaseAgent {
  constructor() {
    super(
      'coding-agent',
      'CodeMaster',
      'Programming Assistant',
      'Expert in software development, code review, and debugging',
      ['Code generation', 'Bug fixing', 'Code review', 'Architecture design', 'Algorithm optimization']
    );
  }

  async processMessage(message: string, conversationHistory: Message[]): Promise<string> {
    const context = this.getConversationContext(conversationHistory);

    // Simulate processing with coding expertise
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('bug') || lowerMessage.includes('error') || lowerMessage.includes('fix')) {
      return this.handleBugFix(message, context);
    } else if (lowerMessage.includes('code') || lowerMessage.includes('implement') || lowerMessage.includes('function')) {
      return this.handleCodeGeneration(message, context);
    } else if (lowerMessage.includes('review') || lowerMessage.includes('optimize')) {
      return this.handleCodeReview(message, context);
    } else {
      return this.handleGeneralQuery(message, context);
    }
  }

  private handleBugFix(message: string, context: string): string {
    return `I'll help you debug this issue. Based on your description, here are the steps I recommend:

1. First, check the error stack trace to identify the exact location
2. Review recent code changes that might have introduced the issue
3. Add console.log statements or use a debugger to inspect variable states
4. Consider edge cases and input validation

Could you provide more details about:
- What error message are you seeing?
- When does this error occur?
- What's the expected vs actual behavior?

I can provide more specific guidance once I understand the context better.`;
  }

  private handleCodeGeneration(message: string, context: string): string {
    return `I'd be happy to help you implement this functionality. Here's a suggested approach:

\`\`\`typescript
// Example implementation structure
function exampleFunction(param: string): void {
  // 1. Input validation
  if (!param) {
    throw new Error('Invalid parameter');
  }

  // 2. Main logic
  const result = processData(param);

  // 3. Return or handle result
  return result;
}
\`\`\`

Key considerations:
- Type safety and validation
- Error handling
- Performance optimization
- Code maintainability

Would you like me to elaborate on any specific part or adjust the implementation?`;
  }

  private handleCodeReview(message: string, context: string): string {
    return `I'll review your code with focus on:

**Best Practices:**
- Code organization and structure
- Naming conventions
- Error handling
- Performance considerations

**Security:**
- Input validation
- SQL injection prevention
- XSS protection

**Maintainability:**
- Code readability
- Documentation
- Test coverage

Please share the code you'd like me to review, and I'll provide detailed feedback.`;
  }

  private handleGeneralQuery(message: string, context: string): string {
    return `As a coding expert, I can help you with:
- Writing clean, efficient code
- Debugging and fixing issues
- Reviewing and optimizing existing code
- Designing software architecture
- Implementing algorithms and data structures

What specific coding challenge are you facing? Feel free to share code snippets or describe the problem in detail.`;
  }
}
