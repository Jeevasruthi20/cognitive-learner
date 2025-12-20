import React, { useEffect, useState } from 'react';
import './SessionTimer.css';

const ONE_HOUR_MS = 60 * 60 * 1000;
const SESSION_START_KEY = 'sessionStartMs';

function formatDuration(ms) {
  if (ms < 0) ms = 0;
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const hh = hours.toString().padStart(2, '0');
  const mm = minutes.toString().padStart(2, '0');
  const ss = seconds.toString().padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

const SessionTimer = () => {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const ensureStart = () => {
      const raw = localStorage.getItem(SESSION_START_KEY);
      const parsed = raw ? parseInt(raw, 10) : NaN;
      if (!isFinite(parsed)) {
        const now = Date.now();
        localStorage.setItem(SESSION_START_KEY, String(now));
        return now;
      }
      return parsed;
    };

    let startMs = ensureStart();
    const update = () => {
      const currentStart = localStorage.getItem(SESSION_START_KEY);
      const parsedStart = currentStart ? parseInt(currentStart, 10) : NaN;
      if (isFinite(parsedStart) && parsedStart !== startMs) {
        startMs = parsedStart;
      }
      setElapsedMs(Date.now() - startMs);
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const remainingMs = Math.max(0, ONE_HOUR_MS - elapsedMs);

  const percent = Math.min(100, Math.floor((elapsedMs / ONE_HOUR_MS) * 100));
  let className = 'session-timer';
  if (percent >= 92) className += ' session-timer--danger';
  else if (percent >= 66) className += ' session-timer--warning';

  return (
    <div className={className} aria-live="polite">
      <div className="session-timer__header">
        <span className="session-timer__dot" />
        <span className="session-timer__label">Time on site</span>
      </div>
      <div className="session-timer__time">{formatDuration(elapsedMs)}</div>
      <div className="session-timer__remaining">Remaining: {formatDuration(remainingMs)}</div>
      <div className="session-timer__progress">
        <div className="session-timer__progress-bar" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default SessionTimer;


