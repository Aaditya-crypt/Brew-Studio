import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

export default function NotFound() {
  return (
    <EmptyState title="404: This cup is empty" message="The page you are looking for does not exist.">
      <Link to="/dashboard" className="button primary">Back to dashboard</Link>
    </EmptyState>
  );
}
