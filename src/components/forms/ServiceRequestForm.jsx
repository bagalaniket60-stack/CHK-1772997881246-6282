import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './ServiceRequestForm.css';
import Card from '../common/Card';

function ServiceRequestForm({
  id,
  services,
  selectedServiceId,
  onSubmit
}) {
  const { t } = useTranslation();
  const [serviceId, setServiceId] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentFile, setAttachmentFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUsingLocation, setIsUsingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  const resetForm = () => {
    setLocation('');
    setDescription('');
    setAttachmentName('');
    setAttachmentFile(null);
  };

  const isValid = serviceId && location.trim() && description.trim();

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(t('formGeolocationError'));
      return;
    }

    setIsUsingLocation(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const formatted = `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(
          5
        )}`;
        setLocation(formatted);
        setIsUsingLocation(false);
      },
      (err) => {
        setLocationError(err.message || t('formLocationFetchError'));
        setIsUsingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;

    setIsSubmitting(true);

    try {
      await onSubmit({
        serviceId,
        location: location.trim(),
        description: description.trim(),
        file: attachmentFile || null
      });
      resetForm();
    } catch (err) {
      console.error('Failed to submit request', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
      setAttachmentFile(file);
    } else {
      setAttachmentName('');
      setAttachmentFile(null);
    }
  };

  return (
    <Card
      title={t('newRequestTitle')}
      subtitle={t('newRequestSubtitle')}
      className="service-form-card"
    >
      <form id={id} className="service-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label className="form-label" htmlFor="service">
            {t('formServiceLabel')}
          </label>
          <select
            id="service"
            className="form-input"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            title={t('formServicePlaceholder')}
          >
            <option value="">{t('formServicePlaceholder')}</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {t(`services.${service.id}.name`) || service.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="location">
            {t('formLocationLabel')}
          </label>
          <div className="location-row">
            <input
              id="location"
              type="text"
              className="form-input location-input"
              placeholder={t('formLocationPlaceholder')}
              value={location}
              readOnly
            />
            <button
              type="button"
              className="location-gps-button"
              onClick={handleUseCurrentLocation}
              disabled={isUsingLocation}
              title={t('formUseCurrentLocation')}
            >
              {isUsingLocation
                ? t('formDetectingLocation')
                : t('formUseCurrentLocation')}
            </button>
          </div>
          {locationError && (
            <p className="field-hint field-hint-error">{locationError}</p>
          )}
          {!locationError && (
            <p className="field-hint">{t('formLocationHint')}</p>
          )}
        </div>

        <div className="form-field">
          <label className="form-label">{t('formUploadLabel')}</label>
          <div className="file-input-wrapper">
            <label
              className="file-input-label"
              title={t('formUploadTooltip')}
            >
              <span>{t('formChooseFile')}</span>
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </label>
            <span className="file-input-name">
              {attachmentName || t('formNoFileSelected')}
            </span>
          </div>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="description">
            {t('formDescriptionLabel')}
          </label>
          <textarea
            id="description"
            className="form-input form-textarea"
            rows={4}
            placeholder={t('formDescriptionPlaceholder')}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="form-submit-button"
            disabled={!isValid || isSubmitting}
            title={t('formSubmitTooltip')}
          >
            {isSubmitting ? t('formSubmitting') : t('formSubmit')}
          </button>
          <span className="form-hint">
            {t('formTrackingHint')}
          </span>
        </div>
      </form>
    </Card>
  );
}

export default ServiceRequestForm;
