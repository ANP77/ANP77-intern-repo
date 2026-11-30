import axios from 'axios';

const axiosInstance = axios.create({
    // Set the base URL 
    baseURL: 'https://jsonplaceholder.typicode.com',
    headers: {
        // Set the default headers for the requests
        accept: '*/*',
        'Content-Type': 'application/json',
    },
    // Set the timeout for the requests
    timeout: 5000,      
});

axiosInstance.interceptors.request.use(
    (config) => {
        config.headers['X-Request-ID'] = crypto.randomUUID();

        // Retrieve the token from localStorage 
        const token = localStorage.getItem('token');

        // If the token exists, add it to the Authorization header
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    // Handle request errors
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosInstance;