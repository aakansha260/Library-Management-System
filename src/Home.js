import React, { useEffect, useState } from 'react'; 
import { Link } from 'react-router-dom';
import axios from 'axios';
import './App.css'; 

const Home = () => {
  const [books, setBooks] = useState([]);
  const [genreCount, setGenreCount] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState('');

  const [memberID, setMemberID] = useState('');
  const [membershipDetails, setMembershipDetails] = useState('');

  // Fetch available books
  const fetchBooks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  // Fetch the count of books by genre
  const handleCountBooksByGenre = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/countBooksByGenre?genre=${selectedGenre}`);
      setGenreCount(response.data.count);
    } catch (error) {
      console.error('Error counting books by genre:', error);
    }
  };

  // Fetch membership details based on MemberID
  const fetchMembershipDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/membership/${memberID}`);
      setMembershipDetails(response.data.membershipDetails);
    } catch (error) {
      console.error('Error fetching membership details:', error);
    }
  };

  // Handle form submit for membership details
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchMembershipDetails();
  };

  // Fetch books when component mounts
  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="home-container">
      <h2>Available Books</h2>
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.BookID}>
            {book.BookID}: {book.Title} by {book.Author} - {book.Genre} ({book.PublicationYear})
          </li>
        ))}
      </ul>

      {/* Buttons for book actions */}
      <div className="form-buttons">
        <Link to="/add-book">
          <button className="btn">Add Book</button>
        </Link>
        <Link to="/delete-book">
          <button className="btn">Delete Book</button>
        </Link>
        <Link to="/borrow-book">
          <button className="btn">Borrow Book</button>
        </Link>
        <Link to="/add-member">
          <button className="btn">Add Member</button>
        </Link>
      </div>

      {/* Genre count section */}
      <div className="genre-count">
        <h3>Count Books by Genre</h3>
        <input
          type="text"
          placeholder="Enter Genre"
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        />
        <button onClick={handleCountBooksByGenre} className="btn">Count Books</button>
        {genreCount > 0 && <p>Total books in {selectedGenre}: {genreCount}</p>}
      </div>

      {/* Membership details section */}
      <div className="membership-section">
        <h3>Get Membership Details</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Enter Member ID"
            value={memberID}
            onChange={(e) => setMemberID(e.target.value)}
            required
          />
          <button type="submit" className="btn">Get Details</button>
        </form>

        {membershipDetails && (
          <div className="membership-details">
            <h4>Membership Details:</h4>
            <p>{membershipDetails}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
