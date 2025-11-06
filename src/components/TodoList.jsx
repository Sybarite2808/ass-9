import { useState, useEffect, useRef } from 'react';
import { getTodos, createTodo, deleteTodo, updateTodo } from '../api/todosApi';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

const TodoList = ({ user, onLogout }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  
  const limit = 5;
  const totalPages = Math.ceil(total / limit);
  const abortControllerRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  // Fetch todos with debounced search and abort controller
  const fetchTodos = async (currentPage = page, searchTerm = search) => {
    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError('');

    try {
      const result = await getTodos({
        userId: user.id,
        page: currentPage,
        limit,
        search: searchTerm,
        signal: abortControllerRef.current.signal
      });
      
      setTodos(result.todos);
      setTotal(result.total);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load todos');
      }
    } finally {
      setLoading(false);
    }
  };

  // Debounced search effect
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      // Reset to page 1 when searching
      const newPage = search !== searchTimeoutRef.previousSearch ? 1 : page;
      searchTimeoutRef.previousSearch = search;
      
      if (newPage !== page) {
        setPage(newPage);
      }
      
      fetchTodos(newPage, search);
    }, 500);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [search, page, user.id]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const handleCreateTodo = async (todoData) => {
    const newTodo = {
      ...todoData,
      completed: false,
      userId: user.id
    };

    const created = await createTodo(newTodo);
    
    // Optimistic update - prepend to current list
    setTodos(prev => [created, ...prev]);
    setTotal(prev => prev + 1);
  };

  const handleToggleTodo = async (id, completed) => {
    // Optimistic update
    const previousTodos = todos;
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed } : todo
    ));

    try {
      await updateTodo(id, { completed });
    } catch (err) {
      // Rollback on failure
      setTodos(previousTodos);
      setError(err.message || 'Failed to update todo');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDeleteTodo = async (id) => {
    // Optimistic update
    const previousTodos = todos;
    const previousTotal = total;
    
    setTodos(prev => prev.filter(todo => todo.id !== id));
    setTotal(prev => prev - 1);

    try {
      await deleteTodo(id);
    } catch (err) {
      // Rollback on failure
      setTodos(previousTodos);
      setTotal(previousTotal);
      setError(err.message || 'Failed to delete todo');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>My Todos</h1>
        <div className="user-info">
          <span>Welcome, {user.username}!</span>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <TodoForm onCreated={handleCreateTodo} loading={loading} />

      <div className="search-container">
        <input
          type="text"
          placeholder="Search todos..."
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <span style={{ marginLeft: '0.5rem' }}>Loading todos...</span>
        </div>
      )}

      {!loading && todos.length === 0 && !search && (
        <div className="empty-state">
          <h3>No todos yet!</h3>
          <p>Create your first todo above to get started.</p>
        </div>
      )}

      {!loading && todos.length === 0 && search && (
        <div className="empty-state">
          <h3>No todos found</h3>
          <p>Try a different search term.</p>
        </div>
      )}

      {!loading && todos.length > 0 && (
        <>
          <div className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button 
                onClick={handlePrevPage} 
                disabled={page === 1}
              >
                Previous
              </button>
              <span className="page-info">
                Page {page} of {totalPages} ({total} total)
              </span>
              <button 
                onClick={handleNextPage} 
                disabled={page >= totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TodoList;
