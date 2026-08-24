import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bell, BriefcaseBusiness,
  ChevronDown, CircleDollarSign, LayoutDashboard, Menu, Plus, Search, Settings,
  ShieldCheck, TrendingUp, Wallet, X
} from "lucide-react";
import "./styles.css";

const initialHoldings = [
  { id: 1, symbol: "AAPL", name: "Apple Inc.", shares: 18, avg: 172.40, price: 228.87, day: 1.82, sector: "Technology" },
  { id: 2, symbol: "MSFT", name: "Microsoft Corp.", shares: 12, avg: 402.15, price: 504.32, day: 0.94, sector: "Technology" },
  { id: 3, symbol: "NVDA", name: "NVIDIA Corp.", shares: 28, avg: 118.72, price: 181.54, day: 3.41, sector: "Technology" },
  { id: 4, symbol: "VOO", name: "Vanguard S&P 500 ETF", shares: 22, avg: 481.25, price: 592.31, day: 0.57, sector: "ETF" },
  { id: 5, symbol: "RELIANCE", name: "Reliance Industries", shares: 35, avg: 1278.60, price: 1418.25, day: -0.42, sector: "Energy" },
  { id: 6, symbol: "HDFCBANK", name: "HDFC Bank", shares: 42, avg: 1645.20, price: 1982.40, day: 0.73, sector: "Financials" }
];

const transactions = [
  ["AAPL", "Buy", 8, 168.40, "Aug 18, 2026"],
  ["NVDA", "Buy", 10, 176.20, "Aug 15, 2026"],
  ["VOO", "Buy", 5, 578.90, "Aug 08, 2026"],
  ["MSFT", "Buy", 4, 491.70, "Jul 27, 2026"]
];

const spark = [35, 39, 37, 44, 42, 48, 51, 49, 55, 57, 61, 60, 65, 63, 69, 72, 70, 75, 79, 77, 82, 84, 87, 91];
const performance = [102, 103, 104, 103.2, 105.8, 106.7, 108.4, 107.5, 110.2, 111.7, 114.1, 113.4, 116.5, 119.2, 121.8, 123.4, 126.2, 128.7, 127.4, 130.8];

function money(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function percent(value) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

function LineChart({ values, height = 250 }) {
  const w = 900, h = height, pad = 14;
  const min = Math.min(...values), max = Math.max(...values);
  const points = values.map((v, i) => {
    const x = pad + i * ((w - pad * 2) / (values.length - 1));
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");
  const area = `${pad},${h-pad} ${points} ${w-pad},${h-pad}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="line-chart" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#7c5cff" stopOpacity=".26"/>
          <stop offset="100%" stopColor="#7c5cff" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[.25,.5,.75].map((p) => <line key={p} x1="0" x2={w} y1={h*p} y2={h*p} stroke="currentColor" opacity=".08" />)}
      <polygon points={area} fill="url(#areaGradient)" />
      <polyline points={points} fill="none" stroke="#8b72ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Donut({ items }) {
  let cursor = 0;
  const total = items.reduce((a, b) => a + b.value, 0);
  const colors = ["#8b72ff", "#38c6a4", "#f6b74c", "#5ca7ff", "#ef6b88"];
  const segments = items.map((item, i) => {
    const start = cursor;
    cursor += item.value / total;
    return { ...item, start, end: cursor, color: colors[i % colors.length] };
  });
  const r = 58, cx = 75, cy = 75, circumference = 2 * Math.PI * r;
  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 150 150" className="donut">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" opacity=".08" strokeWidth="18"/>
        {segments.map((s) => (
          <circle key={s.name} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth="18"
            strokeDasharray={`${(s.end-s.start)*circumference} ${circumference}`}
            strokeDashoffset={`${-s.start*circumference}`} transform={`rotate(-90 ${cx} ${cy})`} />
        ))}
        <text x="75" y="71" textAnchor="middle" className="donut-total">{Math.round(total)}%</text>
        <text x="75" y="88" textAnchor="middle" className="donut-sub">allocated</text>
      </svg>
      <div className="legend">
        {segments.map(s => <div className="legend-row" key={s.name}><span className="dot" style={{background:s.color}}/><span>{s.name}</span><b>{s.value}%</b></div>)}
      </div>
    </div>
  );
}

function App() {
  const [holdings, setHoldings] = useState(initialHoldings);
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [form, setForm] = useState({ symbol:"", name:"", shares:"", avg:"", price:"", sector:"Technology" });

  const filtered = holdings.filter(h =>
    `${h.symbol} ${h.name} ${h.sector}`.toLowerCase().includes(query.toLowerCase())
  );
  const totalValue = holdings.reduce((sum, h) => sum + h.shares * h.price, 0);
  const totalCost = holdings.reduce((sum, h) => sum + h.shares * h.avg, 0);
  const gain = totalValue - totalCost;
  const dayChange = holdings.reduce((sum, h) => sum + h.shares * h.price * h.day / 100, 0);
  const allocation = useMemo(() => {
    const bySector = {};
    holdings.forEach(h => bySector[h.sector] = (bySector[h.sector] || 0) + h.shares*h.price);
    return Object.entries(bySector).map(([name, value]) => ({ name, value: Math.round(value/totalValue*100) }));
  }, [holdings, totalValue]);

  const addHolding = (e) => {
    e.preventDefault();
    const h = {
      id: Date.now(), symbol: form.symbol.toUpperCase(), name: form.name || form.symbol.toUpperCase(),
      shares: Number(form.shares), avg: Number(form.avg), price: Number(form.price || form.avg),
      day: 0, sector: form.sector
    };
    if (!h.symbol || !h.shares || !h.avg) return;
    setHoldings(prev => [...prev, h]);
    setForm({symbol:"",name:"",shares:"",avg:"",price:"",sector:"Technology"});
    setShowModal(false);
  };

  const nav = [
    [LayoutDashboard, "Overview"], [BriefcaseBusiness, "Portfolio"], [Activity, "Performance"],
    [BarChart3, "Analytics"], [Bell, "Alerts"], [Settings, "Settings"]
  ];

  return (
    <div className="app">
      <aside className={`sidebar ${showSidebar ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark"><TrendingUp size={19}/></div><span>Invest<span>Track</span></span></div>
        <div className="workspace"><span className="avatar">AD</span><div><small>Workspace</small><b>My Portfolio</b></div><ChevronDown size={15}/></div>
        <nav>{nav.map(([Icon,label]) => <button key={label} className={active===label?"active":""} onClick={()=>{setActive(label);setShowSidebar(false)}}><Icon size={18}/><span>{label}</span>{label==="Alerts"&&<i>3</i>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="pro-card"><ShieldCheck size={20}/><div><b>Portfolio health</b><span>Looking strong</span></div></div><div className="user-row"><span className="avatar large">AD</span><div><b>Ajinkya</b><span>Free plan</span></div><MoreIcon/></div></div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={()=>setShowSidebar(!showSidebar)}><Menu/></button>
          <div><span className="eyebrow">Monday, August 24, 2026</span><h1>{active}</h1></div>
          <div className="top-actions"><div className="search"><Search size={17}/><input placeholder="Search holdings..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn"><Bell size={18}/><em></em></button><button className="primary" onClick={()=>setShowModal(true)}><Plus size={17}/> Add investment</button></div>
        </header>

        {active === "Overview" ? <>
          <section className="stats-grid">
            <Stat title="Total portfolio value" value={money(totalValue)} change={gain/totalCost*100} icon={Wallet}/>
            <Stat title="Total return" value={money(gain)} change={gain/totalCost*100} icon={TrendingUp}/>
            <Stat title="Today's change" value={money(dayChange)} change={dayChange/totalValue*100} icon={Activity}/>
            <Stat title="Invested capital" value={money(totalCost)} change={null} icon={CircleDollarSign}/>
          </section>

          <section className="grid-main">
            <div className="card chart-card">
              <div className="card-head"><div><h2>Portfolio performance</h2><p>Growth of your portfolio over time</p></div><select><option>1 Year</option><option>6 Months</option><option>1 Month</option></select></div>
              <div className="chart-value"><strong>{money(totalValue)}</strong><span className="positive"><ArrowUpRight size={15}/>{percent(gain/totalCost*100)} all time</span></div>
              <LineChart values={performance}/>
              <div className="axis"><span>Aug 2025</span><span>Nov 2025</span><span>Feb 2026</span><span>May 2026</span><span>Aug 2026</span></div>
            </div>
            <div className="card allocation-card">
              <div className="card-head"><div><h2>Asset allocation</h2><p>By sector</p></div><button className="more">•••</button></div>
              <Donut items={allocation}/>
            </div>
          </section>

          <section className="card holdings-card">
            <div className="card-head"><div><h2>Your holdings</h2><p>{holdings.length} assets in your portfolio</p></div><button className="text-btn" onClick={()=>setActive("Portfolio")}>View all <ArrowUpRight size={15}/></button></div>
            <HoldingsTable holdings={filtered.slice(0,5)}/>
          </section>

          <section className="bottom-grid">
            <div className="card">
              <div className="card-head"><div><h2>Recent transactions</h2><p>Your latest activity</p></div><button className="text-btn">View all</button></div>
              <div className="transaction-list">{transactions.map((t,i)=><div className="transaction" key={i}><div className="tx-icon"><ArrowDownRight size={15}/></div><div className="tx-main"><b>{t[0]}</b><span>{t[1]} · {t[2]} shares</span></div><strong>{money(t[3]*t[2])}</strong><small>{t[4]}</small></div>)}</div>
            </div>
            <div className="card insight"><div className="insight-icon"><Activity/></div><div><span className="eyebrow">Portfolio insight</span><h2>You're diversified, but tech is dominant.</h2><p>Technology makes up {allocation.find(x=>x.name==="Technology")?.value || 0}% of your portfolio. Consider balancing with other sectors to reduce concentration risk.</p><button className="text-btn">View analytics <ArrowUpRight size={15}/></button></div></div>
          </section>
        </> : active === "Portfolio" ? (
          <section className="card holdings-page"><div className="card-head"><div><h2>All holdings</h2><p>Manage the investments in your portfolio.</p></div><button className="primary" onClick={()=>setShowModal(true)}><Plus size={17}/> Add investment</button></div><HoldingsTable holdings={filtered} full onDelete={id=>setHoldings(h=>h.filter(x=>x.id!==id))}/></section>
        ) : (
          <section className="card placeholder"><div className="placeholder-icon"><BarChart3/></div><h2>{active}</h2><p>This section is ready for your next portfolio feature. Use the Overview and Portfolio tabs to manage your investments.</p></section>
        )}
      </main>

      {showModal && <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setShowModal(false)}><form className="modal" onSubmit={addHolding}><div className="modal-head"><div><h2>Add investment</h2><p>Add a stock, ETF, or other asset.</p></div><button type="button" className="icon-btn" onClick={()=>setShowModal(false)}><X/></button></div><div className="form-grid"><label>Symbol<input required value={form.symbol} onChange={e=>setForm({...form,symbol:e.target.value})} placeholder="e.g. TSLA"/></label><label>Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Tesla Inc."/></label><label>Shares<input required type="number" step="any" value={form.shares} onChange={e=>setForm({...form,shares:e.target.value})}/></label><label>Average cost<input required type="number" step="any" value={form.avg} onChange={e=>setForm({...form,avg:e.target.value})} placeholder="250.00"/></label><label>Current price<input type="number" step="any" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="Optional"/></label><label>Sector<select value={form.sector} onChange={e=>setForm({...form,sector:e.target.value})}><option>Technology</option><option>Financials</option><option>Healthcare</option><option>Energy</option><option>Consumer</option><option>ETF</option><option>Other</option></select></label></div><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowModal(false)}>Cancel</button><button className="primary">Add investment</button></div></form></div>}
    </div>
  );
}

function Stat({title,value,change,icon:Icon}) {
  return <div className="stat card"><div className="stat-top"><span>{title}</span><div className="stat-icon"><Icon size={18}/></div></div><strong>{value}</strong>{change!==null?<span className={change>=0?"positive":"negative"}>{change>=0?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>} {percent(change)} <small>vs. cost</small></span>:<span className="muted">Across {6} positions</span>}</div>
}
function HoldingsTable({holdings, full, onDelete}) {
  return <div className="table-wrap"><table><thead><tr><th>Asset</th><th>Shares</th><th>Avg. cost</th><th>Price</th><th>Market value</th><th>Return</th>{full&&<th></th>}</tr></thead><tbody>{holdings.map(h=>{const value=h.shares*h.price, ret=(h.price-h.avg)/h.avg*100;return <tr key={h.id}><td><div className="asset"><span className="ticker">{h.symbol.slice(0,2)}</span><div><b>{h.symbol}</b><span>{h.name}</span></div></div></td><td>{h.shares}</td><td>{money(h.avg)}</td><td><b>{money(h.price)}</b></td><td><b>{money(value)}</b></td><td><span className={ret>=0?"positive":"negative"}>{ret>=0?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>} {percent(ret)}</span></td>{full&&<td><button className="delete-btn" onClick={()=>onDelete?.(h.id)}>Remove</button></td>}</tr>})}</tbody></table>{holdings.length===0&&<div className="empty">No holdings match your search.</div>}</div>
}
function MoreIcon(){ return <span className="more">•••</span> }

createRoot(document.getElementById("root")).render(<App />);
