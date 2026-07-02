import React, { useState } from 'react';
import axios from 'axios';

const AddMember = () => {
  const [newMember, setNewMember] = useState({
    firstName: '',
    lastName: '',
    address: '',
    contact: '',
    membershipID: '',
    registrationDate: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMember({ ...newMember, [name]: value });
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/addMember', newMember);
      alert(response.data.message); // Display success message
      setNewMember({
        firstName: '',
        lastName: '',
        address: '',
        contact: '',
        membershipID: '',
        registrationDate: ''
      }); // Reset the form
    } catch (error) {
      console.error('Error adding member:', error);
      alert('Error adding member. Please try again.');
    }
  };

  return (
    <div className="container">
      <h2>Add New Member</h2>
      <form onSubmit={handleAddMember}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={newMember.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={newMember.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={newMember.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={newMember.contact}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="membershipID"
          placeholder="Membership ID"
          value={newMember.membershipID}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="registrationDate"
          value={newMember.registrationDate}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Member</button>
      </form>
    </div>
  );
};

export default AddMember;
