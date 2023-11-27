import axios from 'axios';

const AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_HOST_API,
}) 
AxiosInstance.interceptors.request.use(function (config) {
  
  const authToken = localStorage.getItem('Authorization');
  if(authToken) config.headers.Authorization = `Bearer ${authToken}`;
  console.log(config);
    return config;
});



export default AxiosInstance;