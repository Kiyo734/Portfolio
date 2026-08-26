import React from 'react';
import { GithubIcon } from './icons';

export default function Footer() {
  return (
    <footer id="footer" className="section bg-alt" style={{ padding: '4rem 2rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <div className="social-links" style={{ display: 'flex', gap: '2rem' }}>
          <a href="https://linkedin.com/in/piyush-shukla-021304257" target="_blank" rel="noopener noreferrer" aria-label="View LinkedIn Profile" className="footer-icon-link">
            <span className="tooltip">View LinkedIn Profile</span>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a href="https://github.com/Kiyo734" target="_blank" rel="noopener noreferrer" aria-label="View GitHub Profile" className="footer-icon-link">
            <span className="tooltip">View GitHub Profile</span>
            <GithubIcon />
          </a>
          <a href="https://www.overleaf.com/read/tdgnmgmnzzfz#7a782b" target="_blank" rel="noopener noreferrer" aria-label="View Resume on Overleaf" className="footer-icon-link">
            <span className="tooltip">View Resume on Overleaf</span>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2c0 0-4.5 0-9 4.5S2 16.5 2 22c5.5 0 11-1.5 15.5-6S22 2 22 2z"></path>
              <line x1="2" y1="22" x2="13" y2="11"></line>
            </svg>
          </a>
          <a href="mailto:shuklapiyush157@gmail.com" aria-label="Send Email" className="footer-icon-link">
            <span className="tooltip">Send Email</span>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </a>
        </div>
        <div className="copyright" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          &copy; 2026 Piyush Shukla
        </div>
      </div>
    </footer>
  );
}
