import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api.js';
import useFetch from '../hooks/useFetch.js';
import { Loader, ErrorMessage } from '../components/States.jsx';
import { Modal, ConfirmModal } from '../components/Modal.jsx';
import TaskForm from '../components/TaskForm.jsx';
import { StatusSelect } from '../components/TaskCard.jsx';
import { now } from '../constants.js';

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = useFetch(`/tasks/${id}`);
  const courses = useFetch('/courses');
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function save(values) {
    await api.put(`/tasks/${id}`, { ...task.data, ...values, updatedAt: now() });
    setEditing(false);
    task.refetch();
  }

  async function remove() {
    setDeleting(true);
    try {
      await api.delete(`/tasks/${id}`);
      navigate('/tasks');
    } catch {
      setDeleteError('Delete failed. Please try again.');
      setConfirming(false);
      setDeleting(false);
    }
  }

  if (task.loading || courses.loading) return <Loader />;
  if (task.error || courses.error) return <ErrorMessage message={task.error || courses.error} onRetry={() => { task.refetch(); courses.refetch(); }} />;

  const t = task.data;
  const course = courses.data.find((c) => c.id === t.courseId);

  return (
    <>
      <Link to="/tasks">← Back to tasks</Link>
      <h2>{t.title}</h2>
      <div className="card">
        <p>{t.description || 'No description.'}</p>
        <p><strong>Course:</strong> {course ? <Link to={`/courses/${course.id}`}>{course.name}</Link> : 'Unknown'}</p>
        <p><strong>Due date:</strong> {t.dueDate}</p>
        <p><strong>Priority:</strong> <span className={`badge ${t.priority}`}>{t.priority}</span></p>
        <p><strong>Status:</strong> <StatusSelect task={t} onChanged={task.refetch} /></p>
        <p className="muted">Last updated: {new Date(t.updatedAt).toLocaleString()}</p>
        {deleteError && <p className="error-text">{deleteError}</p>}
        <div className="row">
          <button onClick={() => setEditing(true)}>Edit</button>
          <button className="danger" onClick={() => setConfirming(true)}>Delete</button>
        </div>
      </div>

      {editing && (
        <Modal title="Edit task" onClose={() => setEditing(false)}>
          <TaskForm initial={t} courses={courses.data} onSubmit={save} onCancel={() => setEditing(false)} />
        </Modal>
      )}
      {confirming && <ConfirmModal message={`Delete "${t.title}"?`} busy={deleting} onConfirm={remove} onCancel={() => setConfirming(false)} />}
    </>
  );
}
