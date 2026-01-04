import axios from 'axios';
// For Android Emulator, use 10.0.2.2. For physical device, use your IP.
// Since User might use ngrok or local, we start with localhost/10.0.2.2
const API_URL = 'http://10.0.2.2:8080/api'; 

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export default api;
