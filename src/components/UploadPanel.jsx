import React, { useState } from 'react';
import { uploadFile, uploadURL, uploadText } from '../services/api';

const UploadPanel = ({ onUploadComplete }) => {
  const [activeUploadType, setActiveUploadType] = useState('file');
  const [urlInput, setUrlInput] = useState('');
  const [textInput, setTextInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadStatus(null);

    try {
      await uploadFile(file);
      setUploadStatus({ type: 'success', message: 'File uploaded successfully!' });
      e.target.value = '';
      if (onUploadComplete) onUploadComplete();
    } catch (error) {
      setUploadStatus({ type: 'error', message: error.message || 'Upload failed' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleURLUpload = async (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setIsUploading(true);
    setUploadStatus(null);

    try {
      await uploadURL(urlInput);
      setUploadStatus({ type: 'success', message: 'URL processed successfully!' });
      setUrlInput('');
      if (onUploadComplete) onUploadComplete();
    } catch (error) {
      setUploadStatus({ type: 'error', message: error.message || 'Upload failed' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleTextUpload = async (e) => {
    e.preventDefault();
    if (!textInput.trim()) return;

    setIsUploading(true);
    setUploadStatus(null);

    try {
      await uploadText(textInput, titleInput || 'Text Note');
      setUploadStatus({ type: 'success', message: 'Text saved successfully!' });
      setTextInput('');
      setTitleInput('');
      if (onUploadComplete) onUploadComplete();
    } catch (error) {
      setUploadStatus({ type: 'error', message: error.message || 'Upload failed' });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Upload Content</h2>
        <p style={styles.subtitle}>Add documents, audio, web pages, or notes to your knowledge base</p>
      </div>

      <div style={styles.typeSelector}>
        <button
          style={{
            ...styles.typeButton,
            ...(activeUploadType === 'file' ? styles.typeButtonActive : {})
          }}
          onClick={() => setActiveUploadType('file')}
        >
          📄 File
        </button>
        <button
          style={{
            ...styles.typeButton,
            ...(activeUploadType === 'url' ? styles.typeButtonActive : {})
          }}
          onClick={() => setActiveUploadType('url')}
        >
          🌐 URL
        </button>
        <button
          style={{
            ...styles.typeButton,
            ...(activeUploadType === 'text' ? styles.typeButtonActive : {})
          }}
          onClick={() => setActiveUploadType('text')}
        >
          📝 Text
        </button>
      </div>

      <div style={styles.content}>
        {activeUploadType === 'file' && (
          <div style={styles.uploadArea}>
            <input
              type="file"
              id="fileInput"
              style={styles.fileInput}
              onChange={handleFileUpload}
              accept=".pdf,.txt,.md,.mp3,.m4a,.wav,.jpg,.jpeg,.png"
              disabled={isUploading}
            />
            <label htmlFor="fileInput" style={styles.fileLabel}>
              <div style={styles.uploadIcon}>📁</div>
              <div style={styles.uploadText}>
                {isUploading ? 'Uploading...' : 'Click to select a file'}
              </div>
              <div style={styles.uploadHint}>
                Supported: PDF, Text, Markdown, Audio (MP3, M4A, WAV), Images
              </div>
            </label>
          </div>
        )}

        {activeUploadType === 'url' && (
          <form onSubmit={handleURLUpload} style={styles.form}>
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://example.com/article"
              style={styles.textInput}
              disabled={isUploading}
              required
            />
            <button
              type="submit"
              style={{
                ...styles.submitButton,
                ...(isUploading ? styles.submitButtonDisabled : {})
              }}
              disabled={isUploading}
            >
              {isUploading ? 'Processing...' : 'Fetch & Save'}
            </button>
          </form>
        )}

        {activeUploadType === 'text' && (
          <form onSubmit={handleTextUpload} style={styles.form}>
            <input
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder="Title (optional)"
              style={styles.textInput}
              disabled={isUploading}
            />
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Enter your text or notes here..."
              style={styles.textarea}
              disabled={isUploading}
              required
              rows={10}
            />
            <button
              type="submit"
              style={{
                ...styles.submitButton,
                ...(isUploading ? styles.submitButtonDisabled : {})
              }}
              disabled={isUploading}
            >
              {isUploading ? 'Saving...' : 'Save Text'}
            </button>
          </form>
        )}
      </div>

      {uploadStatus && (
        <div style={{
          ...styles.statusMessage,
          ...(uploadStatus.type === 'success' ? styles.statusSuccess : styles.statusError)
        }}>
          {uploadStatus.message}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  header: {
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
  typeSelector: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center'
  },
  typeButton: {
    padding: '12px 24px',
    border: '2px solid #eee',
    background: 'white',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    color: '#666'
  },
  typeButtonActive: {
    border: '2px solid #667eea',
    background: 'rgba(102, 126, 234, 0.1)',
    color: '#667eea'
  },
  content: {
    minHeight: '300px'
  },
  uploadArea: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%'
  },
  fileInput: {
    display: 'none'
  },
  fileLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px',
    border: '3px dashed #ddd',
    borderRadius: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    minWidth: '400px'
  },
  uploadIcon: {
    fontSize: '64px',
    marginBottom: '16px'
  },
  uploadText: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: '8px'
  },
  uploadHint: {
    fontSize: '14px',
    color: '#999'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    maxWidth: '600px',
    margin: '0 auto'
  },
  textInput: {
    padding: '16px',
    border: '2px solid #eee',
    borderRadius: '12px',
    fontSize: '16px',
    outline: 'none'
  },
  textarea: {
    padding: '16px',
    border: '2px solid #eee',
    borderRadius: '12px',
    fontSize: '16px',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit'
  },
  submitButton: {
    padding: '16px 32px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  submitButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed'
  },
  statusMessage: {
    padding: '16px',
    borderRadius: '12px',
    textAlign: 'center',
    fontWeight: '600'
  },
  statusSuccess: {
    background: 'rgba(34, 197, 94, 0.1)',
    color: '#16a34a'
  },
  statusError: {
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#dc2626'
  }
};

export default UploadPanel;