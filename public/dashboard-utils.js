// Dashboard Update Utilities
// This file provides functions to trigger immediate dashboard updates when games are completed

/**
 * Triggers an immediate dashboard update when a game is completed
 * @param {string} gameName - Name of the completed game
 * @param {Object} gameData - Additional game data (optional)
 */
function triggerDashboardUpdate(gameName, gameData = {}) {
  console.log('Triggering dashboard update for:', gameName);
  
  // Method 1: Custom event for same-tab updates
  const event = new CustomEvent('gameCompleted', {
    detail: {
      gameName,
      timestamp: new Date().toISOString(),
      ...gameData
    }
  });
  window.dispatchEvent(event);
  
  // Method 2: localStorage flag for cross-tab updates
  localStorage.setItem('gameCompleted', JSON.stringify({
    gameName,
    timestamp: new Date().toISOString(),
    ...gameData
  }));
  
  // Method 3: Force a storage event for immediate cross-tab sync
  setTimeout(() => {
    localStorage.removeItem('gameCompleted');
  }, 100);
}

/**
 * Enhanced game save function that includes dashboard update trigger
 * @param {string} gameName - Name of the game
 * @param {Object} additionalData - Additional game data (level, stars, etc.)
 */
async function saveGameAndUpdateDashboard(gameName, additionalData = {}) {
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");
  
  if (!userId) {
    console.warn('No user ID found, skipping game save');
    // Still notify dashboard listeners so UI can reflect state if needed
    triggerDashboardUpdate(gameName, { ...additionalData, saveSkipped: true });
    return;
  }

  try {
    // Save game to backend
    const headers = {
      "Content-Type": "application/json"
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`http://localhost:5000/api/auth/user/${userId}/game`, {
      method: "POST",
      headers,
      body: JSON.stringify({ gameName, ...additionalData })
    });

    if (response.ok) {
      const data = await response.json();
      console.log("Game saved successfully:", data);
      
      // Trigger immediate dashboard update
      triggerDashboardUpdate(gameName, additionalData);
      
      return data;
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  } catch (error) {
    console.error("Error saving game:", error);
    
    // Still trigger dashboard update even if save failed
    // (dashboard will refresh and show current state)
    triggerDashboardUpdate(gameName, { ...additionalData, saveError: true });
    
    throw error;
  }
}

/**
 * Simple notification system for user feedback
 * @param {string} message - Message to show
 * @param {string} type - Type of notification (success, error, info)
 */
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 6px;
    color: white;
    font-family: Arial, sans-serif;
    font-size: 14px;
    z-index: 10000;
    max-width: 300px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    transition: all 0.3s ease;
  `;
  
  // Set colors based on type
  switch (type) {
    case 'success':
      notification.style.backgroundColor = '#4CAF50';
      break;
    case 'error':
      notification.style.backgroundColor = '#f44336';
      break;
    case 'warning':
      notification.style.backgroundColor = '#ff9800';
      break;
    default:
      notification.style.backgroundColor = '#2196F3';
  }
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Make functions globally available
window.triggerDashboardUpdate = triggerDashboardUpdate;
window.saveGameAndUpdateDashboard = saveGameAndUpdateDashboard;
window.showNotification = showNotification;

// Backwards compatible shim so pages or GameCore can call addGameToUser
// Supports signatures:
//  - addGameToUser(gameName, { level, stars, bestTimeSec, ... })
//  - addGameToUser(gameName, levelNumber, starsNumber)
window.addGameToUser = function addGameToUser(gameName, arg2, arg3) {
  try {
    var payload = {};
    if (typeof arg2 === 'object' && arg2 != null) {
      payload = arg2;
    } else if (typeof arg2 === 'number') {
      payload = { level: arg2 };
      if (typeof arg3 === 'number') payload.stars = arg3;
    }
    return saveGameAndUpdateDashboard(gameName, payload);
  } catch (e) {
    // no-op
  }
};
