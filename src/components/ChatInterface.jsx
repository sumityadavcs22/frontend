import React, { useState, useRef, useEffect } from 'react';
import { streamQuery } from '../services/api';
import MessageList from './MessageList';

const ChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const aiMessage = {
      id: Date.now() + 1,
      type: 'ai',
      content: '',
      sources: [],
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMessage]);

    try {
      await streamQuery(
        input,
        {},
        (token) => {
          setMessages(prev => {
            const updated = [...prev];
            const lastMessage = updated[updated.length - 1];
            lastMessage.content += token;
            return updated;
          });
        },
        (sources) => {
          setMessages(prev => {
            const updated = [...prev];
            const lastMessage = updated[updated.length - 1];
            lastMessage.sources = sources;
            return updated;
          });
        },
        (error) => {
          setMessages(prev => {
            const updated = [...prev];
            const lastMessage = updated[updated.length - 1];
            lastMessage.content = `Error: ${error}`;
            lastMessage.isError = true;
            return updated;
          });
        }
      );
    } catch (error) {
      setMessages(prev => {
        const updated = [...prev];
        const lastMessage = updated[updated.length - 1];
        lastMessage.content = `Error: ${error.message}`;
        lastMessage.isError = true;
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.messagesContainer}>
        {messages.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🧠</div>
            <h2 style={styles.emptyTitle}>Your Second Brain is Ready</h2>
            <p style={styles.emptyText}>
              Ask me anything about your uploaded documents, notes, and knowledge base.
            </p>
            <div style={styles.exampleQueries}>
              <p style={styles.exampleLabel}>Try asking:</p>
              <div style={styles.exampleItem}>"What did I work on last week?"</div>
              <div style={styles.exampleItem}>"Summarize the key points from my meeting notes"</div>
              <div style={styles.exampleItem}>"What are the main ideas in my saved articles?"</div>
            </div>
          </div>
        ) : (
          <MessageList messages={messages} />
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} style={styles.inputForm}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
          style={styles.input}
          disabled={isLoading}
        />
        <button
          type="submit"
          style={{
            ...styles.sendButton,
            ...(isLoading || !input.trim() ? styles.sendButtonDisabled : {})
          }}
          disabled={isLoading || !input.trim()}
        >
          {isLoading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    minHeight: '600px'
  },
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column'
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '48px 24px'
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '24px'
  },
  emptyTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '12px'
  },
  emptyText: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '32px',
    maxWidth: '500px'
  },
  exampleQueries: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    alignItems: 'center'
  },
  exampleLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#999',
    marginBottom: '8px'
  },
  exampleItem: {
    background: 'rgba(102, 126, 234, 0.1)',
    padding: '12px 20px',
    borderRadius: '20px',
    fontSize: '14px',
    color: '#667eea',
    fontWeight: '500'
  },
  inputForm: {
    display: 'flex',
    gap: '12px',
    padding: '24px',
    borderTop: '1px solid #eee'
  },
  input: {
    flex: 1,
    padding: '16px 20px',
    border: '2px solid #eee',
    borderRadius: '12px',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s ease'
  },
  sendButton: {
    padding: '16px 32px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    minWidth: '100px'
  },
  sendButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed'
  }
};

export default ChatInterface;