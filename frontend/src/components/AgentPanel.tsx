import { useChatContext } from '../context/ChatContext';
import './AgentPanel.css';

const AgentPanel = () => {
  const { agents, selectedAgent, selectAgent, isConnected } = useChatContext();

  return (
    <div className="agent-panel">
      <div className="panel-header">
        <h2>Available Agents</h2>
        <div className={`status ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? '● Connected' : '○ Disconnected'}
        </div>
      </div>

      <div className="agent-list">
        <div
          className={`agent-card ${!selectedAgent ? 'selected' : ''}`}
          onClick={() => selectAgent(null)}
        >
          <div className="agent-icon">🤖</div>
          <div className="agent-info">
            <h3>Auto-Select</h3>
            <p className="agent-role">Automatic routing</p>
            <p className="agent-description">
              Let the system choose the best agent for your question
            </p>
          </div>
        </div>

        {agents.map(agent => (
          <div
            key={agent.id}
            className={`agent-card ${selectedAgent?.id === agent.id ? 'selected' : ''}`}
            onClick={() => selectAgent(agent)}
          >
            <div className="agent-icon">
              {agent.id === 'coding-agent' && '💻'}
              {agent.id === 'writing-agent' && '✍️'}
              {agent.id === 'math-agent' && '🔢'}
              {agent.id === 'general-agent' && '🌟'}
            </div>
            <div className="agent-info">
              <h3>{agent.name}</h3>
              <p className="agent-role">{agent.role}</p>
              <p className="agent-description">{agent.description}</p>
              <div className="capabilities">
                {agent.capabilities.slice(0, 3).map((cap, idx) => (
                  <span key={idx} className="capability-tag">
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentPanel;
