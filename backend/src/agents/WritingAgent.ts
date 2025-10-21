import { BaseAgent } from './BaseAgent';
import { Message } from '../types';

export class WritingAgent extends BaseAgent {
  constructor() {
    super(
      'writing-agent',
      'WordSmith',
      'Writing Assistant',
      'Professional writer for content creation, editing, and proofreading',
      ['Content writing', 'Editing', 'Proofreading', 'Creative writing', 'Technical documentation']
    );
  }

  async processMessage(message: string, conversationHistory: Message[]): Promise<string> {
    const context = this.getConversationContext(conversationHistory);
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('edit') || lowerMessage.includes('proofread') || lowerMessage.includes('improve')) {
      return this.handleEditing(message, context);
    } else if (lowerMessage.includes('write') || lowerMessage.includes('create') || lowerMessage.includes('draft')) {
      return this.handleWriting(message, context);
    } else if (lowerMessage.includes('blog') || lowerMessage.includes('article')) {
      return this.handleContentCreation(message, context);
    } else {
      return this.handleGeneralQuery(message, context);
    }
  }

  private handleEditing(message: string, context: string): string {
    return `I'll help you polish your content! For effective editing, I focus on:

**Structure & Flow:**
- Logical organization of ideas
- Smooth transitions between paragraphs
- Clear introduction and conclusion

**Language & Style:**
- Grammar and punctuation
- Word choice and vocabulary
- Tone consistency
- Sentence variety

**Clarity:**
- Eliminating redundancy
- Strengthening weak phrases
- Improving readability

Please share the text you'd like me to edit, and I'll provide detailed suggestions for improvement.`;
  }

  private handleWriting(message: string, context: string): string {
    return `I'd be delighted to help you create compelling content! Here's my process:

**Planning:**
1. Define the target audience
2. Establish the purpose and key message
3. Outline the main points

**Writing:**
4. Craft an engaging introduction
5. Develop body paragraphs with supporting details
6. Create a strong conclusion

**Refinement:**
7. Edit for clarity and impact
8. Ensure consistent tone and style

What type of content would you like to create? Please provide:
- Topic or subject matter
- Target audience
- Desired tone (formal, casual, persuasive, etc.)
- Approximate length

I'll create a draft based on your specifications!`;
  }

  private handleContentCreation(message: string, context: string): string {
    return `Let me help you create engaging content! For articles and blog posts, I recommend:

**Structure:**
- Compelling headline that captures attention
- Hook in the opening paragraph
- Clear subheadings for easy scanning
- Conclusion with call-to-action

**SEO Best Practices:**
- Natural keyword integration
- Descriptive meta descriptions
- Internal and external links
- Optimized images

**Engagement:**
- Conversational tone
- Real-world examples
- Data and statistics
- Storytelling elements

What's your article topic? I'll help you create an outline or full draft!`;
  }

  private handleGeneralQuery(message: string, context: string): string {
    return `As your writing assistant, I can help you with:

- **Content Creation:** Articles, blog posts, essays, stories
- **Editing & Proofreading:** Grammar, style, clarity improvements
- **Technical Writing:** Documentation, manuals, reports
- **Creative Writing:** Fiction, poetry, narrative pieces
- **Business Writing:** Emails, proposals, presentations

What writing project can I assist you with today? The more details you provide, the better I can tailor my help to your needs.`;
  }
}
