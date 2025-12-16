import React, { useState, useEffect } from 'react';
import { getDocuments, deleteDocument } from '../services/api';

const DocumentList = () => {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      setIsLoading(true);
      const response = await getDocuments();
      setDocuments(response.documents);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this document?')) {
      return;
    }

    try {
      await deleteDocument(id);
      setDocuments(docs => docs.filter(doc => doc._id !== id));
    } catch (err) {
      alert('Failed to delete document: ' + err.message);
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      audio: '🎵',
      pdf: '📄',
      text: '📝',
      web: '🌐',
      image: '🖼️'
    };
    return icons[type] || '📎';
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: '#16a34a',
      processing: '#f59e0b',
      pending: '#6b7280',
      failed: '#dc2626'
    };
    return colors[status] || '#6b7280';
  };

  if (isLoading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading documents...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>Error: {error}</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>My Documents</h2>
        <p style={styles.subtitle}>{documents.length} documents in your knowledge base</p>
      </div>

      {documents.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📚</div>
          <p style={styles.emptyText}>No documents yet. Upload your first document to get started!</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {documents.map((doc) => (
            <div key={doc._id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={styles.typeIcon}>{getTypeIcon(doc.type)}</div>
                <button
                  onClick={() => handleDelete(doc._id)}
                  style={styles.deleteButton}
                  title="Delete document"
                >
                  ×
                </button>
              </div>
              
              <h3 style={styles.cardTitle}>{doc.title}</h3>
              
              <div style={styles.cardMeta}>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Type:</span>
                  <span style={styles.metaValue}>{doc.type}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Status:</span>
                  <span 
                    style={{
                      ...styles.statusBadge,
                      background: getStatusColor(doc.metadata.processingStatus)
                    }}
                  >
                    {doc.metadata.processingStatus}
                  </span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Uploaded:</span>
                  <span style={styles.metaValue}>
                    {new Date(doc.metadata.uploadedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div style={styles.cardSource}>
                <span style={styles.sourceLabel}>Source:</span>
                <span style={styles.sourceValue}>{doc.source}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '32px',
    overflowY: 'auto'
  },
  header: {
    marginBottom: '32px',
    textAlign: 'center'
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#666'
  },
  loading: {
    textAlign: 'center',
    padding: '48px',
    fontSize: '16px',
    color: '#666'
  },
  error: {
    textAlign: 'center',
    padding: '48px',
    fontSize: '16px',
    color: '#dc2626'
  },
  emptyState: {
    textAlign: 'center',
    padding: '48px'
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '16px'
  },
  emptyText: {
    fontSize: '16px',
    color: '#666'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px'
  },
  card: {
    background: 'white',
    border: '2px solid #eee',
    borderRadius: '12px',
    padding: '20px',
    transition: 'all 0.2s ease',
    cursor: 'default'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  typeIcon: {
    fontSize: '32px'
  },
  deleteButton: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: 'none',
    background: '#fee',
    color: '#dc2626',
    fontSize: '24px',
    fontWeight: '700',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease'
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: '16px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  cardMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '12px'
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px'
  },
  metaLabel: {
    color: '#999',
    fontWeight: '600'
  },
  metaValue: {
    color: '#666'
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
    textTransform: 'capitalize'
  },
  cardSource: {
    paddingTop: '12px',
    borderTop: '1px solid #eee',
    fontSize: '13px'
  },
  sourceLabel: {
    color: '#999',
    fontWeight: '600',
    marginRight: '8px'
  },
  sourceValue: {
    color: '#666',
    wordBreak: 'break-all'
  }
};

export default DocumentList;