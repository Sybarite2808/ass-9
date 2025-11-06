import { http } from './http.js';

export const getTodos = async (params = {}) => {
  const { userId, page = 1, limit = 5, search = '', signal } = params;
  const searchParam = search ? `&q=${encodeURIComponent(search)}` : '';
  const url = `/todos?userId=${userId}&_page=${page}&_limit=${limit}&_sort=id&_order=desc${searchParam}`;
  
  const response = await http.get(url, { signal });
  return {
    todos: response.data,
    total: parseInt(response.headers['x-total-count'] || '0', 10)
  };
};

export const createTodo = async (todo) => {
  const response = await http.post('/todos', todo);
  return response.data;
};

export const deleteTodo = async (id) => {
  await http.delete(`/todos/${id}`);
};

export const updateTodo = async (id, updates) => {
  const response = await http.patch(`/todos/${id}`, updates);
  return response.data;
};
