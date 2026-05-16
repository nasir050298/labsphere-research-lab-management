import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import {
  Activity, Atom, BarChart3, Bell, BookOpen, Boxes, BrainCircuit, CalendarCheck, ClipboardCheck,
  FlaskConical, GraduationCap, LayoutDashboard, LibraryBig, LogOut, Microscope, NotebookTabs,
  Search, ShieldCheck, Sparkles, UserRoundCheck, Users, WalletCards
} from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { api } from './api';

type User = { name: string; email: string; role: string } | null;

type DashboardData = {
  kpis: { label: string; value: string; change: string; icon: string }[];
  fundingTrend: { month: string; funding: number; publications: number }[];
  projectStatus: { name: string; value: number }[];
  upcoming: { title: string; date: string; type: string }[];
  alerts: { title: string; detail: string; level: string }[];
};

const navItems = [
  { key: 'Dashboard', icon: LayoutDashboard },
  { key: 'Researchers', icon: Users },
  { key: 'Projects', icon: NotebookTabs },
  { key: 'Publications', icon: BookOpen },
  { key: 'Grants', icon: WalletCards },
  { key: 'Equipment', icon: Microscope },
  { key: 'Experiments', icon: FlaskConical },
  { key: 'Inventory', icon: Boxes },
  { key: 'Compliance', icon: ShieldCheck },
  { key: 'Tasks', icon: ClipboardCheck },
  { key: 'Analytics', icon: BarChart3 },
  { key: 'AI Assistant', icon: BrainCircuit }
];

const socket = io('http://localhost:5000', { autoConnect: false });

function Login({ onLogin }: { onLogin: (u: User) => void }) {
  const [email, setEmail] = useState('admin@labsphere.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await api.login(email, password);
      localStorage.setItem('labsphere_token', data.token);
      localStorage.setItem('labsphere_user', JSON.stringify(data.user));
      onLogin(data.user);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lab-wallpaper min-h-screen bg-slate-50 p-6">
      <div className="mx-auto grid min-h-[calc(100vh-48px)] max-w-6xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm">
            <Atom className="h-4 w-4" /> Research intelligence workspace
          </div>
          <div>
            <h1 className="max-w-3xl text-5xl font-black tracking-tight text-slate-950 lg:text-7xl">
              LabSphere Research Lab Management System
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Manage researchers, projects, publications, grants, equipment, experiments, inventory, compliance, and lab analytics from one professional command center.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['42', 'Active Projects', FlaskConical],
              ['186', 'Publications', LibraryBig],
              ['$2.4M', 'Grant Portfolio', WalletCards]
            ].map(([value, label, Icon]: any) => (
              <div key={label} className="card p-5">
                <Icon className="mb-3 h-7 w-7 text-teal-700" />
                <div className="text-3xl font-black text-slate-900">{value}</div>
                <div className="text-sm font-semibold text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="card p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-700 to-cyan-500 text-white shadow-lg">
              <FlaskConical className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-black text-slate-950">Welcome Back</h2>
            <p className="mt-2 text-sm font-medium text-slate-500">Sign in to the lab command center</p>
          </div>
          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Email</span>
              <div className="input-group">
                <UserRoundCheck className="h-5 w-5 shrink-0 text-teal-700" />
                <input className="field-input" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Password</span>
              <div className="input-group">
                <ShieldCheck className="h-5 w-5 shrink-0 text-cyan-700" />
                <input type="password" className="field-input" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </label>
            {error && <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}
            <button className="btn-primary w-full" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
          </div>
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-xs font-semibold leading-6 text-slate-600">
            <p>Admin: admin@labsphere.ai / password123</p>
            <p>PI: pi@labsphere.ai / password123</p>
            <p>Researcher: researcher@labsphere.ai / password123</p>
            <p>Lab Manager: manager@labsphere.ai / password123</p>
          </div>
        </form>
      </div>
    </div>
  );
}

function Sidebar({ page, setPage, user, logout }: any) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col bg-gradient-to-b from-teal-950 via-teal-900 to-slate-950 p-5 text-white lg:flex">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
          <FlaskConical className="h-7 w-7 text-cyan-200" />
        </div>
        <div>
          <div className="text-xl font-black">LabSphere</div>
          <div className="text-xs font-semibold text-cyan-100/80">Research Command Center</div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = page === item.key;
          return (
            <button key={item.key} onClick={() => setPage(item.key)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${active ? 'bg-white text-teal-950 shadow-lg' : 'text-cyan-50/80 hover:bg-white/10 hover:text-white'}`}>
              <Icon className={`h-5 w-5 ${active ? 'text-teal-700' : 'text-cyan-200'}`} />
              {item.key}
            </button>
          );
        })}
      </nav>
      <div className="mt-5 rounded-3xl bg-white/10 p-4 ring-1 ring-white/15">
        <div className="text-sm font-black">{user?.name}</div>
        <div className="text-xs font-semibold text-cyan-100/75">{user?.role}</div>
        <button onClick={logout} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  );
}

function Header({ page, notifications }: any) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 px-6 py-4 backdrop-blur-xl lg:ml-72">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-950">{page}</h1>
          <p className="text-sm font-medium text-slate-500">Research operations, outputs, and lab resources</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 md:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <span className="text-sm font-semibold text-slate-400">Search lab records...</span>
          </div>
          <div className="relative rounded-2xl bg-teal-50 p-3 text-teal-700">
            <Bell className="h-5 w-5" />
            {notifications > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-cyan-500 px-1.5 text-xs font-black text-white">{notifications}</span>}
          </div>
        </div>
      </div>
    </header>
  );
}

function KpiIcon({ icon }: { icon: string }) {
  const map: any = { projects: NotebookTabs, papers: BookOpen, grants: WalletCards, equipment: Microscope };
  const Icon = map[icon] || Activity;
  return <Icon className="h-6 w-6 text-teal-700" />;
}

function Dashboard({ data }: { data: DashboardData | null }) {
  if (!data) return <Loading />;
  const colors = ['#0f766e', '#0891b2', '#14b8a6', '#64748b'];
  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {data.kpis.map((kpi) => (
          <div key={kpi.label} className="card p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="rounded-2xl bg-teal-50 p-3"><KpiIcon icon={kpi.icon} /></div>
              <span className="badge bg-emerald-50 text-emerald-700">{kpi.change}</span>
            </div>
            <div className="text-3xl font-black text-slate-950">{kpi.value}</div>
            <div className="mt-1 text-sm font-bold text-slate-500">{kpi.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-950">Funding and Publication Trend</h3>
            <span className="badge bg-cyan-50 text-cyan-700">2026 overview</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.fundingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Area type="monotone" dataKey="funding" stroke="#0f766e" fill="#99f6e4" name="Funding ($k)" />
                <Area type="monotone" dataKey="publications" stroke="#0891b2" fill="#bae6fd" name="Publications" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="mb-5 text-lg font-black text-slate-950">Project Status</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.projectStatus} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={5}>
                  {data.projectStatus.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {data.projectStatus.map((x, i) => (
              <div key={x.name} className="flex items-center justify-between text-sm font-bold">
                <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: colors[i] }} />{x.name}</span>
                <span className="text-slate-500">{x.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-6">
          <h3 className="mb-4 text-lg font-black text-slate-950">Upcoming Lab Events</h3>
          <div className="space-y-3">
            {data.upcoming.map((e) => <ListRow key={e.title} icon={CalendarCheck} title={e.title} meta={`${e.date} • ${e.type}`} />)}
          </div>
        </div>
        <div className="card p-6">
          <h3 className="mb-4 text-lg font-black text-slate-950">Research Alerts</h3>
          <div className="space-y-3">
            {data.alerts.map((a) => <ListRow key={a.title} icon={Bell} title={a.title} meta={a.detail} badge={a.level} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function ListRow({ icon: Icon, title, meta, badge }: any) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white p-3 text-teal-700 shadow-sm"><Icon className="h-5 w-5" /></div>
        <div><div className="font-black text-slate-900">{title}</div><div className="text-sm font-semibold text-slate-500">{meta}</div></div>
      </div>
      {badge && <span className="badge bg-amber-50 text-amber-700">{badge}</span>}
    </div>
  );
}

function DataTable({ title, columns, rows, icon: Icon = LibraryBig }: any) {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-200 p-6">
        <div className="flex items-center gap-3"><div className="rounded-2xl bg-teal-50 p-3 text-teal-700"><Icon className="h-5 w-5" /></div><h3 className="text-lg font-black text-slate-950">{title}</h3></div>
        <button className="btn-primary">Add New</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>{columns.map((c: string) => <th key={c} className="px-6 py-4 font-black">{c}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row: any, i: number) => <tr key={i} className="hover:bg-slate-50/80">{columns.map((c: string) => <td key={c} className="px-6 py-4 font-semibold text-slate-700">{row[c] ?? row[c.toLowerCase()] ?? '-'}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Loading() { return <div className="card p-8 text-center font-bold text-slate-500">Loading lab data...</div>; }

function Assistant() {
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Hello! I can help summarize projects, grant deadlines, equipment availability, and lab tasks.' }]);
  const [text, setText] = useState('Which projects need attention this week?');
  const [loading, setLoading] = useState(false);
  const send = async () => {
    if (!text.trim()) return;
    const current = text;
    setMessages((m) => [...m, { role: 'user', text: current }]);
    setText('');
    setLoading(true);
    try {
      const res = await api.assistant(current);
      setMessages((m) => [...m, { role: 'assistant', text: res.reply }]);
    } finally { setLoading(false); }
  };
  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center gap-3"><BrainCircuit className="h-7 w-7 text-teal-700" /><h3 className="text-xl font-black">AI Research Assistant</h3></div>
      <div className="mb-4 h-[440px] space-y-3 overflow-y-auto rounded-3xl bg-slate-50 p-4">
        {messages.map((m, i) => <div key={i} className={`max-w-[80%] rounded-3xl p-4 text-sm font-semibold leading-6 ${m.role === 'user' ? 'ml-auto bg-teal-700 text-white' : 'bg-white text-slate-700 shadow-sm'}`}>{m.text}</div>)}
        {loading && <div className="rounded-3xl bg-white p-4 text-sm font-bold text-slate-500 shadow-sm">Thinking...</div>}
      </div>
      <div className="flex gap-3">
        <input value={text} onChange={(e) => setText(e.target.value)} className="input-group flex-1" placeholder="Ask about lab operations..." />
        <button onClick={send} className="btn-primary">Send</button>
      </div>
    </div>
  );
}

function Analytics({ dashboard }: { dashboard: DashboardData | null }) {
  if (!dashboard) return <Loading />;
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="card p-6"><h3 className="mb-5 text-lg font-black">Monthly Research Output</h3><div className="h-80"><ResponsiveContainer width="100%" height="100%"><BarChart data={dashboard.fundingTrend}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/><XAxis dataKey="month"/><YAxis/><Tooltip/><Bar dataKey="publications" fill="#0f766e" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div></div>
      <div className="card p-6"><h3 className="mb-5 text-lg font-black">Funding Portfolio</h3><div className="h-80"><ResponsiveContainer width="100%" height="100%"><AreaChart data={dashboard.fundingTrend}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/><XAxis dataKey="month"/><YAxis/><Tooltip/><Area dataKey="funding" stroke="#0891b2" fill="#bae6fd"/></AreaChart></ResponsiveContainer></div></div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState<User>(() => JSON.parse(localStorage.getItem('labsphere_user') || 'null'));
  const [page, setPage] = useState('Dashboard');
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [tables, setTables] = useState<any>({});
  const [notifications, setNotifications] = useState(0);

  useEffect(() => {
    if (!user) return;
    api.dashboard().then(setDashboard).catch(console.error);
    Promise.all([
      api.researchers(), api.projects(), api.publications(), api.grants(), api.equipment(), api.experiments(), api.inventory(), api.tasks()
    ]).then(([researchers, projects, publications, grants, equipment, experiments, inventory, tasks]) => setTables({ researchers, projects, publications, grants, equipment, experiments, inventory, tasks })).catch(console.error);
    socket.connect();
    socket.on('lab-alert', () => setNotifications((n) => n + 1));
    return () => { socket.off('lab-alert'); socket.disconnect(); };
  }, [user]);

  const logout = () => { localStorage.removeItem('labsphere_token'); localStorage.removeItem('labsphere_user'); setUser(null); };

  const content = useMemo(() => {
    switch (page) {
      case 'Dashboard': return <Dashboard data={dashboard} />;
      case 'Researchers': return <DataTable title="Research Team" icon={Users} columns={['Name','Role','Department','Focus','Status']} rows={tables.researchers || []} />;
      case 'Projects': return <DataTable title="Research Projects" icon={NotebookTabs} columns={['Title','PI','Status','Budget','Deadline']} rows={tables.projects || []} />;
      case 'Publications': return <DataTable title="Publications" icon={BookOpen} columns={['Title','Journal','Year','Type','Status']} rows={tables.publications || []} />;
      case 'Grants': return <DataTable title="Grants & Funding" icon={WalletCards} columns={['Title','Agency','Amount','Status','Deadline']} rows={tables.grants || []} />;
      case 'Equipment': return <DataTable title="Equipment Booking" icon={Microscope} columns={['Name','Location','Status','BookedBy','Time']} rows={tables.equipment || []} />;
      case 'Experiments': return <DataTable title="Experiment Records" icon={FlaskConical} columns={['Title','Project','Researcher','Date','Status']} rows={tables.experiments || []} />;
      case 'Inventory': return <DataTable title="Lab Inventory" icon={Boxes} columns={['Item','Category','Stock','Unit','Status']} rows={tables.inventory || []} />;
      case 'Compliance': return <DataTable title="Ethics & Compliance" icon={ShieldCheck} columns={['Title','Category','Owner','Expiry','Status']} rows={[{Title:'Human Subject Ethics Approval',Category:'IRB',Owner:'Dr. Lin',Expiry:'2026-11-20',Status:'Active'},{Title:'Chemical Safety Certificate',Category:'Safety',Owner:'Lab Manager',Expiry:'2026-07-12',Status:'Renew soon'},{Title:'Data Management Plan',Category:'Research Data',Owner:'PI Office',Expiry:'2027-01-10',Status:'Active'}]} />;
      case 'Tasks': return <DataTable title="Lab Tasks" icon={ClipboardCheck} columns={['Task','Owner','Priority','Due','Status']} rows={tables.tasks || []} />;
      case 'Analytics': return <Analytics dashboard={dashboard} />;
      case 'AI Assistant': return <Assistant />;
      default: return <Dashboard data={dashboard} />;
    }
  }, [page, dashboard, tables]);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar page={page} setPage={setPage} user={user} logout={logout} />
      <Header page={page} notifications={notifications} />
      <main className="lab-wallpaper min-h-screen p-6 lg:ml-72">
        <div className="mb-6 rounded-3xl border border-teal-100 bg-white/80 p-5 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-500 p-3 text-white"><Sparkles className="h-5 w-5" /></div>
              <div><div className="font-black text-slate-950">Integrated Research Operations</div><div className="text-sm font-semibold text-slate-500">People, projects, outputs, resources, compliance, and analytics in one place.</div></div>
            </div>
            <span className="badge bg-teal-50 text-teal-700">Live demo system</span>
          </div>
        </div>
        {content}
      </main>
    </div>
  );
}

export default App;
