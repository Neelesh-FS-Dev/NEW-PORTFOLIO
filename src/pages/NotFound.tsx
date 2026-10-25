import { Link } from 'react-router';
export function NotFound() {
  return (
    <main className="page-wrapper" style={{ padding: '160px 16px', textAlign: 'center' }}>
      <h1>Page not found</h1>
      <p>
        <Link to="/">Back to home</Link>
      </p>
    </main>
  );
}
