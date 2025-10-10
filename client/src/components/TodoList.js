// TodoList.js
import React from 'react';

export default function TodoList({ todos, onToggle, onDelete }) {
  if (!todos.length) {
    return (
      <div style={{
        padding: '40px 20px',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.7)',
        borderRadius: '16px',
        boxShadow: '0 8px 20px rgba(124, 58, 237, 0.08)',
        fontStyle: 'italic',
        color: '#9CA3AF',
        border: '1px solid rgba(255,255,255,0.3)'
      }}>
        No tasks yet — your paradise awaits!
      </div>
    );
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, width: '100%' }}>
      {todos.map(todo => (
        <li key={todo._id} style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          marginBottom: 16,
          borderRadius: 16,
          background: todo.completed 
            ? 'linear-gradient(135deg, #D8B4FE, #F0ABFC)' 
            : 'linear-gradient(135deg, #B0E0E6, #D8F3DC)',
          boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
          transition: 'all 0.25s ease'
        }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo._id)}
              style={{
                width: 20,
                height: 20,
                accentColor: '#C4B5FD',
                cursor: 'pointer'
              }}
            />
            <span style={{
              fontSize: '1rem',
              fontWeight: 500,
              color: todo.completed ? '#6B7280' : '#1F2937',
              textDecoration: todo.completed ? 'line-through' : 'none'
            }}>
              {todo.title}
            </span>
          </div>
          <button
            onClick={() => onDelete(todo._id)}
            style={{
              padding: '8px 14px',
              borderRadius: 12,
              border: 'none',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #FECACA, #FCA5A5)',
              color: '#991B1B',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(248, 113, 113, 0.2)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 6px 18px rgba(248, 113, 113, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 4px 12px rgba(248, 113, 113, 0.2)';
            }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
