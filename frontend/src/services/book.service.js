import api from './api';

const getAllBooks = () => api.get('/books');
const getBookById = (id) => api.get(`/books/${id}`);
const createBook = (data) => api.post('/books', data);
const updateBook = (id, data) => api.put(`/books/${id}`, data);
const deleteBook = (id) => api.delete(`/books/${id}`);
const searchBooks = (query) => api.get(`/books/search?query=${query}`);

export default {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
    searchBooks
};
