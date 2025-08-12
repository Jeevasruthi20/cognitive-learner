import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');
    if (!userId || !token) {
      window.location.href = '/login';
      return;
    }

    axios.get(`http://localhost:5000/api/auth/user/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => setUser(res.data))
      .catch(err => {
        console.error(err);
        alert("Failed to load dashboard.");
      });
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Welcome, {user.name}!</h2>
      <p>Age: {user.age} | Gender: {user.gender}</p>
      <h3>Games Played:</h3>
      {user.gamesPlayed.length === 0 ? (
        <p>No games played yet.</p>
      ) : (
        <ul>
          {user.gamesPlayed.map((game, idx) => (
            <li key={idx}>{game}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
