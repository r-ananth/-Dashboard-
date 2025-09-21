import { useState, useEffect } from 'react';
import { getBooks, createBook, updateBook, deleteBook, initializeSampleData } from '../services/api';
export const useBooks = (page = 1, search = '', genre = '', status = '') => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [paginatedBooks, setPaginatedBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // Initialize sample data on first load
  useEffect(() => {
    initializeSampleData();
    fetchBooks();
  }, []);

  // Filter and paginate books when any parameter changes
  useEffect(() => {
    filterAndPaginateBooks();
  }, [books, page, search, genre, status]);

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      const response = await getBooks();
      setBooks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch books');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndPaginateBooks = () => {
    let result = [...books];

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(book => 
        book.title.toLowerCase().includes(searchLower) ||
        book.author.toLowerCase().includes(searchLower)
      );
    }

    // Apply genre filter
    if (genre && genre !== 'all') {
      result = result.filter(book => book.genre === genre);
    }

    // Apply status filter
    if (status && status !== 'all') {
      result = result.filter(book => book.status === status);
    }

    setFilteredBooks(result);

    // Apply pagination
    const pageSize = 10;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    setPaginatedBooks(result.slice(startIndex, endIndex));
    setTotalPages(Math.ceil(result.length / pageSize));
  };

  const addBook = async (bookData) => {
    try {
      setIsLoading(true);
      await createBook(bookData);
      await fetchBooks(); // Refresh the list
      return true;
    } catch (err) {
      setError('Failed to add book');
      console.error(err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const editBook = async (id, bookData) => {
    try {
      setIsLoading(true);
      await updateBook(id, bookData);
      await fetchBooks(); // Refresh the list
      return true;
    } catch (err) {
      setError('Failed to update book');
      console.error(err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const removeBook = async (id) => {
    try {
      setIsLoading(true);
      await deleteBook(id);
      await fetchBooks(); // Refresh the list
      return true;
    } catch (err) {
      setError('Failed to delete book');
      console.error(err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    books: paginatedBooks,
    filteredBooks,
    isLoading,
    error,
    totalPages,
    addBook,
    editBook,
    removeBook,
    refetch: fetchBooks
  };
};