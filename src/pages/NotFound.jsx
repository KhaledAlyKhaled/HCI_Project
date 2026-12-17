import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="state">
      <h2>404 – Page not found</h2>
      <Link to="/">Back to the dashboard</Link>
    </div>
  );
}
