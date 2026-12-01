import React from 'react';

const services = [
  {
    num: '01',
    title: 'Commerce & local discovery',
    desc: 'Make it easier for people to discover trusted services and for local vendors to be found.',
  },
  {
    num: '02',
    title: 'AI-powered experiences',
    desc: 'Helpful, intent-aware digital experiences designed around real human needs.',
  },
  {
    num: '03',
    title: 'Connected communities',
    desc: 'Digital platforms that bring citizens, consumers and businesses closer together.',
  },
  {
    num: '04',
    title: 'Business intelligence',
    desc: 'Practical insights and intelligent automation that help businesses make better decisions.',
  },
];

export default function Services() {
  return (
    <section className="section" id="solutions">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Solutions &amp; Services</div>
          <h2>We don't add AI to industries. We rebuild them around it.</h2>
        </div>
        <p>
          From the farm to the front door, from a family's savings to a city's services, we bring
          intelligence into the systems people depend on.
        </p>
      </div>

      <div className="solutions-grid">
        {services.map((service) => (
          <article className="solution" key={service.num}>
            <div className="num">{service.num}</div>
            <div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
