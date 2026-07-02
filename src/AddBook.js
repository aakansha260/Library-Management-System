import React, { useState } from 'react';
import './App.css'

const AddBook = () => {
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    genre: '',
    publicationYear: '',
    availabilityStatus: true,
    publisherID: '',
    categoryID: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/addBook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newBook),
      });

      const result = await response.json();
      if (response.ok) {
        alert(result.message);
        setNewBook({
          title: '',
          author: '',
          genre: '',
          publicationYear: '',
          availabilityStatus: true,
          publisherID: '',
          categoryID: ''
        });
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('Error adding book:', error);
      alert(`Error adding book: ${error.message}`);
    }
  };

  return (
    <div className="container">
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newBook.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={newBook.author}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={newBook.genre}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="publicationYear"
          placeholder="Publication Year"
          value={newBook.publicationYear}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="publisherID"
          placeholder="Publisher ID"
          value={newBook.publisherID}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="categoryID"
          placeholder="Category ID"
          value={newBook.categoryID}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
};

export default AddBook;
