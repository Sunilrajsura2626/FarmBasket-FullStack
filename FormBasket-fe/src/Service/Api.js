import axios from "axios";

const API = axios.create({

    baseURL: "http://localhost:8080",

    headers: {
        "Content-Type": "application/json"
    }

});

// Automatically attach JWT Token
API.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        if (token) {

            config.headers = config.headers || {};

            config.headers.Authorization = `Bearer ${token}`;

        }

        return config;

    },

    (error) => {

        return Promise.reject(error);

    }

);

// Handle API Response Errors
API.interceptors.response.use(

    (response) => {

        return response;

    },

    (error) => {

        console.error("API Error:", error.response?.status);
        console.error("API Error Details:", error.response?.data);

        return Promise.reject(error);

    }

);

export default API;