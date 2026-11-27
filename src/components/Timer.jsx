import { useDispatch, useSelector } from 'react-redux';
import { pause, reset, start } from '../features/timerSlice';
import { getPreset } from '../data/presets';
import { formatClock, formatDuration } from '../utils/format';
import { unlockAudio } from '../utils/sound';
import Icon from './Icon';

const RADIUS = 108;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const labels = { idle: 'Ready to brew', running: 'Brewing', paused: 'Paused', done: 'Complete' };

export default function Timer() {
  const dispatch = useDispatch();
  const { methodId, status, durationMs, remainingMs, endsAt } = useSelector((s) => s.timer);
  const method = getPreset(methodId);
  // Right after a refresh, derive the time from endsAt instead of the stored value.
  const left = status === 'running' ? Math.max(0, Math.min(remainingMs, endsAt - Date.now())) : remainingMs;
  const progress = 1 - left / durationMs;

  const handleStart = () => {
    unlockAudio();
    if (window.Notification?.permission === 'default') Notification.requestPermission();
    dispatch(start(Date.now()));
  };

  return (
    <section className="card timer" aria-label="Brew timer">
      <p className="eyebrow">{labels[status]}</p>
      <h2>{method.name}</h2>

      <div className="dial">
        <svg viewBox="0 0 240 240" aria-hidden="true">
          <circle className="dial-track" cx="120" cy="120" r={RADIUS} />
          <circle className="dial-progress" cx="120" cy="120" r={RADIUS}
            strokeDasharray={CIRCUMFERENCE} strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            style={{ opacity: progress > 0 ? 1 : 0 }} />
        </svg>
        <div className="dial-center">
          <span className="time" role="timer">{formatClock(left)}</span>
          <span className="muted">of {formatDuration(method.duration)}</span>
        </div>
      </div>

      {status === 'done' && <p className="ready" role="alert">Your coffee is ready!</p>}

      <div className="controls">
        {status === 'running' ? (
          <button type="button" className="button primary" onClick={() => dispatch(pause(Date.now()))}>
            <Icon name="pause" size={18} /> Pause
          </button>
        ) : (
          <button type="button" className="button primary" onClick={handleStart}>
            <Icon name="play" size={18} />
            {status === 'paused' ? 'Resume' : status === 'done' ? 'Brew again' : 'Start'}
          </button>
        )}
        <button type="button" className="button" onClick={() => dispatch(reset())} disabled={status === 'idle'}>
          <Icon name="reset" size={18} /> Reset
        </button>
      </div>
    </section>
  );
}
