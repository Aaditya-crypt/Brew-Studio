import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { clearHistory, deleteSession } from '../features/historySlice';
import { formatDate, formatDuration } from '../utils/format';

export default function History() {
  const dispatch = useDispatch();
  const sessions = useSelector((s) => s.history);
  const { notify } = useOutletContext();
  const [confirming, setConfirming] = useState(false);

  const remove = (session) => {
    dispatch(deleteSession(session.id));
    notify('Session deleted', `${session.method} removed from history.`);
  };

  const clearAll = () => {
    dispatch(clearHistory());
    setConfirming(false);
    notify('History cleared', 'All sessions were removed.');
  };

  return (
    <>
      <PageHeader eyebrow="Your journal" title="Brew history"
        action={sessions.length > 0 && (confirming ? (
          <div className="confirm">
            <span>Delete all sessions?</span>
            <button type="button" className="button danger" onClick={clearAll}>Yes, clear</button>
            <button type="button" className="button" onClick={() => setConfirming(false)}>Cancel</button>
          </div>
        ) : (
          <button type="button" className="button" onClick={() => setConfirming(true)}>
            <Icon name="trash" size={18} /> Clear all
          </button>
        ))}>
        Every completed brew, saved on this device.
      </PageHeader>

      <div className="card total">
        <span className="muted">Total completed brews</span>
        <strong>{sessions.length}</strong>
      </div>

      {sessions.length === 0 ? (
        <EmptyState title="No brews yet" message="Finish a timer and your first cup will appear here.">
          <Link to="/dashboard" className="button primary">Start brewing</Link>
        </EmptyState>
      ) : (
        <ul className="history">
          {sessions.map((session) => (
            <li key={session.id} className="card session">
              <span className="session-icon"><Icon name="cup" /></span>
              <div className="session-info">
                <strong>{session.method}</strong>
                <time className="muted" dateTime={new Date(session.completedAt).toISOString()}>
                  {formatDate(session.completedAt)}
                </time>
              </div>
              <span className="chip">{formatDuration(session.duration)}</span>
              <button type="button" className="icon-button" onClick={() => remove(session)}
                aria-label={`Delete ${session.method} session from ${formatDate(session.completedAt)}`}>
                <Icon name="trash" size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
