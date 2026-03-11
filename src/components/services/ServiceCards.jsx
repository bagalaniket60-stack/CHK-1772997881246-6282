import React from 'react';
import { useTranslation } from 'react-i18next';
import './ServiceCards.css';
import Card from '../common/Card';

function ServiceCards({ services, onServiceClick }) {
  const { t } = useTranslation();

  return (
    <Card
      title={t('citizenServicesTitle')}
      subtitle={t('citizenServicesSubtitle')}
      className="service-cards-wrapper"
    >
      <div className="service-cards-grid">
        {services.map((service) => {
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
              title={t('serviceCardClickToManage', { name })}
            >
              <div className="service-card-header">
                <span className="service-card-icon">{service.icon || '🛠️'}</span>
                <span className="service-card-tag">{t('serviceCardAvailable')}</span>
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
                title={t('serviceCardClickToManage', { name })}
              >
                {actionLabel} →
              </button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default ServiceCards;
