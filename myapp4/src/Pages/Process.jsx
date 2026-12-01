import React, { useState } from 'react';

const stages = [
  {
    title: 'Listen',
    text: 'We spend time with people and understand the real problems behind their everyday routines.',
  },
  {
    title: 'Imagine',
    text: 'We explore ideas, map the experience and shape a clear product direction with the people who will use it.',
  },
  {
    title: 'Build',
    text: 'We turn the strongest ideas into useful, secure and thoughtful digital products through focused iteration.',
  },
  {
    title: 'Prove',
    text: 'We pilot with real users and real vendors, and measure whether everyday life actually got simpler.',
  },
  {
    title: 'Launch',
    text: 'We release with care, support the people using the product and make adoption straightforward.',
  },
  {
    title: 'Evolve',
    text: 'We learn from usage and feedback, then continuously improve the product as needs change.',
  },
];

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(3); // Defaults to "04 Prove"
  const stageNum = String(activeIndex + 1).padStart(2, '0');
  const currentStage = stages[activeIndex];

  return (
    <section className="section" id="process">
      <div className="process">
        <div className="process-visual">
          <div className="ring"></div>
          <div className="ring"></div>
          <div className="ring"></div>
          <div className="big-number">{stageNum}</div>
        </div>

        <div>
          <div className="eyebrow">How we build</div>
          <h2
            style={{
              fontSize: 'clamp(36px, 4.6vw, 64px)',
              lineHeight: 1.02,
              letterSpacing: '-0.055em',
              margin: '15px 0 20px',
            }}
          >
            From a real problem to a product people use.
          </h2>
          <p className="lead">
            Every S3 product follows the same path. The dial turns one notch at a time, and
            nothing moves forward until the people it's built for say it works.
          </p>

          <div className="steps">
            {stages.map((stage, idx) => (
              <button
                key={stage.title}
                type="button"
                className={`step-tab ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {String(idx + 1).padStart(2, '0')} {stage.title}
              </button>
            ))}
          </div>

          <div className="step-panel" aria-live="polite">
            <small>STAGE {stageNum} / 06</small>
            <h3>{currentStage.title}</h3>
            <p>{currentStage.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
