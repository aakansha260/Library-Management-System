import React, { useState } from 'react';
import axios from 'axios';

const DeleteBook = () => {
  const [bookID, setBookID] = useState('');

  const handleDeleteBook = async (e) => {
    e.preventDefault();

    try {
      // Axios delete request
      const response = await axios.delete(`http://localhost:5000/api/deleteBook/${bookID}`);
      
      alert(response.data.message); // Display success message
      setBookID(''); // Reset input field
    } catch (error) {
      console.error('Error deleting book:', error);
      alert('Error deleting book. Please try again.');
    }
  };

  return (
    <div className="container">
      <h2>Delete a Book</h2>
      <form onSubmit={handleDeleteBook}>
        <input
          type="number"
          placeholder="Enter Book ID"
          value={bookID}
          onChange={(e) => setBookID(e.target.value)}
          required
        />
        <button type="submit">Delete Book</button>
      </form>
    </div>
  );
};

export default DeleteBook;
