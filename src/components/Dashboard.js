import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchUserData = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      setError('');

      const userId = localStorage.getItem('userId');
      const token = localStorage.getItem('token');

      if (!userId || !token) {
        setError('Missing login details. Redirecting to login...');
        setTimeout(() => {
          window.location.href = '/login';
        }, 1500);
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/auth/user/${userId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.data || typeof response.data !== 'object') {
        throw new Error('Invalid response from server.');
      }

      setUser(response.data);
      setLastUpdated(new Date().toLocaleTimeString());
      console.log('Dashboard updated:', response.data.gamesPlayed);
    } catch (err) {
      console.error('Error fetching user data:', err.message || err);
      setError('Failed to load dashboard. Please try again later.');
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUserData();

    // Set up automatic refresh every 3 seconds (reduced from 5)
    const interval = setInterval(() => fetchUserData(false), 3000);

    // Refresh on window focus
    const handleFocus = () => fetchUserData(false);
    window.addEventListener('focus', handleFocus);

    // Listen for custom game completion events
    const handleGameCompleted = (event) => {
      console.log('Game completed event received:', event.detail);
      // Immediate refresh when a game is completed
      setTimeout(() => fetchUserData(false), 500);
    };
    window.addEventListener('gameCompleted', handleGameCompleted);

    // Listen for localStorage changes (for cross-tab updates)
    const handleStorageChange = (event) => {
      if (event.key === 'gameCompleted') {
        console.log('Storage change detected for game completion');
        setTimeout(() => fetchUserData(false), 500);
        // Clear the flag
        localStorage.removeItem('gameCompleted');
      }
    };
    window.addEventListener('storage', handleStorageChange);

    // Listen for visibility change (when user switches tabs and comes back)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchUserData(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('gameCompleted', handleGameCompleted);
      window.removeEventListener('storage', handleStorageChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fetchUserData]);

  if (loading && !user) return <div>Loading...</div>;
  if (error && !user) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h2 className="dashboard-title">Welcome, {user?.name || 'User'}!</h2>
          <div className="dashboard-actions">
            <button className="refresh-button" onClick={() => fetchUserData(true)} disabled={loading}>
              {loading ? 'Refreshing…' : '🔄 Refresh'}
            </button>
            <button className="logout-button" onClick={() => {
              localStorage.removeItem('userId');
              localStorage.removeItem('token');
              window.location.href = '/login';
            }}>
              🚪 Logout
            </button>
          </div>
        </div>
        <p className="user-meta">Age: {user?.age ?? 'N/A'} | Gender: {user?.gender ?? 'N/A'}{lastUpdated ? ` | Last updated: ${lastUpdated}` : ''}</p>

        {Array.isArray(user?.gameProgress) && user.gameProgress.length > 0 && (
          <div style={{ marginTop: 8, padding: '12px 0', borderTop: '1px solid #eee', textAlign: 'center' }}>
            {(() => {
              const totalStars = user.gameProgress.reduce((sum, p) => sum + (p.stars || 0), 0);
              const maxPossibleStars = user.gameProgress.length * 5;
              const percentage = Math.round((totalStars / maxPossibleStars) * 100);
              
              return (
                <div>
                  <p style={{ margin: '0 0 8px 0', fontWeight: 600, fontSize: '18px', color: '#333' }}>
                    🏆 Achievement Summary
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffd700' }}>{totalStars}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Total Stars</div>
                    </div>
                    <div style={{ fontSize: '20px', color: '#ccc' }}>/</div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>{maxPossibleStars}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Possible</div>
                    </div>
                    <div style={{ textAlign: 'center', marginLeft: '16px' }}>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: percentage >= 80 ? '#4caf50' : percentage >= 60 ? '#ff9800' : '#f44336' }}>
                        {percentage}%
                      </div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Completion</div>
                    </div>
                  </div>
                  <div style={{ marginTop: '8px', height: '8px', background: '#f0f0f0', borderRadius: '4px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        background: percentage >= 80 ? 'linear-gradient(90deg, #4caf50, #8bc34a)' : 
                                   percentage >= 60 ? 'linear-gradient(90deg, #ff9800, #ffc107)' : 
                                   'linear-gradient(90deg, #f44336, #ff5722)',
                        width: `${percentage}%`,
                        transition: 'width 0.5s ease'
                      }}
                    />
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {!Array.isArray(user?.gamesPlayed) || user.gamesPlayed.length === 0 ? (
          <div className="empty-state">
            <p style={{ fontSize: '18px', color: '#374151', margin: 0 }}>🎮 No games played yet!</p>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: '6px 0 0 0' }}>
              Start playing games and they will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="games-list">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {user.gamesPlayed.map((game, idx) => (
                <li key={idx} className="game-item">
                  <span className="label">🎮</span>
                  <span>{game}</span>
                  {idx === 0 && <span className="latest-badge">Latest</span>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {Array.isArray(user?.gameProgress) && user.gameProgress.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <h3 style={{ margin: '10px 0' }}>Level Progress</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {user.gameProgress
                .slice()
                .sort((a,b) => new Date(b.lastPlayedAt) - new Date(a.lastPlayedAt))
                .map((p, i) => (
                <li key={i} className="game-item">
                  <span className="label">⭐</span>
                  <span>{p.gameName} — Level {p.level}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <span style={{ fontSize: '14px', color: '#666' }}>Stars:</span>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[...Array(5)].map((_, starIndex) => (
                        <span 
                          key={starIndex} 
                          style={{ 
                            fontSize: '16px',
                            color: starIndex < p.stars ? '#ffd700' : '#ddd',
                            filter: starIndex < p.stars ? 'drop-shadow(0 0 2px rgba(255, 215, 0, 0.5))' : 'none'
                          }}
                        >
                          {starIndex < p.stars ? '⭐' : '☆'}
                        </span>
                      ))}
                    </div>
                    <span style={{ fontSize: '12px', color: '#999' }}>({p.stars}/5)</span>
                    {typeof p.bestTimeSec === 'number' && (
                      <span style={{ fontSize: '12px', color: '#666', marginLeft: '8px' }}>
                        Best: {Math.floor(p.bestTimeSec/60)}:{String(p.bestTimeSec%60).padStart(2,'0')}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {Array.isArray(user?.gameProgress) && user.gameProgress.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <h3 style={{ margin: '10px 0' }}>🏆 Best Performances</h3>
            {(() => {
              // Group by game and find best performance for each
              const gameStats = {};
              user.gameProgress.forEach(progress => {
                if (!gameStats[progress.gameName]) {
                  gameStats[progress.gameName] = {
                    totalStars: 0,
                    levelsCompleted: 0,
                    bestTime: null,
                    averageStars: 0
                  };
                }
                gameStats[progress.gameName].totalStars += progress.stars || 0;
                gameStats[progress.gameName].levelsCompleted += 1;
                if (progress.bestTimeSec && (!gameStats[progress.gameName].bestTime || progress.bestTimeSec < gameStats[progress.gameName].bestTime)) {
                  gameStats[progress.gameName].bestTime = progress.bestTimeSec;
                }
              });

              // Calculate averages
              Object.keys(gameStats).forEach(gameName => {
                gameStats[gameName].averageStars = Math.round(gameStats[gameName].totalStars / gameStats[gameName].levelsCompleted);
              });

              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {Object.entries(gameStats).map(([gameName, stats]) => (
                    <div key={gameName} style={{ 
                      background: '#f8f9fa', 
                      padding: '12px', 
                      borderRadius: '8px', 
                      border: '1px solid #e9ecef' 
                    }}>
                      <h4 style={{ margin: '0 0 8px 0', color: '#333', fontSize: '16px' }}>{gameName}</h4>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#ffd700' }}>{stats.totalStars}</div>
                          <div style={{ fontSize: '11px', color: '#666' }}>Total Stars</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#4ecdc4' }}>{stats.averageStars}</div>
                          <div style={{ fontSize: '11px', color: '#666' }}>Avg Stars</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#ff6b6b' }}>{stats.levelsCompleted}</div>
                          <div style={{ fontSize: '11px', color: '#666' }}>Levels</div>
                        </div>
                        {stats.bestTime && (
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#45b7d1' }}>
                              {Math.floor(stats.bestTime/60)}:{String(stats.bestTime%60).padStart(2,'0')}
                            </div>
                            <div style={{ fontSize: '11px', color: '#666' }}>Best Time</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}

        <div className="hints">
          <p style={{ margin: '0 0 5px 0' }}>✅ Dashboard auto-refreshes every 3 seconds</p>
          <p style={{ margin: '0 0 5px 0' }}>✅ Updates immediately when games are completed</p>
          <p style={{ margin: 0 }}>✅ Syncs across browser tabs automatically</p>
        </div>

        {error && (
          <div className="error-box">⚠️ {error}</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
