import { useState, useRef, useEffect } from 'react';

export default function CourseForm({ initial = {}, onSubmit, onCancel }) {
  const [v, setV] = useState({ name: '', code: '', instructor: '', description: '', ...initial });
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
      await onSubmit(v);
    } catch {
      setError('Could not save the course. Please try again.');
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Name<input ref={firstRef} name="name" value={v.name} onChange={change} required /></label>
      <label>Code<input name="code" value={v.code} onChange={change} required /></label>
      <label>Instructor<input name="instructor" value={v.instructor} onChange={change} required /></label>
      <label>Description<textarea name="description" value={v.description} onChange={change} rows="3" /></label>
      {error && <p className="error-text">{error}</p>}
      <div className="row end">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  );
}
