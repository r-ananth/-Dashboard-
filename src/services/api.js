// Mock API service using localStorage as a simple data store

// Generate a unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Get all books from localStorage
export const getBooks = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const books = JSON.parse(localStorage.getItem('books') || '[]');
      resolve({ data: books });
    }, 500); // Simulate network delay
  });
};

// Create a new book
export const createBook = (bookData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const books = JSON.parse(localStorage.getItem('books') || '[]');
        const newBook = { 
          id: generateId(), 
          ...bookData,
          publishedYear: parseInt(bookData.publishedYear)
        };
        books.push(newBook);
        localStorage.setItem('books', JSON.stringify(books));
        resolve({ data: newBook });
      } catch (error) {
        reject(error);
      }
    }, 500);
  });
};

// Update a book
export const updateBook = (id, bookData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const books = JSON.parse(localStorage.getItem('books') || '[]');
        const index = books.findIndex(book => book.id === id);
        
        if (index === -1) {
          reject(new Error('Book not found'));
          return;
        }
        
        books[index] = { 
          ...books[index], 
          ...bookData,
          publishedYear: parseInt(bookData.publishedYear)
        };
        localStorage.setItem('books', JSON.stringify(books));
        resolve({ data: books[index] });
      } catch (error) {
        reject(error);
      }
    }, 500);
  });
};

// Delete a book
export const deleteBook = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const books = JSON.parse(localStorage.getItem('books') || '[]');
        const filteredBooks = books.filter(book => book.id !== id);
        localStorage.setItem('books', JSON.stringify(filteredBooks));
        resolve({ data: { id } });
      } catch (error) {
        reject(error);
      }
    }, 500);
  });
};

// Initialize with sample data if empty
export const initializeSampleData = () => {
  const books = JSON.parse(localStorage.getItem('books') || '[]');
  if (books.length === 0) {
    const sampleBooks = [
      { id: generateId(), title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Fiction', publishedYear: 1960, status: 'Available' },
      { id: generateId(), title: '1984', author: 'George Orwell', genre: 'Science Fiction', publishedYear: 1949, status: 'Issued' },
      { id: generateId(), title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', publishedYear: 1925, status: 'Available' },
      { id: generateId(), title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Fiction', publishedYear: 1813, status: 'Available' },
      { id: generateId(), title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', publishedYear: 1937, status: 'Issued' },
      { id: generateId(), title: 'The Catcher in the Rye', author: 'J.D. Salinger', genre: 'Fiction', publishedYear: 1951, status: 'Available' },
      { id: generateId(), title: 'To the Lighthouse', author: 'Virginia Woolf', genre: 'Fiction', publishedYear: 1927, status: 'Available' },
      { id: generateId(), title: 'Moby-Dick', author: 'Herman Melville', genre: 'Fiction', publishedYear: 1851, status: 'Issued' },
      { id: generateId(), title: 'Brave New World', author: 'Aldous Huxley', genre: 'Science Fiction', publishedYear: 1932, status: 'Available' },
      { id: generateId(), title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', genre: 'Fantasy', publishedYear: 1954, status: 'Available' },
    ];
    localStorage.setItem('books', JSON.stringify(sampleBooks));
  }
};