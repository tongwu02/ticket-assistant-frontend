import { useEffect, useState } from "react";
import { getTicket } from "../api";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

export default function Detail() {
  const { id } = useParams();
  const [data, setData] = useState<Awaited<ReturnType<typeof getTicket>> | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    if (!id) return;
    const d = await getTicket(Number(id));
    setData(d);
    setLoading(false);
  }

  useEffect(() => {
    load();
    const timer = setInterval(() => load(), 1500); // 轮询直到 AI 草稿出来
    return () => clearInterval(timer);
  }, [id]);

  if (loading) return <div>Loading…</div>;
  if (!data) return <div>No data</div>;

  const t = data.ticket;
  return (
    <div>
      <div style={{ marginBottom: 8 }}>
        <Link to="/tickets">← Back to list</Link>
      </div>

      <div className="ticket-card" style={{ marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <strong>#{t.id}</strong>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="ticket-title-text">{t.title}</span>
              {t.category ? <span className="pill category"><span className="cat-emoji">{t.category ? (function(){
                const m: Record<string,string> = { Network: '🌐', Hardware: '🖥️', Software: '💾', Billing: '💳', Security: '🔒', Other: '📌' };
                return m[t.category] ?? '📁';
              })() : ''}</span> {t.category}</span> : null}
              {t.priority ? <span className={`pill priority-${t.priority.toLowerCase()}`}>{t.priority}</span> : null}
            </div>
            <div className="ticket-meta">{new Date(t.created_at).toLocaleString()}</div>
          </div>
        </div>
        <div className="ticket-desc" style={{ marginTop: 8 }}>{t.description}</div>
      </div>

      <div className="ticket-card" style={{ marginBottom: 12 }}>
        <h3>AI Draft</h3>
        <div className="ticket-desc">
          {data.ai?.draft_reply
            ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>
                {data.ai.draft_reply}
              </ReactMarkdown>
            )
            : <div style={{ color: "#6b7280" }}>(AI processing...)</div>
          }
        </div>
      </div>

      <div style={{ border: "1px solid #e5e7eb", borderRadius: 10, padding: 12 }}>
        <h3>Similar Tickets</h3>
        <ul>
          {data.similar && data.similar.length > 0
            ? data.similar.map(s => (
                <li key={s.id}>
                  <Link to={`/tickets/${s.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                    #{s.id} {s.title} <span style={{ color: "#6b7280" }}>score={s.score.toFixed(3)}</span>
                  </Link>
                </li>
              ))
            : <li style={{ color: "#6b7280" }}>None</li>}
        </ul>
      </div>
    </div>
  );
}

function Pill({ text }: { text: string }) {
  return <span style={{
    display: "inline-block",
    fontSize: 12,
    padding: "2px 8px",
    borderRadius: 999,
    background: "#f3f4f6",
    marginLeft: 6
  }}>{text}</span>;
}
