import React, { useState } from 'react';
import './TodoList.css'; 

const TodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Practice coding' },
    { id: 3, text: 'Build something cool' }
  ]);
  const [newTodo, setNewTodo] = useState('');

  const handleAddTodo = () => {
    if (newTodo.trim() === '') return;

    const newItem = {
      id: Date.now(), 
      text: newTodo.trim()
    };

    setTodos([...todos, newItem]);
    setNewTodo('');
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter a new todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
