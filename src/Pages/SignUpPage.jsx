import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../Services/api';

function SignUpPage() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await authService.signUp(formData);
      if (response.status === 200 && response.data === 'Successfully signed up') {
        alert('Sign-up successful!');
        navigate('/login');
      } else {
        alert('Sign-up failed. Please try again.');
      }
    } catch (error) {
      console.log('Signup Error:', error);
      alert('Sign-up failed. Please try again.');
    }
  };

  return (
    <div className="signup-box">
      <h2>Library Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignUpPage;
























    
