import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Lock,
  ArrowRight,
  ArrowLeftCircle,
  ArrowRightCircle,
  Users,
  ListChecks,
  MessageSquare,
  Trophy,
  Link as LinkIcon,
  Flag,
} from 'lucide-react';
import { panelApi, saveSession, loadSession, clearSession } from './panelApi';
import { COLORS, pageStyle, inputStyle, panelGlobalStyle } from './theme';

const KANBAN_COLUMNS = [
  { key: 'open', label: 'Open', next: 'in_progress', prev: null },
  { key: 'in_progress', label: 'In progress', next: 'done', prev: 'open' },
  { key: 'done', label: 'Done', next: null, prev: 'in_progress' },
];

const TABS = ['Applicants', 'Ladder', 'Tasks', 'Reports', 'Share'];

const Empty = ({ text }) => (
  <div style={{ padding: '48px', textAlign: 'center', color: COLORS.textDim }}>{text}</div>
);

const AdminDashboard = () => {
  const { slug } = useParams();
  const [session, setSession] = useState(loadSession());
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState('Applicants');

  const [applications, setApplications] = useState([]);
  const [members, setMembers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  const isAuthed = session && session.team && session.team.slug === slug;

  const loadAll = async () => {
    setLoading(true);
    try {
      const [a, m, t, r] = await Promise.all([
        panelApi.listApplications(),
        panelApi.listMembers(),
        panelApi.listTasks(),
        panelApi.listReports(),
      ]);
      setApplications(a);
      setMembers(m);
      setTasks(t);
      setReports(r);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthed) loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthed]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const { team, token } = await panelApi.login({ slug, password });
      saveSession(team, token);
      setSession({ team, token });
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const handleLogout = () => {
    clearSession();
    setSession(null);
  };

  const decideApplication = async (id, status) => {
    await panelApi.updateApplication(id, status);
    loadAll();
  };

  const [newTask, setNewTask] = useState({ title: '', department: '', points: 10, assigned_to: '' });
  const createTask = async (e) => {
    e.preventDefault();
    if (!newTask.title) return;
    await panelApi.createTask({ ...newTask, assigned_to: newTask.assigned_to || null });
    setNewTask({ title: '', department: '', points: 10, assigned_to: '' });
    loadAll();
  };

  const setTaskStatus = async (id, status) => {
    await panelApi.updateTask({ id, status });
    loadAll();
  };

  const assignTask = async (id, assigned_to) => {
    await panelApi.updateTask({ id, assigned_to: assigned_to || null });
    loadAll();
  };

  if (!isAuthed) {
    return (
      <div style={{ ...pageStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <style>{panelGlobalStyle}</style>
        <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
          <div className="f1-checker" style={{ width: '48px', height: '24px', margin: '0 auto 20px' }} />
          <div
            style={{
              width: '72px',
              height: '72px',
              background: COLORS.accentDim,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              border: `1px solid ${COLORS.accent}`,
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 14px 100%)',
            }}
          >
            <Lock color={COLORS.accent} size={28} />
          </div>
          <div className="f1-eyebrow" style={{ marginBottom: '8px' }}>Team access</div>
          <h2 className="f1-title" style={{ fontSize: '26px', marginBottom: '28px' }}>
            {slug}
          </h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Password..."
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ ...inputStyle, textAlign: 'center', fontSize: '18px', marginBottom: '16px' }}
            />
            {loginError && <p style={{ color: COLORS.danger, fontSize: '13px', marginBottom: '16px' }}>{loginError}</p>}
            <button
              type="submit"
              className="f1-btn f1-btn-primary"
              style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '14px' }}
            >
              Log in <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ ...pageStyle, padding: '40px 24px' }}>
      <style>{panelGlobalStyle}</style>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <div className="f1-checker" style={{ width: '36px', height: '18px' }} />
              <div className="f1-eyebrow">Team panel</div>
            </div>
            <h1 className="f1-title" style={{ fontSize: '30px' }}>{session.team.name}</h1>
          </div>
          <button
            onClick={handleLogout}
            className="f1-btn"
            style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, color: COLORS.textDim }}
          >
            Log out
          </button>
        </div>

        <div className="f1-stat-grid">
          <div className="f1-stat">
            <div className="f1-stat-value">{members.length}</div>
            <div className="f1-stat-label">Active members</div>
          </div>
          <div className="f1-stat">
            <div className="f1-stat-value">{applications.filter((a) => a.status === 'pending').length}</div>
            <div className="f1-stat-label">Pending applicants</div>
          </div>
          <div className="f1-stat">
            <div className="f1-stat-value">{tasks.filter((t) => t.status !== 'done').length}</div>
            <div className="f1-stat-label">Open tasks</div>
          </div>
          <div className="f1-stat">
            <div className="f1-stat-value">{tasks.filter((t) => t.status === 'done').length}</div>
            <div className="f1-stat-label">Tasks completed</div>
          </div>
          <div className="f1-stat">
            <div className="f1-stat-value">{reports.length}</div>
            <div className="f1-stat-label">Reports logged</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '28px', marginBottom: '28px', flexWrap: 'wrap', borderBottom: `1px solid ${COLORS.border}` }}>
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`f1-tab ${tab === t ? 'active' : ''}`}>
              {t}
            </button>
          ))}
        </div>

        {loading && <p style={{ color: COLORS.textDim }}>Loading...</p>}

        {!loading && tab === 'Applicants' && (
          <div className="f1-card">
            {applications.length === 0 && <Empty text="No applications yet. Share the apply link from the Share tab." />}
            {applications.map((a) => (
              <div key={a.id} className="f1-row">
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800 }}>
                    {a.name}{' '}
                    <span style={{ color: COLORS.textDim, fontWeight: 400, fontSize: '13px' }}>{a.grade}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: COLORS.textDim, marginTop: '4px' }}>{a.contact}</div>
                  {a.why && <div style={{ fontSize: '13px', color: COLORS.textDim, marginTop: '6px' }}>{a.why}</div>}
                </div>
                {a.status === 'pending' ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="f1-btn"
                      style={{ background: COLORS.greenDim, color: COLORS.green }}
                      onClick={() => decideApplication(a.id, 'accepted')}
                    >
                      Accept
                    </button>
                    <button
                      className="f1-btn"
                      style={{ background: COLORS.dangerDim, color: COLORS.danger }}
                      onClick={() => decideApplication(a.id, 'rejected')}
                    >
                      Pass
                    </button>
                  </div>
                ) : (
                  <span
                    className="f1-badge"
                    style={{
                      background: a.status === 'accepted' ? COLORS.greenDim : COLORS.dangerDim,
                      color: a.status === 'accepted' ? COLORS.green : COLORS.danger,
                    }}
                  >
                    {a.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && tab === 'Ladder' && (
          <div className="f1-card">
            {members.length === 0 ? (
              <Empty text="No members yet — accept some applications first." />
            ) : (
              <div style={{ padding: '14px 26px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid ${COLORS.border}` }}>
                <Flag size={14} color={COLORS.accent} />
                <span className="f1-eyebrow">Podium standings</span>
              </div>
            )}
            {members.map((m, i) => (
              <div
                key={m.id}
                className="f1-row"
                style={i < 3 ? { borderLeft: `3px solid ${COLORS.accent}` } : { borderLeft: '3px solid transparent' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flex: 1 }}>
                  <div
                    style={{
                      width: '32px',
                      textAlign: 'center',
                      fontWeight: 900,
                      fontSize: '20px',
                      color: i < 3 ? COLORS.accent : COLORS.textDim,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800 }}>{m.name}</div>
                    <div style={{ fontSize: '12px', color: COLORS.textDim, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {m.department} &middot; {m.tasks_done} tasks done
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, fontSize: '20px', color: '#fff' }}>
                  {m.points} <Trophy size={16} color={COLORS.accent} />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && tab === 'Tasks' && (
          <div>
            <form
              onSubmit={createTask}
              className="f1-card"
              style={{ padding: '20px', marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}
            >
              <input
                placeholder="New task title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                style={{ flex: 2, minWidth: '180px' }}
              />
              <input
                placeholder="Department"
                value={newTask.department}
                onChange={(e) => setNewTask({ ...newTask, department: e.target.value })}
                style={{ flex: 1, minWidth: '120px' }}
              />
              <input
                type="number"
                placeholder="Points"
                value={newTask.points}
                onChange={(e) => setNewTask({ ...newTask, points: Number(e.target.value) })}
                style={{ width: '90px' }}
              />
              <select
                value={newTask.assigned_to}
                onChange={(e) => setNewTask({ ...newTask, assigned_to: e.target.value })}
                style={{ minWidth: '140px' }}
              >
                <option value="">Unassigned</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              <button type="submit" className="f1-btn f1-btn-primary">
                Add task
              </button>
            </form>

            {tasks.length === 0 ? (
              <div className="f1-card">
                <Empty text="No tasks yet. Add one above to seed the board." />
              </div>
            ) : (
              <div className="f1-kanban">
                {KANBAN_COLUMNS.map((col) => {
                  const colTasks = tasks.filter((t) => t.status === col.key);
                  return (
                    <div key={col.key}>
                      <div className="f1-kanban-col-head">
                        <span className="f1-eyebrow">{col.label}</span>
                        <span className="f1-kanban-count">{colTasks.length}</span>
                      </div>
                      {colTasks.length === 0 && (
                        <div style={{ color: COLORS.textFaint, fontSize: '13px', padding: '8px 2px' }}>Nothing here</div>
                      )}
                      {colTasks.map((t) => (
                        <div key={t.id} className={`f1-kanban-card ${col.key}`}>
                          <div style={{ fontWeight: 800, marginBottom: '4px' }}>{t.title}</div>
                          <div style={{ fontSize: '11px', color: COLORS.textDim, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                            {t.department} &middot; {t.points} pts
                          </div>
                          <select
                            value={t.assigned_to || ''}
                            onChange={(e) => assignTask(t.id, e.target.value)}
                            style={{ width: '100%', fontSize: '12px', padding: '8px 10px', marginBottom: '10px' }}
                          >
                            <option value="">Unassigned</option>
                            {members.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.name}
                              </option>
                            ))}
                          </select>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            {col.prev ? (
                              <button
                                className="f1-btn"
                                style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, color: COLORS.textDim, padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
                                onClick={() => setTaskStatus(t.id, col.prev)}
                              >
                                <ArrowLeftCircle size={13} /> Back
                              </button>
                            ) : (
                              <span />
                            )}
                            {col.next && (
                              <button
                                className="f1-btn f1-btn-primary"
                                style={{ padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
                                onClick={() => setTaskStatus(t.id, col.next)}
                              >
                                {col.next === 'done' ? 'Complete' : 'Start'} <ArrowRightCircle size={13} />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {!loading && tab === 'Reports' && (
          <div className="f1-card">
            {reports.length === 0 && <Empty text="No reports logged yet. Share the report link from the Share tab." />}
            {reports.map((r) => (
              <div key={r.id} className="f1-row" style={{ display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 800 }}>{r.member_name}</span>
                  <span style={{ fontSize: '12px', color: COLORS.textDim }}>
                    {new Date(r.created_at).toLocaleString()}
                  </span>
                </div>
                {r.task_title && (
                  <div style={{ fontSize: '12px', color: COLORS.accent, marginTop: '4px', fontWeight: 700 }}>{r.task_title}</div>
                )}
                <div style={{ fontSize: '14px', color: '#d1d5db', marginTop: '6px' }}>{r.text}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'Share' && (
          <div className="f1-card" style={{ padding: '28px' }}>
            <ShareLink icon={<Users size={18} />} label="Application link" path={`/t/${slug}/apply`} />
            <ShareLink icon={<MessageSquare size={18} />} label="Report link" path={`/t/${slug}/report`} />
            <ShareLink icon={<ListChecks size={18} />} label="This admin panel" path={`/t/${slug}/admin`} />
          </div>
        )}
      </div>
    </div>
  );
};

const ShareLink = ({ icon, label, path }) => {
  const url = typeof window !== 'undefined' ? `${window.location.origin}${path}` : path;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 0', borderBottom: `1px solid ${COLORS.border}` }}>
      <div style={{ color: COLORS.accent }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div className="f1-eyebrow" style={{ marginBottom: '4px' }}>{label}</div>
        <div style={{ fontSize: '14px', color: '#d1d5db' }}>{url}</div>
      </div>
      <LinkIcon size={16} color={COLORS.textDim} />
    </div>
  );
};

export default AdminDashboard;
