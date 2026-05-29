import React, { useEffect, useState } from 'react';
import { getAllMembers, registerMember, deleteMember } from '../Services/MemberService';
import axios from 'axios';

function MembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    password: '',
    department: '',
    phone_number: ''
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getAllMembers();
      setMembers(data);
    } catch (fetchError) {
      console.error('Error loading members:', fetchError);
      setError(fetchError.toString());
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      await registerMember(formData);
      setSuccess('Member added successfully');
      setFormData({
        userName: '',
        email: '',
        password: '',
        department: '',
        phone_number: ''
      });
      loadMembers();
    } catch (submitError) {
      console.error('Error submitting member:', submitError);
      setError(submitError.toString());
    }
  };

  const handleDeleteMember = async (id) => {
    setError(null);
    setSuccess(null);

    try {
      await axios.delete(`http://localhost:8080/api/members/${id}`);
      alert('Deleted successfully');
      loadMembers();

    } catch (error) {
      console.error('Error deleting member:',error);
      alert("Deleted Failed");
    }
  };

  if (loading) {
    return <div>Loading members...</div>;
  }

  return (
    <div className="members-page">
      <div className="page-header">
        <div>
          <p className="page-subtitle">Manage registered library members</p>
          <h1>Members Management</h1>
        </div>
      </div>

      {error && <div className="message error">{error}</div>}
      {success && <div className="message success">{success}</div>}

      <form onSubmit={handleSubmit} className="members-form">
        <div className="form-field">
          <label htmlFor="userName">Name</label>
          <input
            id="userName"
            className="form-input"
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="form-input"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="form-input"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            className="form-input"
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor="phone_number">Phone Number</label>
          <input
            id="phone_number"
            className="form-input"
            type="text"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
          />
        </div>
        <div className="form-field form-actions">
          <button type="submit" className="primary-btn">Add Member</button>
        </div>
      </form>

      {members.length === 0 ? (
        <p>No members found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="members-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.userId || member.id}>
                  <td>{member.userId || member.id}</td>
                  <td>{member.userName || member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.department || ''}</td>
                  <td>{member.phone_number || member.phone || ''}</td>
                  <td>
                    <button type="button" className="danger-btn" onClick={() => handleDeleteMember
                      (member.userId || member.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MembersPage;






