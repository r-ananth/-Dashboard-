import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useBooks } from '../hooks/useBooks';
import './BookForm.css'
const BookForm = ({ book, onClose, showNotification }) => {
  const { addBook, editBook, isLoading } = useBooks();
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    reset,
    setValue 
  } = useForm();

  useEffect(() => {
    if (book) {
      // Pre-fill form when editing
      setValue('title', book.title);
      setValue('author', book.author);
      setValue('genre', book.genre);
      setValue('publishedYear', book.publishedYear);
      setValue('status', book.status);
    } else {
      // Reset form when adding new book
      reset();
    }
  }, [book, reset, setValue]);

  const onSubmit = async (data) => {
    try {
      let success = false;
      
      if (book) {
        // Update existing book
        success = await editBook(book.id, data);
      } else {
        // Create new book
        success = await addBook(data);
      }
      
      if (success) {
        showNotification(book ? 'Book updated successfully!' : 'Book added successfully!');
        onClose();
      } else {
        showNotification('Failed to save book.', 'error');
      }
    } catch (error) {
      showNotification('Failed to save book.', 'error');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="modal-close" onClick={onClose}>
            <span>×</span>
          </button>
        </div>
        
        <div className="modal-body">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                className={`form-input ${errors.title ? 'error' : ''}`}
                {...register('title', { required: 'Title is required' })}
              />
              {errors.title && <p className="form-error">{errors.title.message}</p>}
            </div>
            
            <div className="form-group">
              <label className="form-label">Author</label>
              <input
                type="text"
                className={`form-input ${errors.author ? 'error' : ''}`}
                {...register('author', { required: 'Author is required' })}
              />
              {errors.author && <p className="form-error">{errors.author.message}</p>}
            </div>
            
            <div className="form-group">
              <label className="form-label">Genre</label>
              <select
                className={`form-select ${errors.genre ? 'error' : ''}`}
                {...register('genre', { required: 'Genre is required' })}
              >
                <option value="">Select Genre</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science Fiction">Science Fiction</option>
                <option value="Mystery">Mystery</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Biography">Biography</option>
              </select>
              {errors.genre && <p className="form-error">{errors.genre.message}</p>}
            </div>
            
            <div className="form-group">
              <label className="form-label">Published Year</label>
              <input
                type="number"
                className={`form-input ${errors.publishedYear ? 'error' : ''}`}
                {...register('publishedYear', { 
                  required: 'Published year is required',
                  min: { value: 1000, message: 'Year must be after 1000' },
                  max: { value: new Date().getFullYear(), message: 'Year cannot be in the future' }
                })}
              />
              {errors.publishedYear && <p className="form-error">{errors.publishedYear.message}</p>}
            </div>
            
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className={`form-select ${errors.status ? 'error' : ''}`}
                {...register('status', { required: 'Status is required' })}
              >
                <option value="">Select Status</option>
                <option value="Available">Available</option>
                <option value="Issued">Issued</option>
              </select>
              {errors.status && <p className="form-error">{errors.status.message}</p>}
            </div>
            
            <div className="form-actions">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={onClose}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : (book ? 'Update' : 'Add')} Book
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookForm;