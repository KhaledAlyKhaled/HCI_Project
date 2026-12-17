import { useState, useMemo } from 'react';

const RANK = { Low: 1, Medium: 2, High: 3 };
const INITIAL = { search: '', status: '', priority: '', courseId: '', sortBy: 'dueDate' };

// All filters are applied together (AND), then the result is sorted.
export default function useTaskFilters(tasks) {
  const [filters, setFilters] = useState(INITIAL);

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return tasks
      .filter((t) => t.title.toLowerCase().includes(q))
      .filter((t) => !filters.status || t.status === filters.status)
      .filter((t) => !filters.priority || t.priority === filters.priority)
      .filter((t) => !filters.courseId || t.courseId === Number(filters.courseId))
      .sort((a, b) =>
        filters.sortBy === 'priority' ? RANK[b.priority] - RANK[a.priority] : a.dueDate.localeCompare(b.dueDate)
      );
  }, [tasks, filters]);

  const isFiltered = JSON.stringify(filters) !== JSON.stringify(INITIAL);
  const reset = () => setFilters(INITIAL);

  return { filters, setFilters, filtered, isFiltered, reset };
}
