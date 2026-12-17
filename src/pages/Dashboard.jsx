import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { Loader, ErrorMessage } from '../components/States.jsx';
import { STATUSES } from '../constants.js';

export default function Dashboard() {
  const courses = useFetch('/courses');
  const tasks = useFetch('/tasks');

  if (courses.loading || tasks.loading) return <Loader />;
  if (courses.error || tasks.error)
    return <ErrorMessage message={courses.error || tasks.error} onRetry={() => { courses.refetch(); tasks.refetch(); }} />;

  const upcoming = tasks.data
    .filter((t) => t.status !== 'Completed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);
  const recent = [...tasks.data].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <>
      <h2>Dashboard</h2>
      <div className="grid">
        <div className="card stat"><strong>{courses.data.length}</strong><span>Courses</span></div>
        <div className="card stat"><strong>{tasks.data.length}</strong><span>Tasks</span></div>
        {STATUSES.map((s) => (
          <div className="card stat" key={s}>
            <strong>{tasks.data.filter((t) => t.status === s).length}</strong>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <div className="two-col">
        <section className="card">
          <h3>Upcoming deadlines</h3>
          {upcoming.length === 0 ? <p className="muted">Nothing due 🎉</p> : (
            <ul>{upcoming.map((t) => <li key={t.id}><Link to={`/tasks/${t.id}`}>{t.title}</Link> <span className="muted">— {t.dueDate}</span></li>)}</ul>
          )}
        </section>
        <section className="card">
          <h3>Recently updated</h3>
          {recent.length === 0 ? <p className="muted">No tasks yet.</p> : (
            <ul>{recent.map((t) => <li key={t.id}><Link to={`/tasks/${t.id}`}>{t.title}</Link> <span className="muted">— {t.status}</span></li>)}</ul>
          )}
        </section>
      </div>

      <div className="row">
        <Link className="btn" to="/courses">Go to Courses</Link>
        <Link className="btn" to="/tasks">Go to Tasks</Link>
        <Link className="btn" to="/profile">Go to Profile</Link>
      </div>
    </>
  );
}
