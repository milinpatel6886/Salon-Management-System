import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
});

// Function to get loading context - will be set by App.jsx
let setIsLoading = null;

export const setLoadingCallback = (callback) => {
    setIsLoading = callback;
};

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('salonToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;

    // Show loading spinner
    if (setIsLoading) setIsLoading(true);

    return config;
});

api.interceptors.response.use(
    (res) => {
        // Hide loading spinner
        if (setIsLoading) setIsLoading(false);
        return res;
    },
    (err) => {
        // Hide loading spinner on error
        if (setIsLoading) setIsLoading(false);

        if (err.response?.status === 401) {
            localStorage.removeItem('salonToken');
            localStorage.removeItem('salonUser');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

export default api;
