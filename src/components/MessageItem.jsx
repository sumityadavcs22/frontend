import React from 'react';

const MessageItem = ({ message }) => {
  const isUser = message.type === 'user';

  return (
    <div style={{
      ...styles.container,
      ...(isUser ? styles.userContainer : styles.aiContainer)
    }}>
      <div style={{
        ...styles.message,
        ...(isUser ? styles.userMessage : styles.aiMessage)
      }}>
        {!isUser && (
          <div style={styles.avatar}>🧠</div>
        )}
        <div style={styles.content}>
          <div style={{
            ...styles.messageContent,
            ...(isUser ? styles.userMessageContent : {})
          }}>
            {message.content || '...'}
          </div>
          
          {message.sources && message.sources.length > 0 && (
            <div style={styles.sources}>
              <div style={styles.sourcesTitle}>Sources:</div>
              {message.sources.map((source, idx) => (
                <div key={idx} style={styles.sourceItem}>
                  <span style={styles.sourceType}>{source.type}</span>
                  <span style={styles.sourceName}>{source.source}</span>
                  <span style={styles.sourceScore}>
                    {(source.similarity * 100).toFixed(0)}% match
                  </span>
                </div>
              ))}
            </div>
          )}

          <div style={styles.timestamp}>
            {new Date(message.timestamp).toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    width: '100%'
  },
  userContainer: {
    justifyContent: 'flex-end'
  },
  aiContainer: {
    justifyContent: 'flex-start'
  },
  message: {
    display: 'flex',
    gap: '12px',
    maxWidth: '80%'
  },
  userMessage: {
    flexDirection: 'row-reverse'
  },
  aiMessage: {
    flexDirection: 'row'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    flexShrink: 0
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  messageContent: {
    padding: '16px 20px',
    borderRadius: '16px',
    fontSize: '15px',
    lineHeight: '1.6',
    background: '#f5f5f5',
    color: '#1a1a1a',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word'
  },
  userMessageContent: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white'
  },
  sources: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '12px',
    background: 'rgba(102, 126, 234, 0.05)',
    borderRadius: '12px',
    fontSize: '13px'
  },
  sourcesTitle: {
    fontWeight: '600',
    color: '#667eea',
    marginBottom: '4px'
  },
  sourceItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px',
    background: 'white',
    borderRadius: '8px'
  },
  sourceType: {
    padding: '4px 8px',
    background: '#667eea',
    color: 'white',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '600',
    textTransform: 'uppercase'
  },
  sourceName: {
    flex: 1,
    color: '#666',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  sourceScore: {
    fontSize: '11px',
    color: '#999',
    fontWeight: '600'
  },
  timestamp: {
    fontSize: '12px',
    color: '#999',
    paddingLeft: '4px'
  }
};

export default MessageItem;