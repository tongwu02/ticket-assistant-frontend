import { Link, Outlet, useLocation } from "react-router-dom";

export default function App() {
  const loc = useLocation();
  const active = (path: string) => loc.pathname.startsWith(path) ? "active" : "";
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>AI Ticket Assistant</h1>
        <nav className="app-nav">
          <Link to="/tickets" className={active("/tickets")}>Tickets</Link>
          <Link to="/tickets/new" className={active("/tickets/new")}>New</Link>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
