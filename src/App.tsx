import {
  Activity,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  ChevronRight,
  CircleDollarSign,
  Command,
  FileText,
  Filter,
  Gauge,
  LayoutDashboard,
  MessageSquareText,
  MoreHorizontal,
  PenLine,
  Search,
  Settings,
  Sparkles,
  Target,
  UserRound,
  Wifi,
} from "lucide-react";
import { useMemo, useState } from "react";
import "./App.css";

type Stage = "Qualified" | "Proposal Drafted" | "Interview" | "Won";

type Opportunity = {
  id: number;
  title: string;
  client: string;
  budget: string;
  deadline: string;
  stage: Stage;
  fit: number;
  replyOdds: number;
  tone: string;
  tags: string[];
  summary: string;
  checklist: string[];
};

const stages: Stage[] = ["Qualified", "Proposal Drafted", "Interview", "Won"];

const opportunities: Opportunity[] = [
  {
    id: 1,
    title: "React + Tauri invoice desktop app",
    client: "Northstar Studio",
    budget: "$4.8k fixed",
    deadline: "2 days",
    stage: "Qualified",
    fit: 96,
    replyOdds: 72,
    tone: "Product-minded, ship fast",
    tags: ["Tauri", "React", "Rust"],
    summary:
      "Client needs a local-first billing workspace with PDF export, offline data, and a clean desktop feel.",
    checklist: ["Lead with Tauri experience", "Mention offline storage", "Attach dashboard demo"],
  },
  {
    id: 2,
    title: "AI proposal dashboard for agency ops",
    client: "Brightline Labs",
    budget: "$65/hr",
    deadline: "Today",
    stage: "Proposal Drafted",
    fit: 91,
    replyOdds: 68,
    tone: "Confident senior engineer",
    tags: ["React", "Charts", "AI UX"],
    summary:
      "Agency wants a polished command center to score leads, draft replies, and track account progress.",
    checklist: ["Show analytics thinking", "Offer 2-week milestone", "Ask about data sources"],
  },
  {
    id: 3,
    title: "Upwork job scraper UI modernization",
    client: "Ridge Analytics",
    budget: "$2.2k fixed",
    deadline: "4 days",
    stage: "Qualified",
    fit: 84,
    replyOdds: 54,
    tone: "Technical but concise",
    tags: ["Vite", "UX", "Data table"],
    summary:
      "Existing internal scraper needs a better React interface for filtering jobs and saving notes.",
    checklist: ["Avoid scraping policy claims", "Suggest UI audit", "Include table performance note"],
  },
  {
    id: 4,
    title: "Realtime founder CRM rebuild",
    client: "Signal Foundry",
    budget: "$7.5k fixed",
    deadline: "6 days",
    stage: "Interview",
    fit: 88,
    replyOdds: 81,
    tone: "Consultative",
    tags: ["CRM", "Realtime", "Auth"],
    summary:
      "Founder has a messy prototype and wants a production React app with pipeline views and role access.",
    checklist: ["Frame discovery call", "Share component plan", "Clarify backend constraints"],
  },
  {
    id: 5,
    title: "Desktop prompt library for legal team",
    client: "Everwell Legal",
    budget: "$5.1k fixed",
    deadline: "1 week",
    stage: "Won",
    fit: 93,
    replyOdds: 90,
    tone: "Careful and precise",
    tags: ["Desktop", "Security", "Search"],
    summary:
      "Small legal team wants a searchable local prompt library with import/export and review status.",
    checklist: ["Confirm local data story", "Outline permissions", "Schedule kickoff"],
  },
];

const navItems = [
  { label: "Opportunities", icon: LayoutDashboard, active: true },
  { label: "Proposals", icon: FileText },
  { label: "Clients", icon: UserRound },
  { label: "Analytics", icon: Activity },
  { label: "Settings", icon: Settings },
];

const weekly = [42, 55, 49, 68, 61, 86, 78, 93, 88, 106, 96, 124];
const bars = [38, 54, 48, 76, 61, 92, 69];

function Sparkline() {
  const points = weekly
    .map((value, index) => {
      const x = (index / (weekly.length - 1)) * 100;
      const y = 100 - ((value - 35) / 95) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg className="sparkline" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

function FitRing({ score }: { score: number }) {
  return (
    <div className="fit-ring" style={{ "--score": `${score * 3.6}deg` } as React.CSSProperties}>
      <span>{score}</span>
      <small>Fit Score</small>
    </div>
  );
}

function App() {
  const [selectedId, setSelectedId] = useState(2);
  const [draftReady, setDraftReady] = useState(false);
  const selected = opportunities.find((item) => item.id === selectedId) ?? opportunities[0];

  const stageCounts = useMemo(
    () =>
      stages.map((stage) => ({
        stage,
        items: opportunities.filter((item) => item.stage === stage),
      })),
    [],
  );

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">N</div>
          <div>
            <strong>Navet Deal Desk</strong>
            <span>Local-first Tauri workspace</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button className={item.active ? "active" : ""} key={item.label}>
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <section className="ship-card">
          <div className="ship-icon">
            <BriefcaseBusiness size={20} />
          </div>
          <h2>Ship-ready desktop app</h2>
          <p>React UI, Tauri shell, Rust commands, responsive dashboard patterns.</p>
          <button>
            Case study <ArrowUpRight size={15} />
          </button>
        </section>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="traffic-lights" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <label className="command-search">
            <Search size={17} />
            <input placeholder="Search leads, clients, proposal notes..." />
            <kbd>
              <Command size={12} /> K
            </kbd>
          </label>
          <div className="top-actions">
            <button>
              <Filter size={16} /> Filter
            </button>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={17} />
            </button>
            <div className="sync-status">
              <Wifi size={15} />
              Synced 2m ago
            </div>
          </div>
        </header>

        <div className="content-grid">
          <section className="pipeline-panel">
            <div className="panel-heading">
              <div>
                <h1>Pipeline</h1>
                <p>Prioritized freelance opportunities with proposal intelligence.</p>
              </div>
              <button className="primary-action">
                <Sparkles size={17} /> Score new lead
              </button>
            </div>

            <div className="kanban">
              {stageCounts.map(({ stage, items }) => (
                <section className="lane" key={stage}>
                  <div className="lane-title">
                    <span>{stage}</span>
                    <small>{items.length}</small>
                  </div>

                  {items.map((item) => (
                    <button
                      className={`opportunity-card ${selectedId === item.id ? "selected" : ""}`}
                      key={item.id}
                      onClick={() => {
                        setSelectedId(item.id);
                        setDraftReady(false);
                      }}
                    >
                      <div className="card-topline">
                        <span>{item.client}</span>
                        <strong>{item.fit}</strong>
                      </div>
                      <h3>{item.title}</h3>
                      <div className="meta-grid">
                        <span>
                          <CircleDollarSign size={14} /> {item.budget}
                        </span>
                        <span>
                          <CalendarClock size={14} /> {item.deadline}
                        </span>
                      </div>
                      <div className="tag-row">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </button>
                  ))}
                </section>
              ))}
            </div>
          </section>

          <aside className="proposal-panel">
            <div className="panel-heading compact">
              <div>
                <h2>Proposal Lab</h2>
                <p>{selected.client}</p>
              </div>
              <button className="icon-button" aria-label="More proposal options">
                <MoreHorizontal size={18} />
              </button>
            </div>

            <FitRing score={selected.fit} />

            <section className="selected-brief">
              <div className="brief-title">
                <Target size={17} />
                <h3>{selected.title}</h3>
              </div>
              <p>{selected.summary}</p>
              <div className="signal-row">
                <span>
                  <Gauge size={15} /> Reply Odds {selected.replyOdds}%
                </span>
                <span>
                  <MessageSquareText size={15} /> {selected.tone}
                </span>
              </div>
            </section>

            <section className="checklist">
              <h3>Draft Proposal</h3>
              {selected.checklist.map((item, index) => (
                <label key={item}>
                  <input defaultChecked={index < 2} type="checkbox" />
                  <span>{item}</span>
                </label>
              ))}
            </section>

            <button className="draft-button" onClick={() => setDraftReady(true)}>
              <PenLine size={17} />
              Generate tailored opening
            </button>

            <div className={`draft-preview ${draftReady ? "ready" : ""}`}>
              <div>
                {draftReady ? <Check size={16} /> : <ChevronRight size={16} />}
                <strong>{draftReady ? "Opening ready" : "Suggested angle"}</strong>
              </div>
              <p>
                {draftReady
                  ? `I would position this as a focused ${selected.tags[0]} build: a clean first milestone, visible progress in week one, and a desktop-quality UI your team can review quickly.`
                  : "Lead with domain fit, show a concrete milestone, then ask one sharp discovery question."}
              </p>
            </div>
          </aside>
        </div>

        <section className="analytics-strip">
          <article className="metric-block line">
            <span>Response trend</span>
            <strong>+28%</strong>
            <Sparkline />
          </article>
          <article className="metric-block">
            <span>Won value</span>
            <strong>$12.6k</strong>
            <p>Across 4 active client conversations</p>
          </article>
          <article className="metric-block bars">
            <span>Reply Odds</span>
            <div className="bar-chart" aria-label="Reply odds by day">
              {bars.map((bar, index) => (
                <i key={index} style={{ height: `${bar}%` }} />
              ))}
            </div>
          </article>
          <article className="metric-block">
            <span>Next best action</span>
            <strong>2 proposals</strong>
            <p>Draft before the client timezone window closes.</p>
          </article>
        </section>
      </section>
    </main>
  );
}

export default App;
