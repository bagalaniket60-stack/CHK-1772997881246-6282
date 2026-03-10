import React, { useState, useEffect } from 'react';
import './ServiceRequestForm.css';
import Card from '../common/Card';

// Form for creating a new service request
function ServiceRequestForm({
  t,
  id,
  services,
  selectedServiceId,
  onSubmit
}) {
  // Local form state
  const [serviceId, setServiceId] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentDataUrl, setAttachmentDataUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUsingLocation, setIsUsingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  // Whenever user clicks a service card, pre-select it in the dropdown
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  // Reset all fields after successful submit
  const resetForm = () => {
    setLocation('');
    setDescription('');
    setAttachmentName('');
    setAttachmentDataUrl('');
  };

  // Simple client-side validation
  const isValid = serviceId && location.trim() && description.trim();

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported in this browser.');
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
        setLocationError(err.message || 'Unable to fetch current location.');
        setIsUsingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    setIsSubmitting(true);

    // Simulate async call (e.g. API request)
    setTimeout(() => {
      onSubmit({
        serviceId,
        location: location.trim(),
        description: description.trim(),
        attachmentName: attachmentName || null,
        attachmentDataUrl: attachmentDataUrl || null
      });
      resetForm();
      setIsSubmitting(false);
    }, 400);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        setAttachmentDataUrl(result);
      };
      reader.readAsDataURL(file);
    } else {
      setAttachmentName('');
      setAttachmentDataUrl('');
    }
  };

  return (
    <Card
      title={t('newRequestTitle')}
      subtitle={t('newRequestSubtitle')}
      className="service-form-card"
    >
      <form id={id} className="service-form" onSubmit={handleSubmit}>
        {/* Service dropdown */}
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

        {/* Location (GPS only) */}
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
              title="Use your current GPS location"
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

        {/* File upload */}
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

        {/* Description textarea */}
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

        {/* Submit button */}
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

