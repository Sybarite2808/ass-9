import { useState } from 'react';

const TodoForm = ({ onCreated, loading }) => {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const MAX_CHARS = 120;
  const charCount = title.length;
  const isOverLimit = charCount > MAX_CHARS;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Please enter a todo title');
      return;
    }
    
    if (isOverLimit) {
      setError('Title must be 120 characters or less');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await onCreated({ title: title.trim() });
      setTitle('');
    } catch (err) {
      setError(err.message || 'Failed to create todo');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form">
      <h2>Add New Todo</h2>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Todo Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={submitting || loading}
            placeholder="Enter todo title"
          />
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            disabled={submitting || loading || isOverLimit || !title.trim()}
          >
            {submitting ? 'Adding...' : 'Add Todo'}
          </button>
          <span className={`char-counter ${isOverLimit ? 'over' : ''}`}>
            {charCount} / {MAX_CHARS}
          </span>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
