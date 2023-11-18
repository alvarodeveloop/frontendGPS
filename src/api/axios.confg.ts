import axios from 'axios';

axios.interceptors.request.use(function (config) {
    const authToken = localStorage.getItem('authorization');
    if(!authToken) config.headers.Authorization = authToken;
    return config;
  });

const AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_HOST_API,
}) 


export default AxiosInstance;