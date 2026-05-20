import api from './api';

const getAllFines = () => api.get('/fines');
const getFinesByMemberId = (memberId) => api.get(`/fines/member/${memberId}`);
const payFine = (fineId) => api.post(`/fines/pay/${fineId}`);

export default {
    getAllFines,
    getFinesByMemberId,
    payFine
};
