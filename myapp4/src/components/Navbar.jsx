import React from 'react';

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="S33 Datacom Solutions home">
        <span className="brand-mark">S33</span>
        <span>
          <span className="brand-name">S33 DATACOM SOLUTIONS</span>
          <span className="brand-tag">CONNECT • INTEGRATE • TRANSFORM</span>
        </span>
      </a>

      <button
        className="menu-toggle"
        id="menuToggle"
        aria-label="Toggle navigation"
        aria-expanded="false"
      >
        ☰
      </button>

      <nav id="mainNav" aria-label="Main navigation">
        <a href="#home" className="active">Home</a>
        <a href="#build">What we build</a>
        <a href="#process">How we build</a>
        <a href="#solutions">Solutions</a>
        <a href="#insights">Insights</a>
        <a href="#careers">Careers</a>
        <a href="#contacts">Contacts</a>
      </nav>
    </header>
  );
}