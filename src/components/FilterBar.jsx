import { STATUSES, PRIORITIES } from '../constants.js';

export default function FilterBar({ filters, setFilters, courses, onReset }) {
  const set = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="filters">
      <input name="search" placeholder="Search by title…" value={filters.search} onChange={set} />
      <select name="status" value={filters.status} onChange={set}>
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select name="priority" value={filters.priority} onChange={set}>
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
      </select>
      <select name="courseId" value={filters.courseId} onChange={set}>
        <option value="">All courses</option>
        {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <select name="sortBy" value={filters.sortBy} onChange={set}>
        <option value="dueDate">Sort: due date</option>
        <option value="priority">Sort: priority</option>
      </select>
      <button onClick={onReset}>Clear</button>
    </div>
  );
}
