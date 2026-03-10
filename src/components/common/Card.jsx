import React from 'react';
import './Card.css';

// Generic card component used across the app
function Card({ title, subtitle, children, footer, className = '' }) {
  return (
    <section className={`card ${className}`}>
      {title && (
        <header className="card-header">
          <div>
            <h2 className="card-title">{title}</h2>
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
        </header>
      )}

      <div className="card-body">{children}</div>

      {footer && <footer className="card-footer">{footer}</footer>}
    </section>
  );
}

export default Card;

