// Shared visual language for the team panel — matches the main site's
// palette (Space Grotesk, near-black bg, purple accent, subtle glow),
// kept in the same racing-inspired language: bold uppercase type and
// angular clipped-corner cards instead of soft rounded glass.

export const COLORS = {
  bg: '#080808',
  panel: '#121212',
  panelAlt: '#1A1A1A',
  accent: '#A855F7',
  accentHover: '#9333EA',
  accentDim: 'rgba(168,85,247,0.15)',
  accentGlow: 'rgba(168,85,247,0.35)',
  green: '#22c55e',
  greenDim: 'rgba(34,197,94,0.15)',
  danger: '#ef4444',
  dangerDim: 'rgba(239,68,68,0.15)',
  text: '#F0F0F0',
  textDim: '#A0A0A0',
  textFaint: '#666666',
  border: '#222222',
  borderLight: '#333333',
};

export const pageStyle = {
  minHeight: '100vh',
  background: COLORS.bg,
  color: COLORS.text,
  fontFamily: "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif",
};

export const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: `1px solid ${COLORS.border}`,
  padding: '14px 18px',
  color: '#fff',
  outline: 'none',
  fontSize: '15px',
  fontFamily: 'inherit',
  fontWeight: 400,
};

export const buttonPrimaryStyle = {
  width: '100%',
  padding: '16px',
  background: COLORS.accent,
  color: COLORS.bg,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  fontSize: '14px',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%)',
  boxShadow: `0 0 10px ${COLORS.accentDim}`,
  transition: 'all 0.3s ease-in-out',
};

export const panelGlobalStyle = `
  .f1-card {
    background: ${COLORS.panel};
    border: 1px solid ${COLORS.border};
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%);
    overflow: hidden;
    transition: border-color 0.3s ease-in-out;
  }
  .f1-card:hover { border-color: ${COLORS.borderLight}; }
  .f1-row {
    padding: 18px 26px;
    border-bottom: 1px solid ${COLORS.border};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .f1-row:last-child { border-bottom: none; }
  .f1-badge {
    padding: 4px 14px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    clip-path: polygon(6px 0, 100% 0, 100% 100%, 0 100%);
  }
  .f1-btn {
    padding: 10px 20px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 12px;
    cursor: pointer;
    border: none;
    clip-path: polygon(8px 0, 100% 0, 100% 100%, 0 100%);
    transition: all 0.2s ease-in-out;
  }
  .f1-btn:hover { transform: translateY(-1px); filter: brightness(1.1); }
  .f1-btn-primary {
    background: ${COLORS.accent};
    color: ${COLORS.bg};
    box-shadow: 0 0 10px ${COLORS.accentDim};
  }
  .f1-btn-primary:hover {
    background: ${COLORS.accentHover};
    box-shadow: 0 0 18px ${COLORS.accentGlow};
  }
  .f1-tab {
    padding: 10px 2px;
    background: none;
    border: none;
    border-bottom: 3px solid transparent;
    color: ${COLORS.textDim};
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-size: 13px;
    cursor: pointer;
    transition: color 0.2s ease-in-out;
  }
  .f1-tab.active { color: #fff; border-bottom-color: ${COLORS.accent}; }
  .f1-title {
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: -0.01em;
  }
  .f1-eyebrow {
    color: ${COLORS.accent};
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
  }
  input, select, textarea {
    background: rgba(255,255,255,0.04);
    border: 1px solid ${COLORS.border};
    color: #fff;
    padding: 12px 16px;
    outline: none;
    font-family: inherit;
    font-size: 14px;
    transition: border-color 0.2s ease-in-out;
  }
  input:focus, select:focus, textarea:focus { border-color: ${COLORS.accent}; }
  ::placeholder { color: ${COLORS.textFaint}; }
`;
