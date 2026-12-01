import React from 'react';

const pillars = [
  {
    num: '01',
    title: 'Human-Centered AI',
    desc: 'We design intelligence that adapts to everyday human habits rather than forcing people to learn complex systems.',
  },
  {
    num: '02',
    title: 'Enterprise Power for Local Business',
    desc: 'Independent vendors and neighborhood shops deserve the same speed, reach, and automation as global enterprises.',
  },
  {
    num: '03',
    title: 'Trust & Verified Ecosystems',
    desc: 'Every platform we build prioritizes verified participants, transparent data, and long-term community reliability.',
  },
];

export default function About() {
  return (
    <section className="section" id="About">
      <div className="section-heading">
        <div>
          <div className="eyebrow">About S3 Datacom</div>
          <h2>Engineering practical intelligence for real communities.</h2>
        </div>
        <p>
          S3 Datacom Solutions bridges the digital divide—combining modern AI, seamless integration,
          and human-first design to connect citizens and local businesses.
        </p>
      </div>

      <div className="build-grid">
        {pillars.map((item) => (
          <article className="glass-card" key={item.num}>
            <div className="card-top">
              <span>PILLAR {item.num}</span>
              <span>✦</span>
            </div>
            <div className="chip-icon">{item.num}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
