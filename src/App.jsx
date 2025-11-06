import { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const session = localStorage.getItem('session');
    if (session) {
      try {
        const userData = JSON.parse(session);
        setUser(userData);
      } catch (err) {
        localStorage.removeItem('session');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('session');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-overlay">
          <div className="spinner"></div>
          <span style={{ marginLeft: '0.5rem' }}>Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {!user ? (
        <LoginForm onLoggedIn={handleLogin} />
      ) : (
        <TodoList user={user} onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
