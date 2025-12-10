import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
});

// Projects
export const getProjects = () => api.get('/projects');
export const createProject = (data) => api.post('/projects', data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// Clients
export const getClients = () => api.get('/clients');
export const createClient = (data) => api.post('/clients', data);
export const deleteClient = (id) => api.delete(`/clients/${id}`);

// Contacts
export const submitContact = (data) => api.post('/contacts', data);
export const getContacts = () => api.get('/contacts');
export const deleteContact = (id) => api.delete(`/contacts/${id}`);

// Subscribers
export const subscribeNewsletter = (data) => api.post('/subscribers', data);
export const getSubscribers = () => api.get('/subscribers');

export default api;
