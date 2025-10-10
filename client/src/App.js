// App.js
import React, { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    try {
      const res = await fetch('/api/todos');
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (title) => {
    try {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      const newTodo = await res.json();
      setTodos(prev => [newTodo, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t._id === id);
    if (!todo) return;
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      const updated = await res.json();
      setTodos(prev => prev.map(t => t._id === id ? updated : t));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`/api/todos/${id}`, { method: 'DELETE' });
      setTodos(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #E0F7FA 0%, #FCE4EC 50%, #F3E8FF 100%)', // Soft pastel paradise
      fontFamily: '"Poppins", sans-serif',
    }}>
      <div style={{
        width: '100%',
        maxWidth: 600,
        backdropFilter: 'blur(15px)',
        background: 'rgba(255,255,255,0.65)',
        borderRadius: '24px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
        padding: '50px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        border: '1px solid rgba(255,255,255,0.4)'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '800',
          color: '#7C3AED',
          marginBottom: '32px',
          textAlign: 'center',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 6px rgba(124, 58, 237, 0.3)'
        }}>Pastel Paradise Todo</h1>

        <TodoForm onAdd={addTodo} />

        {loading ? (
          <p style={{
            fontSize: '1.2rem',
            color: '#9CA3AF',
            fontStyle: 'italic',
            marginTop: 30,
          }}>Fetching your paradise tasks...</p>
        ) : (
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        )}
      </div>
    </div>
  );
}

export default App;
