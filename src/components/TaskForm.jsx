import { useState, useRef, useEffect } from 'react';
import { STATUSES, PRIORITIES } from '../constants.js';

export default function TaskForm({ initial = {}, courses, onSubmit, onCancel }) {
  const [v, setV] = useState({
    title: '', description: '', courseId: '', dueDate: '', priority: 'Medium', status: 'To Do', ...initial,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const firstRef = useRef(null);

  useEffect(() => firstRef.current.focus(), []);

  const change = (e) => setV({ ...v, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSubmit({ ...v, courseId: Number(v.courseId) });
    } catch {
      setError('Could not save the task. Please try again.');
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Title<input ref={firstRef} name="title" value={v.title} onChange={change} required /></label>
      <label>Description<textarea name="description" value={v.description} onChange={change} rows="3" /></label>
      <label>Course
        <select name="courseId" value={v.courseId} onChange={change} required>
          <option value="">Select a course</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label>Due date<input type="date" name="dueDate" value={v.dueDate} onChange={change} required /></label>
      <label>Priority
        <select name="priority" value={v.priority} onChange={change}>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
      </label>
      <label>Status
        <select name="status" value={v.status} onChange={change}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      {error && <p className="error-text">{error}</p>}
      <div className="row end">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  );
}
