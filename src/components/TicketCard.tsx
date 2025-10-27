import { Ticket } from "../api";

function getCategoryEmoji(category?: string | null) {
  if (!category) return "";
  const map: Record<string, string> = {
    Network: "🌐",
    Hardware: "🖥️",
    Software: "💾",
    Billing: "💳",
    Security: "🔒",
    Other: "📌",
  };
  return map[category] ?? "📁";
}

export default function TicketCard({ t }: { t: Ticket }) {
  const priority = t.priority ?? "NONE";
  const pclass = `priority-${(priority || "NONE").toString().toLowerCase()}`;
  const catEmoji = getCategoryEmoji(t.category);

  return (
    <div className="ticket-card">
      <div className="ticket-title">
        <strong>#{t.id}</strong>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="ticket-title-text">{t.title}</span>
            {t.category ? <span className="pill category"><span className="cat-emoji">{catEmoji}</span> {t.category}</span> : null}
            {t.priority ? <span className={`pill ${pclass}`}>{t.priority}</span> : null}
          </div>
          <div className="ticket-meta">{new Date(t.created_at).toLocaleString()}</div>
        </div>
      </div>
      <div className="ticket-desc">{t.description}</div>
    </div>
  );
}
