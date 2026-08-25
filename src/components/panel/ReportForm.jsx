import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { panelApi } from './panelApi';
import { COLORS, pageStyle, inputStyle, buttonPrimaryStyle, panelGlobalStyle } from './theme';
import PanelNav from './PanelNav';

const ReportForm = () => {
  const { slug } = useParams();
  const [roster, setRoster] = useState(null);
  const [teamName, setTeamName] = useState('');
  const [memberId, setMemberId] = useState('');
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    panelApi
      .roster(slug)
      .then((data) => {
        setTeamName(data.team);
        setRoster(data.members);
      })
      .catch(() => setRoster([]));
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!memberId) {
      setError('Pick your name first');
      return;
    }
    try {
      await panelApi.submitReport({ slug, member_id: Number(memberId), text });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    }
  };

  if (submitted) {
    return (
      <div style={{ ...pageStyle, display: 'flex', flexDirection: 'column' }}>
        <style>{panelGlobalStyle}</style>
        <PanelNav crumb={teamName || slug} />
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CheckCircle2 color={COLORS.green} size={48} />
          <p style={{ marginTop: '16px', color: COLORS.textDim }}>Logged. Nice work.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <style>{panelGlobalStyle}</style>
      <PanelNav crumb={teamName || slug} />
      <div style={{ padding: '60px 24px' }}>
      <div style={{ maxWidth: '480px', margin: '0 auto' }}>
        <div className="f1-checker" style={{ width: '40px', height: '20px', marginBottom: '16px' }} />
        <div className="f1-eyebrow" style={{ marginBottom: '10px' }}>Report</div>
        <h2 className="f1-title" style={{ fontSize: '26px', marginBottom: '4px' }}>
          {teamName || 'Report progress'}
        </h2>
        <p style={{ color: COLORS.textDim, marginBottom: '28px' }}>Quick update — what did you get done?</p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <select value={memberId} onChange={(e) => setMemberId(e.target.value)} style={inputStyle}>
            <option value="">Who are you?</option>
            {(roster || []).map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <textarea
            placeholder="What did you work on?"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            style={inputStyle}
          />
          {error && <p style={{ color: COLORS.danger, fontSize: '13px' }}>{error}</p>}
          <button type="submit" style={buttonPrimaryStyle}>
            Send report
          </button>
        </form>
      </div>
      </div>
    </div>
  );
};

export default ReportForm;
