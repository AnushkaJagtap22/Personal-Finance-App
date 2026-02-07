import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000',
});

export const addTransaction = async (transaction) => {
    const response = await api.post('/transactions', transaction);
    return response.data;
};

export const getTransactions = async () => {
    const response = await api.get('/transactions');
    return response.data;
};

export const getWeeklyReport = async () => {
    const response = await api.get('/report/weekly');
    return response.data;
};

export default api;
