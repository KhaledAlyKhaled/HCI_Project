import { useState } from 'react';
import api from '../api.js';
import useFetch from '../hooks/useFetch.js';
import useTaskFilters from '../hooks/useTaskFilters.js';
import { Loader, ErrorMessage, EmptyState } from '../components/States.jsx';
import { Modal, ConfirmModal } from '../components/Modal.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';
import FilterBar from '../components/FilterBar.jsx';
import { now } from '../constants.js';

const NONE = [];

export default function Tasks() {
  const tasks = useFetch('/tasks');
  const courses = useFetch('/courses');
  const { filters, setFilters, filtered, isFiltered, reset } = useTaskFilters(tasks.data || NONE);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function save(values) {
    const body = { ...values, updatedAt: now() };
    if (editing.id) await api.put(`/tasks/${editing.id}`, { ...editing, ...body });
    else await api.post('/tasks', body);
    setEditing(null);
    tasks.refetch();
  }

  async function remove() {
    setDeleting(true);
    try {
      await api.delete(`/tasks/${toDelete.id}`);
      setToDelete(null);
      setDeleteError('');
      tasks.refetch();
    } catch {
      setDeleteError('Delete failed. Please try again.');
    }
    setDeleting(false);
  }

  if (tasks.loading || courses.loading) return <Loader />;
  if (tasks.error || courses.error)
    return <ErrorMessage message={tasks.error || courses.error} onRetry={() => { tasks.refetch(); courses.refetch(); }} />;

  const courseName = (id) => courses.data.find((c) => c.id === id)?.name ?? 'Unknown course';

  return (
    <>
      <div className="row between">
        <h2>Tasks</h2>
        <button className="primary" onClick={() => setEditing({})} disabled={courses.data.length === 0}>+ Add task</button>
      </div>
      {courses.data.length === 0 && <p className="muted">Create a course first, then you can add tasks.</p>}
      {deleteError && <p className="error-text">{deleteError}</p>}

      <FilterBar filters={filters} setFilters={setFilters} courses={courses.data} onReset={reset} />

      {filtered.length === 0 ? (
        <EmptyState text={isFiltered ? 'No tasks match your filters.' : 'No tasks yet. Add your first one.'} />
      ) : (
        <div className="grid">
          {filtered.map((t) => (
            <TaskCard key={t.id} task={t} courseName={courseName(t.courseId)} onChanged={tasks.refetch} onEdit={setEditing} onDelete={setToDelete} />
          ))}
        </div>
      )}

      {editing && (
        <Modal title={editing.id ? 'Edit task' : 'Add task'} onClose={() => setEditing(null)}>
          <TaskForm initial={editing} courses={courses.data} onSubmit={save} onCancel={() => setEditing(null)} />
        </Modal>
      )}
      {toDelete && (
        <ConfirmModal message={`Delete "${toDelete.title}"?`} busy={deleting} onConfirm={remove} onCancel={() => setToDelete(null)} />
      )}
    </>
  );
}
