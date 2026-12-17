import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api.js';
import useFetch from '../hooks/useFetch.js';
import { Loader, ErrorMessage, EmptyState } from '../components/States.jsx';
import { Modal, ConfirmModal } from '../components/Modal.jsx';
import CourseForm from '../components/CourseForm.jsx';

export default function Courses() {
  const { data, loading, error, refetch } = useFetch('/courses');
  const [editing, setEditing] = useState(null); // null = closed, {} = new, course = edit
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function save(values) {
    if (editing.id) await api.put(`/courses/${editing.id}`, { ...editing, ...values });
    else await api.post('/courses', values);
    setEditing(null);
    refetch();
  }

  async function remove() {
    setDeleting(true);
    try {
      await api.delete(`/courses/${toDelete.id}?_dependent=tasks`); // also removes the course's tasks
      setToDelete(null);
      setDeleteError('');
      refetch();
    } catch {
      setDeleteError('Delete failed. Please try again.');
    }
    setDeleting(false);
  }

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <>
      <div className="row between">
        <h2>Courses</h2>
        <button className="primary" onClick={() => setEditing({})}>+ Add course</button>
      </div>
      {deleteError && <p className="error-text">{deleteError}</p>}

      {data.length === 0 ? <EmptyState text="No courses yet. Add your first one." /> : (
        <div className="grid">
          {data.map((c) => (
            <div className="card" key={c.id}>
              <h3><Link to={`/courses/${c.id}`}>{c.name}</Link></h3>
              <p className="muted">{c.code} · {c.instructor}</p>
              <div className="row">
                <button onClick={() => setEditing(c)}>Edit</button>
                <button className="danger" onClick={() => setToDelete(c)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <Modal title={editing.id ? 'Edit course' : 'Add course'} onClose={() => setEditing(null)}>
          <CourseForm initial={editing} onSubmit={save} onCancel={() => setEditing(null)} />
        </Modal>
      )}
      {toDelete && (
        <ConfirmModal
          message={`Delete "${toDelete.name}" and all of its tasks?`}
          busy={deleting}
          onConfirm={remove}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}
