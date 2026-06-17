import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8585/commerce/web-service/api',
});

export const commerceService = {
  uploadCSV: async (file: File) => {
    const formData = new FormData();
    // Probamos con 'file'. Si el backend espera otro nombre (ej: 'csv' o 'commerceFile'),
    // este es el nombre que debe cambiarse aquí.
    formData.append('file', file);
    return api.post('/commerce/upload', formData);
  },

  processDate: async (processDate: string) => {
    // Probamos enviando la fecha como query parameter, que es común para disparar procesos.
    return api.post(`/commerce/process?processDate=${processDate}`);
  },

  getQuarantine: async () => {
    return api.get('/commerce/quarantine');
  },
};

export default api;
