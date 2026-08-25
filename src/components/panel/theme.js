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
  color: COLORS.text,
  fontFamily: "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif",
  backgroundColor: COLORS.bg,
  backgroundImage: `
    radial-gradient(ellipse 900px 520px at 10% -10%, rgba(168,85,247,0.18), transparent 60%),
    radial-gradient(ellipse 700px 500px at 105% 15%, rgba(168,85,247,0.09), transparent 55%),
    repeating-linear-gradient(115deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 64px)
  `,
  backgroundAttachment: 'fixed, fixed, fixed',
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

  .f1-checker {
    background-image:
      linear-gradient(45deg, rgba(240,240,240,0.9) 25%, transparent 25%, transparent 75%, rgba(240,240,240,0.9) 75%),
      linear-gradient(45deg, rgba(240,240,240,0.9) 25%, transparent 25%, transparent 75%, rgba(240,240,240,0.9) 75%);
    background-size: 12px 12px;
    background-position: 0 0, 6px 6px;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 6px 100%);
  }

  .f1-stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 14px;
    margin-bottom: 28px;
  }
  .f1-stat {
    background: ${COLORS.panel};
    border: 1px solid ${COLORS.border};
    border-top: 2px solid ${COLORS.accent};
    padding: 18px 22px;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 12px 100%);
  }
  .f1-stat-value {
    font-size: 30px;
    font-weight: 800;
    color: #fff;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .f1-stat-label {
    font-size: 11px;
    color: ${COLORS.textDim};
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-top: 6px;
  }

  .f1-kanban {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    align-items: start;
  }
  @media (max-width: 860px) {
    .f1-kanban { grid-template-columns: 1fr; }
  }
  .f1-kanban-col-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 4px 14px;
    border-bottom: 2px solid ${COLORS.borderLight};
    margin-bottom: 12px;
  }
  .f1-kanban-count {
    background: ${COLORS.panelAlt};
    color: ${COLORS.textDim};
    font-size: 11px;
    font-weight: 700;
    padding: 2px 9px;
    border-radius: 2px;
  }
  .f1-kanban-card {
    background: ${COLORS.panel};
    border: 1px solid ${COLORS.border};
    border-left: 3px solid ${COLORS.accent};
    padding: 14px 16px;
    margin-bottom: 10px;
  }
  .f1-kanban-card.done { border-left-color: ${COLORS.green}; opacity: 0.75; }
  .f1-kanban-card.open { border-left-color: ${COLORS.textFaint}; }
`;
