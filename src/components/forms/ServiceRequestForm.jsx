import React, { useState, useEffect } from 'react';
import './ServiceRequestForm.css';
import Card from '../common/Card';

// Form for creating a new service request
function ServiceRequestForm({ id, services, selectedService, onSubmit }) {
  // Local form state
  const [serviceValue, setServiceValue] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUsingLocation, setIsUsingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  // Whenever user clicks a service card, pre-select it in the dropdown
  useEffect(() => {
    if (selectedService) {
      setServiceValue(selectedService);
    }
  }, [selectedService]);

  // Reset all fields after successful submit
  const resetForm = () => {
    setLocation('');
    setDescription('');
    setAttachmentName('');
  };

  // Simple client-side validation
  const isValid = serviceValue && location.trim() && description.trim();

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
        service: serviceValue,
        location: location.trim(),
        description: description.trim(),
        attachmentName: attachmentName || null
      });
      resetForm();
      setIsSubmitting(false);
    }, 400);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    } else {
      setAttachmentName('');
    }
  };

  return (
    <Card
      title="New Service Request"
      subtitle="Submit a request for your municipal service needs"
      className="service-form-card"
    >
      <form id={id} className="service-form" onSubmit={handleSubmit}>
        {/* Service dropdown */}
        <div className="form-field">
          <label className="form-label" htmlFor="service">
            Service
          </label>
          <select
            id="service"
            className="form-input"
            value={serviceValue}
            onChange={(e) => setServiceValue(e.target.value)}
            title="Select a service"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </div>

        {/* Location (GPS only) */}
        <div className="form-field">
          <label className="form-label" htmlFor="location">
            Location
          </label>
          <div className="location-row">
            <input
              id="location"
              type="text"
              className="form-input location-input"
              placeholder="Use the button to detect your current GPS location"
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
              {isUsingLocation ? 'Detecting…' : 'Use current location'}
            </button>
          </div>
          {locationError && (
            <p className="field-hint field-hint-error">{locationError}</p>
          )}
          {!locationError && (
            <p className="field-hint">
              You can type an address or use your current GPS location.
            </p>
          )}
        </div>

        {/* File upload */}
        <div className="form-field">
          <label className="form-label">Upload image (optional)</label>
          <div className="file-input-wrapper">
            <label
              className="file-input-label"
              title="Upload an optional image file"
            >
              <span>Choose file</span>
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </label>
            <span className="file-input-name">
              {attachmentName || 'No file selected'}
            </span>
          </div>
        </div>

        {/* Description textarea */}
        <div className="form-field">
          <label className="form-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            className="form-input form-textarea"
            rows={4}
            placeholder="Describe the issue or request in detail..."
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
            title="Submit this service request"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
          <span className="form-hint">
            Your request will be assigned a tracking ID after submission.
          </span>
        </div>
      </form>
    </Card>
  );
}

export default ServiceRequestForm;

