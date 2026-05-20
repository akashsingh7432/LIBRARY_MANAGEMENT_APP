import api from './api';

const getAllIssues = () => api.get('/issues');
const issueBook = (data) => api.post('/issues/issue-book', data);
const returnBook = (issueId) => api.post(`/issues/return-book/${issueId}`);

export default {
    getAllIssues,
    issueBook,
    returnBook
};
