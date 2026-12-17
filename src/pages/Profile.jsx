import { useState, useRef, useEffect } from 'react';
import api from '../api.js';
import useFetch from '../hooks/useFetch.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { Loader, ErrorMessage } from '../components/States.jsx';

function ProfileForm({ initial, onSaved }) {
  const [v, setV] = useState(initial);
  const [status, setStatus] = useState(''); // '', 'saving', 'saved', 'error'
  const firstRef = useRef(null);

  useEffect(() => firstRef.current.focus(), []);

  async function submit(e) {
    e.preventDefault();
    setStatus('saving');
    try {
      await api.patch('/profile', v);
      setStatus('saved');
      onSaved();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Name<input ref={firstRef} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} required /></label>
      <label>Email<input type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} required /></label>
      <label>University<input value={v.university} onChange={(e) => setV({ ...v, university: e.target.value })} /></label>
      <button className="primary" disabled={status === 'saving'}>{status === 'saving' ? 'Saving…' : 'Save profile'}</button>
      {status === 'saved' && <span className="ok-text"> Saved ✓</span>}
      {status === 'error' && <span className="error-text"> Could not save.</span>}
    </form>
  );
}

export default function Profile() {
  const { data, loading, error, refetch } = useFetch('/profile');
  const { theme, setTheme } = useTheme();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <>
      <h2>Profile & Settings</h2>
      <div className="card">
        <ProfileForm initial={data} onSaved={refetch} />
      </div>
      <div className="card">
        <h3>Preferences</h3>
        <label>Theme
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>
    </>
  );
}
