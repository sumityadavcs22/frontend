import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import UploadPanel from './components/UploadPanel';
import DocumentList from './components/DocumentList';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [refreshDocs, setRefreshDocs] = useState(0);

  const handleUploadComplete = () => {
    setRefreshDocs(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Second Brain AI</h1>
          <p className="app-subtitle">Your Personal AI Companion</p>
        </div>
      </header>

      <div className="app-container">
        <nav className="tab-nav">
          <button
            className={`tab-button ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            Chat
          </button>
          <button
            className={`tab-button ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            Upload
          </button>
          <button
            className={`tab-button ${activeTab === 'documents' ? 'active' : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            Documents
          </button>
        </nav>

        <div className="tab-content">
          {activeTab === 'chat' && <ChatInterface />}
          {activeTab === 'upload' && <UploadPanel onUploadComplete={handleUploadComplete} />}
          {activeTab === 'documents' && <DocumentList key={refreshDocs} />}
        </div>
      </div>
    </div>
  );
}

export default App;