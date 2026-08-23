import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', message: 'Sending...' });

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ state: 'success', message: 'Message sent successfully! Thanks for reaching out.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ state: 'error', message: data.error || 'Failed to send message. Please try again.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ state: 'error', message: 'Network error. Please try again later.' });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Contact</h2>
        <p className="contact-desc">Let's build something together.</p>
        
        {status.state === 'success' ? (
          <div className="contact-success" style={{ padding: '1rem', backgroundColor: 'rgba(46, 204, 113, 0.1)', color: '#2ecc71', border: '1px solid rgba(46, 204, 113, 0.3)', borderRadius: '4px', marginBottom: '1rem' }}>
            {status.message}
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            {status.state === 'error' && (
              <div className="contact-error" style={{ padding: '1rem', backgroundColor: 'rgba(200, 30, 30, 0.1)', color: 'var(--accent-light)', border: '1px solid rgba(200, 30, 30, 0.3)', borderRadius: '4px', marginBottom: '1rem' }}>
                {status.message}
              </div>
            )}
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required placeholder="Your Name" value={formData.name} onChange={handleChange} disabled={status.state === 'loading'} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required placeholder="you@example.com" value={formData.email} onChange={handleChange} disabled={status.state === 'loading'} />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows="5" placeholder="How can I help you?" value={formData.message} onChange={handleChange} disabled={status.state === 'loading'}></textarea>
            </div>
            <button type="submit" className="submit-btn" disabled={status.state === 'loading'}>
              {status.state === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
