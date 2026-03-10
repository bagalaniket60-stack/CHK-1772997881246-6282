import React from 'react';
import './ServiceCards.css';
import Card from '../common/Card';

// Section that shows four main service cards
function ServiceCards({ t, services, onServiceClick }) {
  return (
    <Card
      title={t('citizenServicesTitle')}
      subtitle={t('citizenServicesSubtitle')}
      className="service-cards-wrapper"
    >
      <div className="service-cards-grid">
        {services.map((service) => (
          (() => {
            const name = t(`services.${service.id}.name`) || service.name;
            const description =
              t(`services.${service.id}.description`) || service.description;
            const actionLabel =
              t(`services.${service.id}.actionLabel`) || service.actionLabel;

            return (
          <div
            key={service.id}
            className="service-card"
            style={{ backgroundImage: service.gradient }}
            title={`Click to report or manage ${name}`}
          >
            <div className="service-card-header">
              <span className="service-card-icon">{service.icon || '🛠️'}</span>
              <span className="service-card-tag">Available</span>
            </div>
            <h3 className="service-card-title">{name}</h3>
            <p className="service-card-description">
              {description ||
                `Access and manage your ${name.toLowerCase()} related services.`}
            </p>
            <button
              type="button"
              className="service-card-button"
              onClick={() => onServiceClick(service.id)}
              title={`Click to report or manage ${name}`}
            >
              {actionLabel} →
            </button>
          </div>
            );
          })()
        ))}
      </div>
    </Card>
  );
}

export default ServiceCards;

