import api from './api';

const getAllMembers = () => api.get('/members');
const getMemberById = (id) => api.get(`/members/${id}`);
const createMember = (data) => api.post('/members', data);
const updateMember = (id, data) => api.put(`/members/${id}`, data);
const deleteMember = (id) => api.delete(`/members/${id}`);

export default {
    getAllMembers,
    getMemberById,
    createMember,
    updateMember,
    deleteMember
};
