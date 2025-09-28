import api from '../services/api';

export default function useAuth() {
  const login = async ({ username, password }) => {
    const res = await api.post('/auth/login', { username, password });
    // res.data.token  (FakeStore returns a token field)
    localStorage.setItem('token', res.data.token);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
  };

  const isAuthenticated = () => !!localStorage.getItem('token');

  return { login, logout, isAuthenticated };
}