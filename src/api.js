import axios from 'axios';

// One shared Axios instance: change VITE_API_URL in .env to point to another API.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
});

export default api;
