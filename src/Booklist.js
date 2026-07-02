import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BookList = () => {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container">
      <h2>Available Books</h2>
      <ul>
        {books.map((book, index) => (
          <li key={index}>
            {book.BookID}: {book.Title} by {book.Author} - {book.Genre} ({book.PublicationYear})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;
