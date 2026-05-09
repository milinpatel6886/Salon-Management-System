import axios from "axios";

import { LOGIN } from "../../constant/apiEndpoints";

const client = axios.create({
    headers: {
        "Content-Type": "application/json",
    },
});

client.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("salonToken");

        // 🔹 Auth API → let Axios handle FormData headers
        if (config.url?.includes(LOGIN)) {
            delete config.headers["Content-Type"];
        }

        // 🔹 Attach token for ALL authenticated requests
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

const request = (options) => {
    return client(options)
        .then((response) => response.data)
        .catch((error) => {
            if (
                error?.response &&
                (error.response.status === 401 || error.response.status === 403)
            ) {
                window.location.href = "/";
                localStorage.clear()
            }
            return Promise.reject(error.response || error.message);
        });
};

export default request;
