import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Tutorials
export const fetchTutorials = (params = {}) => api.get('/tutorials', { params });
export const fetchTutorial = (id) => api.get(`/tutorials/${id}`);
export const fetchCategories = () => api.get('/tutorials/categories');

// Projects
export const fetchProjects = (params = {}) => api.get('/projects', { params });
export const fetchProject = (id) => api.get(`/projects/${id}`);

// Contact
export const submitContact = (data) => api.post('/contact', data);

// Newsletter
export const subscribeNewsletter = (email) => api.post('/newsletter', { email });

// Chat
export const sendChatMessage = (message, sessionId) =>
  api.post('/chat', { message, sessionId });

export default api;
