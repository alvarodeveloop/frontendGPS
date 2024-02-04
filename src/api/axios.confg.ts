import axios from 'axios';

const AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_HOST_API,
    withCredentials: true
}) 
AxiosInstance.interceptors.request.use(function (config) {
  
  const authToken = localStorage.getItem('Authorization');
  const idPeriod = localStorage.getItem(import.meta.env.VITE_ID_PERIOD_COMPANY_KEY);
  if(authToken) config.headers.Authorization = `Bearer ${authToken}`;
  if(idPeriod) config.headers.id_period = idPeriod
    return config;
});



export default AxiosInstance;