import { useState } from "react";
import { createTicket } from "../api";
import { useNavigate } from "react-router-dom";

export default function New() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  async function submit() {
    if (!title.trim() || !desc.trim()) {
      setMsg("Please provide a title and description");
      return;
    }
    const { id } = await createTicket(title.trim(), desc.trim());
    setMsg(`Created: #${id}. Redirecting to detail page...`);
    setTimeout(() => nav(`/tickets/${id}`), 600);
  }

  return (
    <div>
      <div style={{ marginBottom: 8 }}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title: e.g. VPN disconnects" style={{ width: 520 }} />
      </div>
      <div style={{ marginBottom: 8 }}>
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description: e.g. disconnects after 5 minutes" style={{ width: 480, height: 120 }} />
      </div>
      <button onClick={submit}>Submit</button>
      <div style={{ color:"#6b7280", marginTop: 8 }}>{msg}</div>
    </div>
  );
}
