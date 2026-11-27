import Icon from './Icon';

export default function EmptyState({ title, message, children }) {
  return (
    <div className="card empty">
      <span className="empty-icon"><Icon name="cup" size={34} /></span>
      <h2>{title}</h2>
      <p className="muted">{message}</p>
      {children}
    </div>
  );
}
