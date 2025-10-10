// TodoForm.js
import React, { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle('');
  };

  return (
    <form onSubmit={submit} style={{
      width: '100%',
      display: 'flex',
      gap: 16,
      marginBottom: 32,
      background: 'rgba(255,255,255,0.8)',
      padding: '14px 16px',
      borderRadius: '16px',
      boxShadow: '0 10px 20px rgba(124, 58, 237, 0.15)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.3)'
    }}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Add your next paradise task..."
        style={{
          flex: 1,
          padding: '14px 18px',
          borderRadius: '12px',
          border: '1px solid #D1D5DB',
          outline: 'none',
          fontSize: '1rem',
          transition: 'all 0.2s ease',
          background: 'rgba(255,255,255,0.9)',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#A78BFA';
          e.target.style.boxShadow = '0 0 12px rgba(124,58,237,0.2)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#D1D5DB';
          e.target.style.boxShadow = 'none';
        }}
      />
      <button
        type="submit"
        style={{
          padding: '14px 22px',
          borderRadius: '12px',
          border: 'none',
          fontWeight: 600,
          fontSize: '0.95rem',
          background: 'linear-gradient(135deg, #A78BFA, #C4B5FD)',
          color: '#4C1D95',
          cursor: 'pointer',
          boxShadow: '0 5px 15px rgba(124, 58, 237, 0.25)',
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 8px 20px rgba(124, 58, 237, 0.35)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 5px 15px rgba(124, 58, 237, 0.25)';
        }}
      >
        Add Task
      </button>
    </form>
  );
}
