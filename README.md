# Multi-Agent Chat Demo

A sophisticated multi-agent chat application demonstrating collaborative AI with specialized agents supporting multi-turn conversations.

## Features

- **Multiple Specialized Agents**
  - **CodeMaster**: Programming and software development expert
  - **WordSmith**: Writing and content creation specialist
  - **MathWiz**: Mathematics and problem-solving expert
  - **Assistant**: General-purpose AI assistant

- **Multi-Turn Conversations**
  - Full conversation history maintained
  - Context-aware responses
  - Seamless conversation flow

- **Intelligent Agent Routing**
  - Auto-selection based on message content
  - Manual agent selection option
  - Agent capability matching

- **Real-Time Communication**
  - WebSocket-based messaging
  - Typing indicators
  - Instant message delivery

- **Modern UI**
  - Clean, responsive design
  - Agent information panel
  - Chat interface with history
  - Mobile-friendly layout

## Tech Stack

### Backend
- **Node.js** with **TypeScript**
- **Express** - Web framework
- **Socket.io** - Real-time WebSocket communication
- Custom multi-agent framework

### Frontend
- **React** with **TypeScript**
- **Vite** - Build tool and dev server
- **Socket.io-client** - WebSocket client
- Context API for state management

## Project Structure

```
claudecode-web/
├── backend/                 # Backend server
│   ├── src/
│   │   ├── agents/         # Agent implementations
│   │   │   ├── BaseAgent.ts
│   │   │   ├── CodingAgent.ts
│   │   │   ├── WritingAgent.ts
│   │   │   ├── MathAgent.ts
│   │   │   ├── GeneralAgent.ts
│   │   │   └── index.ts
│   │   ├── SessionManager.ts
│   │   ├── types.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # Frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── AgentPanel.tsx
│   │   │   ├── Chat.tsx
│   │   │   ├── MessageList.tsx
│   │   │   └── MessageInput.tsx
│   │   ├── context/       # React context
│   │   │   └── ChatContext.tsx
│   │   ├── types.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
└── package.json           # Root package.json (monorepo)
```

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd claudecode-web
```

2. Install dependencies:
```bash
npm install
```

This will install dependencies for both backend and frontend.

### Development

Run both backend and frontend concurrently:
```bash
npm run dev
```

Or run them separately:

**Backend:**
```bash
npm run dev:backend
```

**Frontend:**
```bash
npm run dev:frontend
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### Building for Production

Build both applications:
```bash
npm run build
```

Or build separately:
```bash
npm run build:backend
npm run build:frontend
```

### Running Production Build

```bash
npm start
```

## Usage

1. **Start the Application**
   - Open http://localhost:3000 in your browser

2. **Select an Agent**
   - Choose "Auto-Select" to let the system pick the best agent
   - Or manually select a specific agent from the panel

3. **Start Chatting**
   - Type your message in the input field
   - Press Enter to send (Shift+Enter for new line)
   - Watch as agents respond based on their expertise

4. **Multi-Turn Conversations**
   - Continue the conversation naturally
   - Agents remember previous messages
   - Switch agents anytime for different expertise

## Agent Capabilities

### CodeMaster (💻)
- Code generation and implementation
- Debugging and bug fixing
- Code review and optimization
- Software architecture design
- Algorithm development

### WordSmith (✍️)
- Content writing and creation
- Editing and proofreading
- Creative writing
- Technical documentation
- Business writing

### MathWiz (🔢)
- Mathematical problem-solving
- Step-by-step solutions
- Concept explanations
- Proof construction
- Calculations across algebra, calculus, statistics, etc.

### Assistant (🌟)
- General questions and information
- Task coordination
- Agent routing and recommendations
- Conversational AI

## Architecture

### Multi-Agent System

The system uses a flexible agent architecture:

1. **BaseAgent**: Abstract base class defining agent interface
2. **Specialized Agents**: Each extends BaseAgent with domain expertise
3. **AgentManager**: Handles agent selection and routing
4. **SessionManager**: Manages conversation sessions and history

### Communication Flow

1. User sends message via WebSocket
2. Backend receives message and stores in session
3. AgentManager selects appropriate agent
4. Agent processes message with conversation context
5. Response sent back via WebSocket
6. Frontend updates UI with new message

### State Management

- **Backend**: In-memory session storage (can be extended to databases)
- **Frontend**: React Context API for global state
- **Real-time**: Socket.io for bidirectional communication

## API Endpoints

### REST API

- `GET /api/agents` - Get list of available agents
- `POST /api/sessions` - Create new chat session
- `GET /api/sessions/:sessionId/history` - Get conversation history

### WebSocket Events

**Client → Server:**
- `join-session` - Join a chat session
- `send-message` - Send a message
- `clear-session` - Clear conversation history

**Server → Client:**
- `message` - New message received
- `conversation-history` - Full conversation history
- `agent-typing` - Agent is typing
- `agent-stopped-typing` - Agent finished typing
- `session-cleared` - Session was cleared

## Customization

### Adding New Agents

1. Create a new agent class extending `BaseAgent`
2. Implement the `processMessage` method
3. Add agent to `AgentManager` initialization
4. Update frontend UI if needed

Example:
```typescript
import { BaseAgent } from './BaseAgent';
import { Message } from '../types';

export class CustomAgent extends BaseAgent {
  constructor() {
    super(
      'custom-agent',
      'CustomBot',
      'Custom Specialist',
      'Description of agent',
      ['Capability 1', 'Capability 2']
    );
  }

  async processMessage(message: string, history: Message[]): Promise<string> {
    // Your custom logic here
    return 'Response from custom agent';
  }
}
```

### Styling

Modify CSS files in `frontend/src/components/` to customize appearance.

## Future Enhancements

- [ ] Persistent storage (database integration)
- [ ] User authentication
- [ ] Multi-user chat rooms
- [ ] Agent collaboration (multiple agents working together)
- [ ] Voice input/output
- [ ] File sharing and attachments
- [ ] Advanced agent memory and learning
- [ ] API key integration for external AI services
- [ ] Export conversation history
- [ ] Custom agent creation UI

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## License

MIT License - feel free to use this project for learning and development.

## Acknowledgments

- Built with React, TypeScript, and Socket.io
- Inspired by modern multi-agent AI systems
- Designed for demonstrating conversational AI architectures
