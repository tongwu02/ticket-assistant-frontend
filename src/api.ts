import axios from "axios";

const api = axios.create({
  baseURL: "",
  headers: { "Content-Type": "application/json" },
});

export type Ticket = {
  id: number;
  title: string;
  description: string;
  category?: string | null;
  priority?: "LOW"|"MEDIUM"|"HIGH"|"URGENT"|null;
  status: string;
  created_at: string;
};

export async function listTickets(q="", offset=0, limit=20) {
  const { data } = await api.get("/api/tickets", { params: { q, offset, limit } });
  // Normalize backend response: some backends may return items=null when empty.
  const items: Ticket[] = (data && Array.isArray(data.items)) ? data.items : [];
  const next_offset: number = typeof data.next_offset === 'number' ? data.next_offset : -1;
  return { items, next_offset } as { items: Ticket[]; next_offset: number };
}

export async function createTicket(title: string, description: string) {
  const { data } = await api.post("/api/tickets", { title, description });
  return data as { id: number };
}

export async function getTicket(id: number) {
  const { data } = await api.get(`/api/tickets/${id}`);
  return data as {
    ticket: Ticket;
    ai: { draft_reply?: string | null };
    similar: Array<{ id: number; title: string; score: number }>;
  };
}
