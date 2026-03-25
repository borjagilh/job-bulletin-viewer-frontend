// src/services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

/**
 * Obtiene todas las ofertas de empleo con filtros opcionales
 * @param {Object} filters - Filtros de búsqueda
 * @param {string} filters.source - Fuente del boletín
 * @param {string} filters.category - Categoría de la oferta
 * @param {string} filters.search - Término de búsqueda
 * @returns {Promise<Array>} Lista de ofertas
 */
export const fetchJobs = async (filters = {}) => {
    try {
        const params = new URLSearchParams();

        if (filters.source && filters.source !== 'all') {
            params.append('source', filters.source);
        }

        if (filters.category && filters.category !== 'all') {
            params.append('category', filters.category);
        }

        if (filters.search) {
            params.append('search', filters.search);
        }

        const response = await api.get(`/jobs?${params.toString()}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching jobs:', error);
        throw error;
    }
};

/**
 * Obtiene los detalles de una oferta específica
 * @param {number} id - ID de la oferta
 * @returns {Promise<Object>} Detalles de la oferta
 */
export const fetchJobById = async (id) => {
    try {
        const response = await api.get(`/jobs/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching job ${id}:`, error);
        throw error;
    }
};

/**
 * Obtiene estadísticas generales del sistema
 * @returns {Promise<Object>} Estadísticas
 */
export const fetchStats = async () => {
    try {
        const response = await api.get('/stats');
        return response.data;
    } catch (error) {
        console.error('Error fetching stats:', error);
        throw error;
    }
};

/**
 * Dispara manualmente el proceso de scraping
 * @returns {Promise<Object>} Resultado del scraping
 */
export const triggerScrape = async () => {
    try {
        const response = await api.post('/scrape');
        return response.data;
    } catch (error) {
        console.error('Error triggering scrape:', error);
        throw error;
    }
};

export default api;