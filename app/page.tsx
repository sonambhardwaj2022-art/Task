"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle, ArrowUpRight, Bell, CalendarDays, Check, CheckCircle2,
  ChevronDown, Clock3, ClipboardList, LayoutDashboard, Plus, Search,
  ShieldCheck, Users, X
} from "lucide-react";

type Status = "open" | "done";
type Commitment = {
  id: string; customer: string; action: string; owner: string; due: string;
  priority: "High" | "Medium" | "Low"; category: string; status: Status;
  note?: string; reschedules: number;
};

const seed: Commitment[] = [
  { id:"c1", customer:"Amit Mehra", action:"Share home-loan documentation checklist", owner:"Priya Shah", due:"2026-12-05T10:30", priority:"High", category:"Service", status:"open", note:"Customer is waiting for a document list.", reschedules:0 },
  { id:"c2", customer:"Neha Kapoor", action:"Discuss premium savings proposition", owner:"Arjun Rao", due:"2026-12-05T14:00", priority:"High", category:"Opportunity", status:"open", note:"Customer asked for a call after lunch.", reschedules:0 },
  { id:"c3", customer:"Rahul Shah", action:"Confirm service-request resolution", owner:"Priya Shah", due:"2026-12-05T12:00", priority:"Medium", category:"Service", status:"open", note:"Check status with operations team.", reschedules:1 },
  { id:"c4", customer:"Kavita Iyer", action:"Send meeting summary and next steps", owner:"Sameer Das", due:"2026-12-05T16:30", priority:"Medium", category:"Relationship", status:"open", reschedules:0 },
  { id:"c5", customer:"Vikram Sethi", action:"Call back regarding family banking", owner:"Arjun Rao", due:"2026-12-04T15:00", priority:"High", category:"Follow-up", status:"open", note:"Customer requested an update yesterday.", reschedules:2 },
  { id:"c6", customer:"Ritu Malhotra", action:"Share fixed-deposit maturity options", owner:"Sameer Das", due:"2026-12-04T11:00", priority:"Low", category:"Opportunity", status:"done", reschedules:0 }
];

const formatDue = (value: string) => new Date(value).toLocaleString("en-IN", { day:"numeric", month:"short", hour:"numeric", minute:"2-digit" });
const isOverdue = (c: Commitment) => c.status === "open" && new Date(c.due).getTime() < Date.now();

export default function Home() {
  const [mode, setMode] = useState<"manager" | "rm">("manager");
  const [items, setItems] = useState<Commitment[]>(seed);
  const [ready, setReady] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({ customer:"", action:"", owner:"Priya Shah", due:"2026-12-05T17:00", priority:"Medium", category:"Follow-up", note:"" });

  useEffect(() => {
    const saved = localStorage.getItem("rm-command-centre-commitments");
    if (saved) { try { setItems(JSON.parse(saved)); } catch { /* use seed data */ } }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("rm-command-centre-commitments", JSON.stringify(items));
  }, [items, ready]);

  const openItems = items.filter(x => x.status === "open");
  const overdue = openItems.filter(isOverdue);
  const highRisk = openItems.filter(x => x.priority === "High" && (isOverdue(x) || x.reschedules > 0));
  const filtered = useMemo(() => items.filter(x => {
    const matchesQuery = `${x.customer} ${x.action} ${x.owner}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || (filter === "Overdue" ? isOverdue(x) : filter === "Open" ? x.status === "open" : x.status === "done");
    return matchesQuery && matchesFilter;
  }), [items, query, filter]);

  function addCommitment(e: React.FormEvent) {
    e.preventDefault();
    if (!form.customer.trim() || !form.action.trim() || !form.due) return;
    setItems(prev => [{ ...form, id: crypto.randomUUID(), priority: form.priority as Commitment["priority"], status:"open", reschedules:0 }, ...prev]);
    setForm({ customer:"", action:"", owner:"Priya Shah", due:"2026-12-05T17:00", priority:"Medium", category:"Follow-up", note:"" });
    setShowForm(false);
  }
  function complete(id: string) {
    setItems(prev => prev.map(x => x.id === id ? { ...x, status:"done" } : x));
  }
  function reschedule(id: string) {
    const next = prompt("Enter a new due date and time (YYYY-MM-DDTHH:MM)", "2026-12-06T10:00");
    if (!next || Number.isNaN(new Date(next).getTime())) return;
    setItems(prev => prev.map(x => x.id === id ? { ...x, due:next, reschedules:x.reschedules+1 } : x));
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">R</div><div><b>RM Command</b><small>FIELD WORKSPACE</small></div></div>
        <div className="side-label">WORKSPACE</div>
        <button className="nav active"><LayoutDashboard size={18}/> Overview</button>
        <button className="nav" onClick={() => setFilter("All")}><ClipboardList size={18}/> Commitments <span className="nav-count">{openItems.length}</span></button>
        <button className="nav" onClick={() => setFilter("Overdue")}><AlertCircle size={18}/> Exceptions <span className="nav-count danger-count">{overdue.length}</span></button>
        <button className="nav"><Users size={18}/> Customers</button>
        <button className="nav"><CalendarDays size={18}/> Visits & calendar</button>
        <div className="sidebar-bottom"><ShieldCheck size={17}/><span>Prototype · Synthetic data only</span></div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="crumb">Branch workspace <span>/</span> Overview</div>
          <div className="top-actions">
            <div className="mode-switch" aria-label="Workspace mode">
              <button className={mode === "manager" ? "selected" : ""} onClick={() => setMode("manager")}>Manager</button>
              <button className={mode === "rm" ? "selected" : ""} onClick={() => setMode("rm")}>RM view</button>
            </div>
            <button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i/></button>
            <div className="avatar">PS</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><div className="eyebrow">{mode === "manager" ? "BRANCH MANAGER WORKSPACE" : "RELATIONSHIP MANAGER WORKSPACE"}</div>
              <h1>{mode === "manager" ? "Good afternoon, Priya." : "Your day, at a glance."}</h1>
              <p>{mode === "manager" ? "Here are the customer commitments that may need your attention." : "Keep customer promises moving. Start with what needs attention."}</p>
            </div>
            <button className="primary-btn" onClick={() => setShowForm(true)}><Plus size={17}/> New commitment</button>
          </div>

          <div className="stats-grid">
            <Stat label="Open commitments" value={openItems.length} note="Across this branch" icon={<ClipboardList/>}/>
            <Stat label="Overdue" value={overdue.length} note="Require follow-up" icon={<Clock3/>} alert/>
            <Stat label="High-risk exceptions" value={highRisk.length} note="High priority or rescheduled" icon={<AlertCircle/>}/>
            <Stat label="Closed commitments" value={items.filter(x=>x.status==="done").length} note="Recorded as completed" icon={<CheckCircle2/>}/>
          </div>

          {mode === "manager" && <section className="panel exception-panel">
            <div className="panel-heading"><div><div className="eyebrow">MANAGER ATTENTION QUEUE</div><h2>Exceptions to review</h2><p>Prioritised by customer impact, urgency and repeated delays.</p></div><span className="live-pill"><span/> LIVE VIEW</span></div>
            <div className="exception-list">
              {overdue.length === 0 && <div className="empty">No overdue commitments. Your branch is clear for now.</div>}
              {overdue.slice(0,4).map(x => <div className="exception-item" key={x.id}>
                <div className="risk-icon"><AlertCircle size={18}/></div>
                <div className="exception-copy"><b>{x.customer}</b><span>{x.action}</span><small>{x.owner} · Due {formatDue(x.due)}{x.reschedules ? ` · Rescheduled ${x.reschedules}×` : ""}</small></div>
                <span className="tag overdue-tag">OVERDUE</span>
                <button className="text-btn" onClick={() => reschedule(x.id)}>Review <ArrowUpRight size={14}/></button>
              </div>)}
            </div>
          </section>}

          <section className="panel commitments-panel">
            <div className="panel-heading list-heading"><div><div className="eyebrow">CUSTOMER PROMISE TRACKER</div><h2>{mode === "manager" ? "Branch commitments" : "My commitments"}</h2><p>Every customer promise has an owner, a due time and a next action.</p></div>
              <button className="secondary-btn" onClick={() => setShowForm(true)}><Plus size={16}/> Add</button>
            </div>
            <div className="toolbar"><div className="search"><Search size={16}/><input placeholder="Search customer, action or owner" value={query} onChange={e=>setQuery(e.target.value)}/></div>
              <div className="filters">{["All","Open","Overdue","Completed"].map(f=><button key={f} className={filter===f?"filter-active":""} onClick={()=>setFilter(f)}>{f}</button>)}</div>
            </div>
            <div className="commitment-list">
              {filtered.length === 0 && <div className="empty">No commitments match this view.</div>}
              {filtered.map(x=><div className="commitment-row" key={x.id}>
                <button className={`check ${x.status==="done"?"checked":""}`} onClick={()=>complete(x.id)} aria-label="Mark commitment complete">{x.status==="done" && <Check size={14}/>}</button>
                <div className="commit-main"><b className={x.status==="done"?"muted":""}>{x.customer}</b><span>{x.action}</span><small>{x.owner} · {x.category}{x.note ? ` · ${x.note}` : ""}</small></div>
                <div className="commit-meta"><span className={`priority ${x.priority.toLowerCase()}`}>{x.priority}</span><span className={isOverdue(x)?"due overdue-text":"due"}>{x.status==="done"?"Completed":`${isOverdue(x)?"Overdue · ":""}${formatDue(x.due)}`}</span></div>
                {x.status==="open" && <button className="more-btn" onClick={()=>reschedule(x.id)} aria-label="Reschedule commitment"><ChevronDown size={17}/></button>}
              </div>)}
            </div>
          </section>
          <footer>RM Command Centre <span>•</span> Prototype build 0.1 <span>•</span> All customer records are fictional</footer>
        </div>
      </section>

      {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false);}}>
        <form className="modal" onSubmit={addCommitment}>
          <div className="modal-head"><div><div className="eyebrow">CUSTOMER COMMITMENT</div><h2>Create a commitment</h2><p>Capture the promise while it is fresh.</p></div><button type="button" className="close-btn" onClick={()=>setShowForm(false)}><X size={19}/></button></div>
          <label>Customer name<input required value={form.customer} onChange={e=>setForm({...form,customer:e.target.value})} placeholder="e.g. Ananya Mehta"/></label>
          <label>Next action<input required value={form.action} onChange={e=>setForm({...form,action:e.target.value})} placeholder="What did you promise the customer?"/></label>
          <div className="form-grid"><label>Owner<select value={form.owner} onChange={e=>setForm({...form,owner:e.target.value})}><option>Priya Shah</option><option>Arjun Rao</option><option>Sameer Das</option></select></label>
            <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Follow-up</option><option>Service</option><option>Opportunity</option><option>Relationship</option><option>Compliance</option></select></label></div>
          <div className="form-grid"><label>Due date & time<input type="datetime-local" required value={form.due} onChange={e=>setForm({...form,due:e.target.value})}/></label>
            <label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>High</option><option>Medium</option><option>Low</option></select></label></div>
          <label>Context / customer expectation <textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Optional notes to help close the loop."/></label>
          <div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Save commitment</button></div>
        </form>
      </div>}
    </main>
  );
}

function Stat({label,value,note,icon,alert=false}:{label:string;value:number;note:string;icon:React.ReactNode;alert?:boolean}) {
  return <div className={`stat-card ${alert?"stat-alert":""}`}><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>;
}
