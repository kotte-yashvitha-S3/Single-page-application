import React, { useState } from 'react';

export default function Contacts() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section" id="contact">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Contact</div>
          <h2>Let's build something useful.</h2>
        </div>
        <p>
          Have a problem worth solving or want to learn more about S3? Start a conversation with our team.
        </p>
      </div>

      <div className="insight-banner">
        <h3>Connect. Integrate. Transform.</h3>
        <p>Tell us what you're working on and where technology could make a difference.</p>

        {submitted ? (
          <p style={{ color: '#8edcff', marginTop: '20px', fontWeight: 600 }}>
            ✓ Thank you, {formData.name || 'friend'}! Our team will reach out to you shortly.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'grid',
              gap: '14px',
              maxWidth: '540px',
              marginTop: '24px',
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={inputStyle}
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={inputStyle}
            />
            <textarea
              rows="4"
              placeholder="Tell us about your project..."
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={inputStyle}
            />
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '6px' }}>
              <button type="submit" className="button" style={{ cursor: 'pointer' }}>
                Send message <span>↗️</span>
              </button>
              <a className="button secondary" href="mailto:hello@s3datacomsolutions.com">
                Email directly <span>↗️</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: '14px',
  border: '1px solid rgba(141, 190, 255, 0.24)',
  background: 'rgba(6, 19, 41, 0.7)',
  color: '#f4f8ff',
  fontSize: '14px',
  outline: 'none',
};
