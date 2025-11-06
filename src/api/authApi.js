import { http } from './http.js';

export const login = async (username, password) => {
  const response = await http.get(`/users?username=${username}&password=${password}`);
  return response.data;
};
