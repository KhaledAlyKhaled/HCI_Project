import { NavLink, Outlet } from 'react-router-dom';

const LINKS = [
  ['/', 'Dashboard'],
  ['/courses', 'Courses'],
  ['/tasks', 'Tasks'],
  ['/profile', 'Profile'],
];

export default function Layout() {
  return (
    <>
      <div className="nav">
        <h1>Campus Flow</h1>
        <nav>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
