import React from 'react';
import './ServiceCards.css';
import Card from '../common/Card';

// Section that shows four main service cards
function ServiceCards({ services, onServiceClick }) {
  return (
    <Card
      title="Citizen Services"
      subtitle="Quick access to key municipal services"
      className="service-cards-wrapper"
    >
      <div className="service-cards-grid">
        {services.map((service) => (
          <div
            key={service.id}
            className="service-card"
            style={{ backgroundImage: service.gradient }}
            title={`Report or manage ${service.name}`}
          >
            <div className="service-card-header">
              <span className="service-card-icon">{service.icon || '🛠️'}</span>
              <span className="service-card-tag">Available</span>
            </div>
            <h3 className="service-card-title">{service.name}</h3>
            <p className="service-card-description">
              {service.description ||
                `Access and manage your ${service.name.toLowerCase()} related services.`}
            </p>
            <button
              type="button"
              className="service-card-button"
              onClick={() => onServiceClick(service.name)}
              title={`${service.actionLabel}: ${service.name}`}
            >
              {service.actionLabel} →
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default ServiceCards;

