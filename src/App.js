import React, { useState } from 'react';
import BookTable from './components/BookTable';
import BookForm from './components/BookForm';
import Notification from './components/Notification';
import './App.css';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [notification, setNotification] = useState({ open: false, message: '', type: '' });

  const showNotification = (message, type = 'success') => {
    setNotification({ open: true, message, type });
    setTimeout(() => setNotification({ open: false, message: '', type: '' }), 3000);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingBook(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Book Management Dashboard</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setIsFormOpen(true)}
        >
          <span>+</span>
          Add New Book
        </button>
      </header>

      <main className="app-main">
        <BookTable onEdit={handleEdit} showNotification={showNotification} />
      </main>

      {isFormOpen && (
        <BookForm 
          book={editingBook}
          onClose={handleCloseForm}
          showNotification={showNotification}
        />
      )}

      <Notification 
        open={notification.open}
        message={notification.message}
        type={notification.type}
        onClose={() => setNotification({ open: false, message: '', type: '' })}
      />
    </div>
  );
}

export default App;