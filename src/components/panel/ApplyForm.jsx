import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { panelApi } from './panelApi';
import { COLORS, pageStyle, inputStyle, buttonPrimaryStyle, panelGlobalStyle } from './theme';
import PanelNav from './PanelNav';

const Centered = ({ children }) => (
  <div style={{ ...pageStyle, display: 'flex', flexDirection: 'column' }}>
    <style>{panelGlobalStyle}</style>
    <PanelNav />
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      {children}
    </div>
  </div>
);

const ApplyForm = () => {
  const { slug } = useParams();
  const [teamName, setTeamName] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    grade: '',
    contact: '',
    why: '',
    experience: '',
    availability: '',
  });

  useEffect(() => {
    panelApi
      .checkTeam(slug)
      .then((data) => setTeamName(data.name))
      .catch(() => setNotFound(true));
  }, [slug]);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await panelApi.apply({ slug, ...form });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    }
  };

  if (notFound) {
    return (
      <Centered>
        <p style={{ color: COLORS.textDim }}>No team found at this link. Double check the URL.</p>
      </Centered>
    );
  }

  if (submitted) {
    return (
      <Centered>
        <CheckCircle2 color={COLORS.green} size={48} />
        <h2 className="f1-title" style={{ fontSize: '22px', margin: '16px 0 8px' }}>
          You're in the queue
        </h2>
        <p style={{ color: COLORS.textDim }}>{teamName} will reach out with next steps.</p>
      </Centered>
    );
  }

  return (
    <div style={pageStyle}>
      <style>{panelGlobalStyle}</style>
      <PanelNav crumb={teamName || slug} />
      <div style={{ padding: '60px 24px' }}>
      <div style={{ maxWidth: '520px', margin: '0 auto' }}>
        <div className="f1-checker" style={{ width: '40px', height: '20px', marginBottom: '16px' }} />
        <div className="f1-eyebrow" style={{ marginBottom: '10px' }}>Apply</div>
        <h2 className="f1-title" style={{ fontSize: '28px', marginBottom: '4px' }}>
          {teamName || 'Loading...'}
        </h2>
        <p style={{ color: COLORS.textDim, marginBottom: '32px' }}>
          Everyone gets a task ladder to climb — no one's cut at the door.
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input placeholder="Full name" value={form.name} onChange={update('name')} required style={inputStyle} />
          <input placeholder="Grade / class" value={form.grade} onChange={update('grade')} style={inputStyle} />
          <input
            placeholder="Email or phone"
            value={form.contact}
            onChange={update('contact')}
            required
            style={inputStyle}
          />
          <textarea
            placeholder="Why do you want in?"
            rows={3}
            value={form.why}
            onChange={update('why')}
            style={inputStyle}
          />
          <textarea
            placeholder="Any relevant experience?"
            rows={2}
            value={form.experience}
            onChange={update('experience')}
            style={inputStyle}
          />
          <input
            placeholder="Weekly availability"
            value={form.availability}
            onChange={update('availability')}
            style={inputStyle}
          />
          {error && <p style={{ color: COLORS.danger, fontSize: '13px' }}>{error}</p>}
          <button type="submit" style={buttonPrimaryStyle}>
            Submit application
          </button>
        </form>
      </div>
      </div>
    </div>
  );
};

export default ApplyForm;
