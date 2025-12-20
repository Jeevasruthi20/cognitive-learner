(function () {
  if (window.__SESSION_TIMER_ACTIVE__) {
    return;
  }
  window.__SESSION_TIMER_ACTIVE__ = true;

  var ONE_HOUR_MS = 60 * 60 * 1000;
  var START_KEY = 'sessionStartMs';
  var EXPIRED_KEY = 'sessionExpiredAt';
  var ALERT_SHOWN_FLAG = '__SESSION_ALERT_SHOWN__';

  function nowMs() {
    return Date.now();
  }

  function getStartMs() {
    var raw = localStorage.getItem(START_KEY);
    var parsed = raw ? parseInt(raw, 10) : NaN;
    if (!isFinite(parsed)) return null;
    return parsed;
  }

  function setStartMs(ms) {
    try {
      localStorage.setItem(START_KEY, String(ms));
    } catch (e) {}
  }

  function clearAuth() {
    // No-op: we no longer auto-logout on timeout, only notify the user
  }

  function handleExpiry() {
    if (window[ALERT_SHOWN_FLAG]) return;
    window[ALERT_SHOWN_FLAG] = true;
    try {
      localStorage.setItem(EXPIRED_KEY, String(nowMs()));
    } catch (e) {}
    showSoftNotification('Time limit reached: 1 hour on the site. You can continue playing, but please take a short break.');
  }

  function showSoftNotification(message) {
    try {
      var id = '__SESSION_TIMER_NOTICE__';
      if (document.getElementById(id)) return;
      var note = document.createElement('div');
      note.id = id;
      note.textContent = message;
      note.style.position = 'fixed';
      note.style.bottom = '20px';
      note.style.left = '50%';
      note.style.transform = 'translateX(-50%)';
      note.style.zIndex = '99999';
      note.style.background = 'rgba(0,0,0,0.85)';
      note.style.color = '#fff';
      note.style.padding = '12px 16px';
      note.style.borderRadius = '10px';
      note.style.boxShadow = '0 6px 16px rgba(0,0,0,0.3)';
      note.style.fontFamily = 'system-ui, -apple-system, Segoe UI, Roboto, Arial';
      note.style.fontSize = '14px';
      document.body.appendChild(note);
      setTimeout(function(){
        if (note && note.parentNode) note.parentNode.removeChild(note);
      }, 6000);
    } catch (e) {
      try { alert(message); } catch (_) {}
    }
  }

  function ensureStart() {
    var start = getStartMs();
    if (start == null) {
      setStartMs(nowMs());
    }
  }

  function check() {
    var start = getStartMs();
    if (start == null) return;
    var elapsed = nowMs() - start;
    if (elapsed >= ONE_HOUR_MS) {
      handleExpiry();
    }
  }

  ensureStart();
  var intervalId = setInterval(check, 1000);

  window.addEventListener('storage', function (event) {
    if (!event) return;
    if (event.key === EXPIRED_KEY && event.newValue) {
      handleExpiry();
    }
  });

  window.addEventListener('beforeunload', function () {
    if (intervalId) clearInterval(intervalId);
  });
})();


