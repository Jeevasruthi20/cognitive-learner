(function(){
	if (window.GameCore) return;

	function computeStars(elapsedSec, limitSec) {
		if (!limitSec || limitSec <= 0) return 0;
		var ratio = elapsedSec / limitSec;
		if (ratio <= 0.5) return 3;
		if (ratio <= 0.75) return 2;
		return 1;
	}

	var GameCore = {
		_config: null,
		_currentIndex: 0,
		_levelStartMs: 0,
		_timerId: null,
		_wrongAttempts: 0,

		init: function(config) {
			this._config = config || {};
			this._currentIndex = 0;
			this._wrongAttempts = 0;
			this._startLevel();
		},

		_startLevel: function() {
			var self = this;
			var handlers = (this._config && this._config.handlers) || {};
			this._levelStartMs = Date.now();
			this._wrongAttempts = 0;
			if (handlers.onStartLevel) {
				var levelDef = (this._config.levels || [])[this._currentIndex];
				handlers.onStartLevel(this._currentIndex, levelDef);
			}
			// Setup failure timer if limit provided
			var level = (this._config.levels || [])[this._currentIndex];
			var limit = level && level.timeLimit ? level.timeLimit : null;
			if (this._timerId) clearTimeout(this._timerId);
			if (limit) {
				this._timerId = setTimeout(function(){
					self._timerId = null;
					if (handlers.onFailLevel) handlers.onFailLevel();
				}, limit * 1000);
			}
		},

		// Public helpers expected by some games
		getCurrentLevelIndex: function() {
			return this._currentIndex;
		},

		startLevel: function(index) {
			if (typeof index === 'number' && index >= 0 && Array.isArray(this._config && this._config.levels)) {
				this._currentIndex = Math.max(0, Math.min(index, this._config.levels.length - 1));
			}
			this._startLevel();
		},

		recordWrongAttempt: function() {
			this._wrongAttempts += 1;
		},

		nextLevel: function() {
			if (this._timerId) { clearTimeout(this._timerId); this._timerId = null; }
			if (!this._config || !Array.isArray(this._config.levels)) return;
			if (this._currentIndex < this._config.levels.length - 1) {
				this._currentIndex += 1;
				this._startLevel();
			} else {
				alert('🎉 All levels complete!');
			}
		},

		completeLevel: function(extraStats) {
			var handlers = (this._config && this._config.handlers) || {};
			if (this._timerId) { clearTimeout(this._timerId); this._timerId = null; }
			var elapsedSec = Math.floor((Date.now() - this._levelStartMs) / 1000);
			var level = (this._config.levels || [])[this._currentIndex] || {};
			var stars = computeStars(elapsedSec, level.timeLimit || 0);
			// Allow games to override stars computation (e.g., based on score accuracy)
			if (extraStats && typeof extraStats.starsOverride === 'number' && isFinite(extraStats.starsOverride)) {
				var override = Math.floor(extraStats.starsOverride);
				if (override < 0) override = 0;
				if (override > 3) override = 3;
				stars = override;
			}

			try {
				if (window.addGameToUser && this._config.gameName) {
					var payload = {
						level: level.level || (this._currentIndex + 1),
						stars: stars,
						bestTimeSec: elapsedSec,
						wrongAttempts: this._wrongAttempts
					};
					if (extraStats && typeof extraStats === 'object') {
						for (var k in extraStats) {
							if (Object.prototype.hasOwnProperty.call(extraStats, k)) {
								payload[k] = extraStats[k];
							}
						}
					}
					window.addGameToUser(this._config.gameName, payload);
				}
			} catch (e) {}

			if (handlers.onNextLevel) handlers.onNextLevel(stars, level.level || (this._currentIndex + 1), extraStats || {});
		}
	};

	window.GameCore = GameCore;
})();


