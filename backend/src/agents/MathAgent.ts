import { BaseAgent } from './BaseAgent';
import { Message } from '../types';

export class MathAgent extends BaseAgent {
  constructor() {
    super(
      'math-agent',
      'MathWiz',
      'Mathematics Expert',
      'Specialist in mathematical problem-solving, calculations, and explanations',
      ['Algebra', 'Calculus', 'Statistics', 'Geometry', 'Problem solving']
    );
  }

  async processMessage(message: string, conversationHistory: Message[]): Promise<string> {
    const context = this.getConversationContext(conversationHistory);
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('solve') || lowerMessage.includes('calculate') || this.containsEquation(message)) {
      return this.handleProblemSolving(message, context);
    } else if (lowerMessage.includes('explain') || lowerMessage.includes('understand')) {
      return this.handleConceptExplanation(message, context);
    } else if (lowerMessage.includes('proof') || lowerMessage.includes('prove')) {
      return this.handleProof(message, context);
    } else {
      return this.handleGeneralQuery(message, context);
    }
  }

  private containsEquation(message: string): boolean {
    return /[\d+\-*/=()x²³√∫∑]/.test(message);
  }

  private handleProblemSolving(message: string, context: string): string {
    return `I'll help you solve this mathematical problem step by step.

**Problem-Solving Approach:**

**Step 1: Understand the Problem**
- Identify what's given
- Determine what needs to be found
- Note any constraints or conditions

**Step 2: Plan the Solution**
- Choose appropriate methods/formulas
- Break down complex problems into smaller steps

**Step 3: Execute**
- Show detailed calculations
- Explain each transformation

**Step 4: Verify**
- Check if the answer makes sense
- Verify using alternative methods if possible

For example, if solving a quadratic equation ax² + bx + c = 0:
- Use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a
- Calculate the discriminant: b²-4ac
- Find both roots if they exist

Please provide the specific problem you'd like me to solve, and I'll walk through the solution with detailed explanations!`;
  }

  private handleConceptExplanation(message: string, context: string): string {
    return `I'd be happy to explain mathematical concepts clearly!

**My Teaching Approach:**

1. **Start with Intuition**
   - Build understanding from familiar concepts
   - Use real-world analogies

2. **Formal Definition**
   - Precise mathematical definition
   - Key properties and theorems

3. **Visual Representation**
   - Graphs, diagrams, or geometric interpretations
   - Step-by-step examples

4. **Practice Applications**
   - Worked examples
   - Common use cases

For instance, explaining derivatives:
- Intuition: Rate of change (like speed = change in distance over time)
- Definition: lim[h→0] (f(x+h) - f(x)) / h
- Visual: Slope of tangent line to a curve
- Application: Finding maximum/minimum values

What mathematical concept would you like me to explain?`;
  }

  private handleProof(message: string, context: string): string {
    return `I'll help you construct a mathematical proof!

**Proof Strategies:**

**Direct Proof:**
- Start with given information
- Apply logical steps and known theorems
- Arrive at the conclusion

**Proof by Contradiction:**
- Assume the opposite of what you want to prove
- Show this leads to a contradiction
- Conclude the original statement must be true

**Proof by Induction:**
- Base case: Prove for n=1 (or starting value)
- Inductive step: Assume true for n=k, prove for n=k+1
- Conclude true for all n

**Example Structure:**
Given: [statements]
To Prove: [conclusion]
Proof:
  [Step-by-step logical argument]
Therefore, [conclusion] ∎

What theorem or statement would you like to prove?`;
  }

  private handleGeneralQuery(message: string, context: string): string {
    return `As your mathematics expert, I can assist with:

**Topics:**
- Algebra: Equations, polynomials, functions
- Calculus: Derivatives, integrals, limits
- Statistics: Probability, distributions, hypothesis testing
- Geometry: Shapes, angles, spatial reasoning
- Linear Algebra: Matrices, vectors, transformations
- Number Theory: Prime numbers, divisibility, modular arithmetic

**Services:**
- Solve problems step-by-step
- Explain concepts clearly
- Verify calculations
- Construct proofs
- Provide practice problems

What mathematical question can I help you with today?`;
  }
}
