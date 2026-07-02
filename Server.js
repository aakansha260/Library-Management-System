const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const port = 5000;

const app = express();
app.use(bodyParser.json());
app.use(cors());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'aaka26',
  database: 'library'
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to database');
});

// Get Available Books
app.get('/api/books', (req, res) => {
  db.query('CALL ListAvailableBooks()', (err, result) => {
    if (err) {
      console.error('Error fetching available books:', err);
      return res.status(500).send('Error fetching available books');
    }
    res.json(result[0]); 
  });
});

//Add book
app.post('/api/addBook', (req, res) => {
    const { title, author, genre, publicationYear, availabilityStatus, publisherID, categoryID } = req.body;
    const sql = 'CALL AddNewBook(?, ?, ?, ?, ?, ?, ?)';
    
    db.query(sql, [title, author, genre, publicationYear, availabilityStatus, publisherID, categoryID], (err, results) => {
      if (err) {
        console.error('Error adding book:', err);
        return res.status(500).json({ error: err.message });
      }
      res.status(200).json({ message: results[0][0].Message });
    });
  });

// Delete Book 
app.delete('/api/deleteBook/:id', (req, res) => {
    const bookID = req.params.id;
    const sql = 'CALL DeleteBook(?)';
    db.query(sql, [bookID], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json({ message: results[0][0].Message });
    });
});

//Borrow book
app.post('/api/borrowBook', (req, res) => {
    const { memberID, bookID, borrowDate, dueDate } = req.body;
    const sql = 'CALL BorrowBook(?, ?, ?, ?)';
    
    db.query(sql, [memberID, bookID, borrowDate, dueDate], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(200).json({ message: results[0][0].Message });
    });
  });

  //Add member
  app.post('/api/addMember', (req, res) => {
    const { firstName, lastName, address, contact, membershipID, registrationDate } = req.body;
    const sql = 'CALL AddNewMember(?, ?, ?, ?, ?, ?)';
    
    db.query(sql, [firstName, lastName, address, contact, membershipID, registrationDate], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(200).json({ message: results[0][0].Message });
    });
  });
  
  //Count by Genre
  app.get('/api/countBooksByGenre', (req, res) => {
    const genre = req.query.genre;
    db.query('SELECT CountBooksByGenre(?) AS count', [genre], (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(result[0]);
    });
  });

  //Get membership details
  app.get('/api/membership/:memberID', (req, res) => {
    const memberID = req.params.memberID;
    const query = `SELECT GetMembershipDetails(${memberID}) AS MembershipDetails`;
    db.query(query, (err, result) => {
      if (err) {
        console.error('Error retrieving membership details:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
  
      res.json({ membershipDetails: result[0].MembershipDetails });
    });
  });

  

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
