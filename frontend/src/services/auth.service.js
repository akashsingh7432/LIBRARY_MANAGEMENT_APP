import api from './api';

const login = (username, password) => {
  return api.post('/auth/signin', { username, password })
    .then((response) => {
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('role', response.data.roles[0]);
        localStorage.setItem('username', response.data.username);
      }
      return response.data;
    });
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('username');
};

const signup = (username, email, password) => {
  return api.post('/auth/signup', { username, email, password });
};

export default {
  login,
  logout,
  signup
};
