import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PanelNav = ({ crumb }) => (
  <div className="f1-nav">
    <Link to="/" className="f1-nav-back">
      <ArrowLeft size={14} /> Zilant Team
    </Link>
    {crumb && <span className="f1-nav-crumb">{crumb}</span>}
  </div>
);

export default PanelNav;
