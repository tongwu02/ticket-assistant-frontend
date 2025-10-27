import { useEffect, useState } from "react";
import { listTickets, Ticket } from "../api";
import TicketCard from "../components/TicketCard";
import { Link } from "react-router-dom";

export default function List() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Ticket[]>([]);
  const [next, setNext] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(reset=false) {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const offset = reset ? 0 : (next ?? 0);
      const data = await listTickets(q, offset, 5);
      setItems(reset ? data.items : [...items, ...data.items]);
      setNext(data.next_offset >= 0 ? data.next_offset : null);
    } catch (err: any) {
      console.error("Failed to load tickets:", err);
      setError(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(true); }, []);

  return (
    <div>
      <div style={{ marginBottom: 12, display: "flex", gap: 8 }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search title or description" style={{ width: 520 }} />
        <button onClick={() => load(true)}>Search</button>
        <Link to="/tickets/new"><button>New Ticket</button></Link>
      </div>

      {loading && items.length === 0 ? (
        <div style={{ color: "#6b7280" }}>Loading...</div>
      ) : error ? (
        <div style={{ color: "#ff4d4f" }}>Error: {error}</div>
      ) : items.length === 0 ? (
        <div style={{ padding: 24, border: "1px dashed #e6e9ef", borderRadius: 8, background: "#fff" }}>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No tickets yet</div>
          <div style={{ color: "#6b7280", marginBottom: 12 }}>There are currently no tickets. Create the first ticket to get started.</div>
          <Link to="/tickets/new"><button>Create your first ticket</button></Link>
        </div>
      ) : (
        <>
          {items.map(t => (
            <div key={t.id}>
              <Link to={`/tickets/${t.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <TicketCard t={t} />
              </Link>
            </div>
          ))}

          <div style={{ marginTop: 8 }}>
            <button disabled={loading || next===null} onClick={() => load(false)}>
              {next===null ? "No more" : (loading ? "Loading..." : "Load more")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
