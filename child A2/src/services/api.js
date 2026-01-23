import axios from 'axios';

// Base URL for your Spring Boot Backend
const API_URL = "http://localhost:8080/api";

const api = axios.create({
    baseURL: API_URL,
});

export default api;