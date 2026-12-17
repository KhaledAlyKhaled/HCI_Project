import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api.js';
import { STATUSES, now } from '../constants.js';

export function StatusSelect({ task, onChanged }) {
  const [error, setError] = useState('');

  async function change(e) {
    try {
      await api.patch(`/tasks/${task.id}`, { status: e.target.value, updatedAt: now() });
      setError('');
      onChanged();
    } catch {
      setError('Update failed');
    }
  }

  return (
    <>
      <select value={task.status} onChange={change} aria-label="Task status">
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      {error && <span className="error-text"> {error}</span>}
    </>
  );
}

export default function TaskCard({ task, courseName, onChanged, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3><Link to={`/tasks/${task.id}`}>{task.title}</Link></h3>
      <p className="muted">{courseName} · Due {task.dueDate}</p>
      <span className={`badge ${task.priority}`}>{task.priority}</span>{' '}
      <StatusSelect task={task} onChanged={onChanged} />
      {(onEdit || onDelete) && (
        <div className="row">
          {onEdit && <button onClick={() => onEdit(task)}>Edit</button>}
          {onDelete && <button className="danger" onClick={() => onDelete(task)}>Delete</button>}
        </div>
      )}
    </div>
  );
}
