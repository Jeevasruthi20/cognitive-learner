import React, { useState } from 'react';
import axios from 'axios';
import './auth.css';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    parentEmail: '',
    parentPhone: '',
    password: '',
    confirmPassword: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/signup', form);

      // ✅ Store token and userId (if returned)
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.userId);
      // Reset session start on signup
      localStorage.setItem('sessionStartMs', String(Date.now()));
      if (res.data.user) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
      }

      alert('Signup successful!');
      navigate('/'); // ✅ Go to homepage after signup
    } catch (err) {
      alert(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="form-container">
      <h2>Child Signup</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Child's Name" onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" onChange={handleChange} required />
        <input name="gender" placeholder="Gender" onChange={handleChange} required />
        <input name="parentEmail" type="email" placeholder="Parent's Email" onChange={handleChange} required />
        <input name="parentPhone" placeholder="Parent's Phone" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} required />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
