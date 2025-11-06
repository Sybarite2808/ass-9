import { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const [toggleLoading, setToggleLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleToggle = async () => {
    setToggleLoading(true);
    try {
      await onToggle(todo.id, !todo.completed);
    } finally {
      setToggleLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this todo?')) {
      return;
    }
    
    setDeleteLoading(true);
    try {
      await onDelete(todo.id);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="todo-item">
      <label className={`todo-label ${todo.completed ? 'completed' : ''}`}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          disabled={toggleLoading || deleteLoading}
        />
        <span>{todo.title}</span>
      </label>
      
      <button
        className="delete-btn"
        onClick={handleDelete}
        disabled={deleteLoading || toggleLoading}
      >
        {deleteLoading ? 'Deleting...' : 'Delete'}
      </button>
    </div>
  );
};

export default TodoItem;
