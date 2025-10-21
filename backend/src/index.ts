import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { AgentManager } from './agents';
import { SessionManager } from './SessionManager';
import { Message, ChatRequest } from './types';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

const agentManager = new AgentManager();
const sessionManager = new SessionManager();

// REST API endpoints
app.get('/api/agents', (req, res) => {
  const agents = agentManager.getAllAgents().map(agent => ({
    id: agent.id,
    name: agent.name,
    role: agent.role,
    description: agent.description,
    capabilities: agent.capabilities
  }));
  res.json(agents);
});

app.post('/api/sessions', (req, res) => {
  const session = sessionManager.createSession();
  res.json({ sessionId: session.id });
});

app.get('/api/sessions/:sessionId/history', (req, res) => {
  const { sessionId } = req.params;
  const history = sessionManager.getConversationHistory(sessionId);
  res.json(history);
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('join-session', (sessionId: string) => {
    socket.join(sessionId);
    console.log(`Client ${socket.id} joined session ${sessionId}`);

    // Send conversation history
    const history = sessionManager.getConversationHistory(sessionId);
    socket.emit('conversation-history', history);
  });

  socket.on('send-message', async (data: ChatRequest) => {
    try {
      const { sessionId, message: userMessage, targetAgentId } = data;

      // Create user message
      const userMsg: Message = {
        id: uuidv4(),
        sessionId,
        role: 'user',
        content: userMessage,
        timestamp: Date.now()
      };

      // Add to session
      sessionManager.addMessage(sessionId, userMsg);

      // Broadcast user message
      io.to(sessionId).emit('message', userMsg);

      // Select appropriate agent
      const agent = agentManager.selectAgent(userMessage, targetAgentId);

      // Emit typing indicator
      io.to(sessionId).emit('agent-typing', {
        agentId: agent.id,
        agentName: agent.name
      });

      // Get conversation history for context
      const conversationHistory = sessionManager.getConversationHistory(sessionId);

      // Process message with agent
      const agentResponse = await agent.processMessage(userMessage, conversationHistory);

      // Create agent message
      const agentMsg: Message = {
        id: uuidv4(),
        sessionId,
        role: 'agent',
        content: agentResponse,
        agentId: agent.id,
        timestamp: Date.now()
      };

      // Add to session
      sessionManager.addMessage(sessionId, agentMsg);

      // Stop typing indicator
      io.to(sessionId).emit('agent-stopped-typing', { agentId: agent.id });

      // Broadcast agent message
      io.to(sessionId).emit('message', {
        ...agentMsg,
        agentName: agent.name,
        agentRole: agent.role
      });

    } catch (error) {
      console.error('Error processing message:', error);
      socket.emit('error', { message: 'Failed to process message' });
    }
  });

  socket.on('clear-session', (sessionId: string) => {
    sessionManager.clearSession(sessionId);
    io.to(sessionId).emit('session-cleared');
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Available agents: ${agentManager.getAllAgents().map(a => a.name).join(', ')}`);
});
