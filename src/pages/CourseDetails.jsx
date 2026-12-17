import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { Loader, ErrorMessage, EmptyState } from '../components/States.jsx';
import TaskCard from '../components/TaskCard.jsx';

export default function CourseDetails() {
  const { id } = useParams();
  const course = useFetch(`/courses/${id}`);
  const tasks = useFetch(`/tasks?courseId=${id}`);

  if (course.loading || tasks.loading) return <Loader />;
  if (course.error || tasks.error) return <ErrorMessage message={course.error || tasks.error} onRetry={() => { course.refetch(); tasks.refetch(); }} />;

  const c = course.data;
  return (
    <>
      <Link to="/courses">← Back to courses</Link>
      <h2>{c.name} <small className="muted">{c.code}</small></h2>
      <p><strong>Instructor:</strong> {c.instructor}</p>
      <p>{c.description || 'No description.'}</p>

      <h3>Tasks in this course</h3>
      {tasks.data.length === 0 ? <EmptyState text="This course has no tasks yet." /> : (
        <div className="grid">
          {tasks.data.map((t) => <TaskCard key={t.id} task={t} courseName={c.name} onChanged={tasks.refetch} />)}
        </div>
      )}
    </>
  );
}
