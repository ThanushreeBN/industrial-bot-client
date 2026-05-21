import axios from 'axios';

// In production (Vercel), calls go directly to the Render backend URL.
// In development, Vite proxy forwards /api → localhost:3001.
const BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
});

export const createSession = async () => {
  const res = await api.post('/session');
  return res.data.sessionId;
};

export const sendMessage = async (message, sessionId) => {
  const res = await api.post('/chat', { message, sessionId });
  return res.data;
};

export const getTopics = async () => {
  const res = await api.get('/topics');
  return res.data.topics;
};

export const clearSession = async (sessionId) => {
  await api.delete(`/session/${sessionId}`);
};

export default api;
