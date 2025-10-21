import { useState, useEffect } from 'react'
import { ChatProvider } from './context/ChatContext'
import Chat from './components/Chat'
import AgentPanel from './components/AgentPanel'
import './App.css'

function App() {
  return (
    <ChatProvider>
      <div className="app">
        <header className="app-header">
          <h1>Multi-Agent Chat Demo</h1>
          <p>Experience collaborative AI with specialized agents</p>
        </header>
        <div className="app-content">
          <AgentPanel />
          <Chat />
        </div>
      </div>
    </ChatProvider>
  )
}

export default App
