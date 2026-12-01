import React from 'react';

export default function Home() {
  return (
    <section className="section hero" id="home">
      <div>
        <div className="eyebrow">Technology. With people at its center.</div>
        <h1>
          Technology that brings <span>people</span> and business closer.
        </h1>
        <p className="lead">
          We build AI-driven applications that simplify everyday life for citizens and give
          independent businesses the digital strength once reserved for large enterprises.
        </p>
        <div className="hero-actions">
          <a className="button" href="#build">
            See what we build <span>↗️</span>
          </a>
          <a className="button secondary" href="#process">
            How we build <span>↓</span>
          </a>
        </div>
      </div>

      <div className="hero-art" aria-label="Abstract animated network illustration">
        <div className="orbit">
          <i className="orbit-dot"></i>
        </div>
        <div className="orbit">
          <i className="orbit-dot"></i>
        </div>
        <div className="orbit"></div>
        <div className="core">
          <span>S3</span>
        </div>
        <div className="art-caption">INTELLIGENCE · CONNECTIVITY · TRUST</div>
      </div>
    </section>
  );
}
