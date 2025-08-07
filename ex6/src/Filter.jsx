import React, { useState } from 'react';
import './Filter.css'; 

const FilterableTodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build a project' },
    { id: 3, text: 'Read documentation' },
    { id: 4, text: 'Practice coding' }
  ]);

  const [newTodo, setNewTodo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddTodo = () => {
    if (newTodo.trim() === '') return;

    const newItem = {
      id: Date.now(),
      text: newTodo.trim()
    };

    setTodos([...todos, newItem]);
    setNewTodo('');
  };

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="todo-container">
      <h1>Filterable Todo List</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Search todos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Add a new todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <li key={todo.id}>{todo.text}</li>
          ))
        ) : (
          <li className="no-results">No todos match your search.</li>
        )}
      </ul>
    </div>
  );
};

export default FilterableTodoList;
