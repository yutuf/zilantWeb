import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flag, ArrowRight } from 'lucide-react';
import { panelApi, saveSession } from './panelApi';
import { COLORS, pageStyle, inputStyle, buttonPrimaryStyle, panelGlobalStyle } from './theme';
import PanelNav from './PanelNav';

const CreateTeam = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { team, token } = await panelApi.createTeam({ name, slug, password });
      saveSession(team, token);
      navigate(`/t/${team.slug}/admin`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ ...pageStyle, display: 'flex', flexDirection: 'column' }}>
      <style>{panelGlobalStyle}</style>
      <PanelNav />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ maxWidth: '440px', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div className="f1-checker" style={{ width: '48px', height: '24px', margin: '0 auto 20px' }} />
          <div
            style={{
              width: '64px',
              height: '64px',
              background: COLORS.accentDim,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              border: `1px solid ${COLORS.accent}`,
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 12px 100%)',
            }}
          >
            <Flag color={COLORS.accent} size={26} />
          </div>
          <div className="f1-eyebrow" style={{ marginBottom: '10px' }}>New team</div>
          <h2 className="f1-title" style={{ fontSize: '26px', marginBottom: '8px' }}>
            Start your panel
          </h2>
          <p style={{ color: COLORS.textDim, fontSize: '14px' }}>
            Applications, task ladder, and reports — for any student team.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input
            placeholder="Team name (e.g. Zilant Robotics)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            placeholder="Team URL (leave blank to auto-generate)"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Admin password (min 6 characters)"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />
          {error && <p style={{ color: COLORS.danger, fontSize: '13px' }}>{error}</p>}
          <button type="submit" disabled={loading} style={buttonPrimaryStyle}>
            {loading ? 'Creating...' : 'Create panel'} <ArrowRight size={18} />
          </button>
        </form>
      </div>
      </div>
    </div>
  );
};

export default CreateTeam;
