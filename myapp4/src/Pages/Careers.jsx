import React from 'react';

export default function Careers() {
  return (
    <section className="section" id="careers">
      <div className="careers">
        <div>
          <div className="eyebrow">Careers at S3</div>
          <h2>
            Don't just start a career.
            <br />
            Build what's next. With us.
          </h2>
          <p>
            At S3 Datacom, you'll build AI-native platforms that people across industries use
            every day, with a team that invests in your growth from day one.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <a className="button" href="#contact">
            View open positions <span>↗️</span>
          </a>
          <a className="button secondary" href="#contact">
            Training programme <span>↗️</span>
          </a>
        </div>
      </div>
    </section>
  );
}
