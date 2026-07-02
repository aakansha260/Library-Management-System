import React, { useState } from 'react';
import axios from 'axios';

const BorrowBook = () => {
  const [borrowDetails, setBorrowDetails] = useState({
    memberID: '',
    bookID: '',
    borrowDate: '',
    dueDate: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBorrowDetails({ ...borrowDetails, [name]: value });
  };

  const handleBorrowBook = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/borrowBook', borrowDetails);
      alert(response.data.message); 
      setBorrowDetails({
        memberID: '',
        bookID: '',
        borrowDate: '',
        dueDate: ''
      }); 
    } catch (error) {
      console.error('Error borrowing book:', error);
      alert('Error borrowing book. Please try again.');
    }
  };

  return (
    <div className="container">
      <h2>Borrow a Book</h2>
      <form onSubmit={handleBorrowBook}>
        <input
          type="number"
          name="memberID"
          placeholder="Member ID"
          value={borrowDetails.memberID}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="bookID"
          placeholder="Book ID"
          value={borrowDetails.bookID}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="borrowDate"
          value={borrowDetails.borrowDate}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dueDate"
          value={borrowDetails.dueDate}
          onChange={handleChange}
          required
        />
        <button type="submit">Borrow Book</button>
      </form>
    </div>
  );
};

export default BorrowBook;
