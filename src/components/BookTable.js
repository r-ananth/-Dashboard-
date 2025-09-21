import React, { useState } from 'react';
import { useBooks } from '../hooks/useBooks';
import ConfirmationDialog from './ConfirmationDialog';
import LoadingSkeleton from './LoadingSkeleton';
import "./BookTable.css"
const BookTable = ({ onEdit, showNotification }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);

  const { 
    books, 
    filteredBooks,
    totalPages, 
    isLoading, 
    removeBook,
  } = useBooks(page, search, genreFilter, statusFilter);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1); // Reset to first page when search changes
  };

  const handleGenreFilterChange = (e) => {
    setGenreFilter(e.target.value);
    setPage(1);
  };

  const handleStatusFilterChange = (e) => {
    setStatusFilter(e.target.value);
    setPage(1);
  };

  const handleDeleteClick = (book) => {
    setBookToDelete(book);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      const success = await removeBook(bookToDelete.id);
      if (success) {
        showNotification('Book deleted successfully!');
      } else {
        showNotification('Failed to delete book.', 'error');
      }
      setDeleteConfirmOpen(false);
      setBookToDelete(null);
    } catch (error) {
      showNotification('Failed to delete book.', 'error');
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirmOpen(false);
    setBookToDelete(null);
  };

  // Extract unique genres for filter dropdown
  const uniqueGenres = ['all', 'Fiction', 'Non-Fiction', 'Science Fiction', 'Mystery', 'Fantasy', 'Biography'];

  if (isLoading && page === 1) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>
        
        <div className="filters">
          <select 
            value={genreFilter} 
            onChange={handleGenreFilterChange}
            className="filter-select"
          >
            <option value="all">All Genres</option>
            {uniqueGenres.filter(g => g !== 'all').map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
          
          <select 
            value={statusFilter} 
            onChange={handleStatusFilterChange}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>
        </div>
      </div>

      <table className="books-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Published Year</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.genre}</td>
              <td>{book.publishedYear}</td>
              <td>
                <span className={`status-badge status-${book.status.toLowerCase()}`}>
                  {book.status}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button 
                    className="btn btn-secondary"
                    onClick={() => onEdit(book)}
                  >
                    <span>✏️</span>
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleDeleteClick(book)}
                  >
                    <span>🗑️</span>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          
          {books.length === 0 && !isLoading && (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>
                No books found. {search ? 'Try adjusting your search.' : 'Add a new book to get started.'}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="pagination">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))} 
            disabled={page === 1}
          >
            Previous
          </button>
          
          <span className="pagination-info">
            Page {page} of {totalPages}
          </span>
          
          <button 
            onClick={() => setPage(p => Math.min(totalPages, p + 1))} 
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}

      <ConfirmationDialog
        open={deleteConfirmOpen}
        title="Confirm Delete"
        message={`Are you sure you want to delete "${bookToDelete?.title}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default BookTable;