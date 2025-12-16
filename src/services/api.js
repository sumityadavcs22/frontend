import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/upload/file', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const uploadURL = async (url) => {
  const response = await api.post('/upload/url', { url });
  return response.data;
};

export const uploadText = async (text, title) => {
  const response = await api.post('/upload/text', { text, title });
  return response.data;
};

export const queryKnowledgeBase = async (query, options = {}) => {
  const response = await api.post('/query', {
    query,
    ...options,
  });
  return response.data;
};

export const streamQuery = async (query, options = {}, onToken, onSources, onError) => {
  try {
    const response = await fetch(`${API_BASE_URL}/query/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        ...options,
      }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          
          if (data === '[DONE]') {
            return;
          }

          try {
            const parsed = JSON.parse(data);
            
            if (parsed.type === 'token') {
              onToken(parsed.content);
            } else if (parsed.type === 'sources') {
              onSources(parsed.sources);
            } else if (parsed.type === 'answer') {
              onToken(parsed.content);
            } else if (parsed.type === 'error') {
              onError(parsed.message);
            }
          } catch (e) {
            // Skip invalid JSON
          }
        }
      }
    }
  } catch (error) {
    onError(error.message);
  }
};

export const getDocuments = async () => {
  const response = await api.get('/documents');
  return response.data;
};

export const deleteDocument = async (id) => {
  const response = await api.delete(`/documents/${id}`);
  return response.data;
};

export default api;