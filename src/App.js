import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddBook from './AddBook';
import DeleteBook from './DeleteBook';
import BorrowBook from './BorrowBook';
import AddMember from './AddMember';
import Home from './Home';
import './App.css'; // Import your CSS styles

const App = () => {
  return (
    <Router>
      <div className="container">
        <h1>Library Management System</h1>

        {/* Navigation Links */}
        <nav className="nav-container">
          <Link to="/" className="nav-link">Home</Link>
        </nav>

        {/* Define Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/delete-book" element={<DeleteBook />} />
          <Route path="/borrow-book" element={<BorrowBook />} />
          <Route path="/add-member" element={<AddMember />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
