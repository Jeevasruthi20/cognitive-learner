(function(){
	// Ensure user is logged in before playing
	function guardLogin() {
		try {
			var token = localStorage.getItem('token');
			var userId = localStorage.getItem('userId');
			if (!token || !userId) {
				alert('Please log in to play the games.');
				window.location.href = '/login';
			}
		} catch (e) {}
	}

	// Small helper to record a game
	window.addGameToUser = function(gameName, extra){
		try {
			var userId = localStorage.getItem('userId');
			var token = localStorage.getItem('token');
			if (!userId || !token) return;
			var payload = Object.assign({ gameName: gameName }, extra || {});
			fetch('http://localhost:5000/api/auth/user/' + userId + '/game', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': 'Bearer ' + token
				},
				body: JSON.stringify(payload)
			}).then(function(r){ return r.json(); })
			.then(function(d){ console.log('Game added:', d); })
			.catch(function(err){ console.error('Error saving game:', err); });
		} catch (e) {}
	};

	// Run guards on load
	guardLogin();
})();


