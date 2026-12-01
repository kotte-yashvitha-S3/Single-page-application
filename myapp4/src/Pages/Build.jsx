import React from 'react';

const BuildItems = [
  {
    num: '01',
    title: 'Everyday life, simplified',
    desc: 'AI-native applications that take the friction out of finding, comparing, deciding and getting things done in fewer steps.',
    tags: ['Intent-aware search', 'Personalised', 'Mobile-first'],
  },
  {
    num: '02',
    title: 'Vendors, empowered',
    desc: 'A digital front door for independent businesses, with intelligent tools that give a neighbourhood shop the reach, insight and automation large enterprises take for granted.',
    tags: ['Digital storefronts', 'AI assistants', 'Demand insight'],
  },
  {
    num: '03',
    title: 'Communities, connected',
    desc: 'Platforms that close the gap between citizens, consumers and local businesses, built on verified identities and earned trust.',
    tags: ['Trusted networks', 'Verified participants', 'Local discovery'],
  },
];

export default function Build() {
  return (
    <section className="section" id="build">
      <div className="section-heading">
        <div>
          <div className="eyebrow">What we build</div>
          <h2>Technology for a more connected everyday.</h2>
        </div>
        <p>
          Our products make everyday tasks simpler and help local businesses reach,
          understand and serve more people.
        </p>
      </div>

      <div className="build-grid">
        {BuildItems.map((card) => (
          <article className="glass-card" key={card.num}>
            <div className="card-top">
              <span>{card.num} / 06</span>
              <span>◌</span>
            </div>
            <div className="chip-icon">{card.num}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <div className="tags">
              {card.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
