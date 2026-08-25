// Shared visual language for the team panel: F1.com-inspired —
// near-black background, F1 red accent, bold uppercase condensed type,
// angular clipped-corner cards instead of soft rounded glass.

export const COLORS = {
  bg: '#0a0a0a',
  panel: '#141417',
  panelAlt: '#1c1c20',
  accent: '#E10600',
  accentDim: 'rgba(225,6,0,0.15)',
  green: '#22c55e',
  greenDim: 'rgba(34,197,94,0.15)',
  text: '#ffffff',
  textDim: '#8a8a8f',
  textFaint: '#5a5a60',
  border: 'rgba(255,255,255,0.08)',
};

export const pageStyle = {
  minHeight: '100vh',
  background: COLORS.bg,
  color: COLORS.text,
  fontFamily:
    "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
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
  color: '#fff',
  fontWeight: 900,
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
};

export const panelGlobalStyle = `
  .f1-card {
    background: ${COLORS.panel};
    border: 1px solid ${COLORS.border};
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%);
    overflow: hidden;
  }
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
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    clip-path: polygon(6px 0, 100% 0, 100% 100%, 0 100%);
  }
  .f1-btn {
    padding: 10px 20px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 12px;
    cursor: pointer;
    border: none;
    clip-path: polygon(8px 0, 100% 0, 100% 100%, 0 100%);
    transition: filter 0.15s ease;
  }
  .f1-btn:hover { filter: brightness(1.2); }
  .f1-btn-primary { background: ${COLORS.accent}; color: #fff; }
  .f1-tab {
    padding: 10px 2px;
    background: none;
    border: none;
    border-bottom: 3px solid transparent;
    color: ${COLORS.textDim};
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-size: 13px;
    cursor: pointer;
  }
  .f1-tab.active { color: #fff; border-bottom-color: ${COLORS.accent}; }
  .f1-title {
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: -0.01em;
  }
  .f1-eyebrow {
    color: ${COLORS.textDim};
    font-size: 12px;
    font-weight: 900;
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
  }
  input:focus, select:focus, textarea:focus { border-color: ${COLORS.accent}; }
  ::placeholder { color: ${COLORS.textFaint}; }
`;
