import React, { useState, useMemo } from 'react';
import './App.css';

import Header from './components/layout/Header';
import ServiceCards from './components/services/ServiceCards';
import ServiceRequestForm from './components/forms/ServiceRequestForm';
import AnnouncementsPanel from './components/announcements/AnnouncementsPanel';
import RequestsTable from './components/requests/RequestsTable';

import { services } from './data/services';
import { initialAnnouncements } from './data/announcements';
import { initialRequests } from './data/requests';

// Main application component for the Smart Governance Portal
function App() {
  // State to hold all requests (table data)
  const [requests, setRequests] = useState(initialRequests);

  // State for selected service (e.g. from clicking on a service card)
  const [selectedService, setSelectedService] = useState('');

  // State for search text from header search bar
  const [searchQuery, setSearchQuery] = useState('');

  // Handler when a new request is submitted from the form
  const handleCreateRequest = (newRequest) => {
    setRequests((prev) => {
      const nextId = prev.length > 0 ? prev[0].id + 1 : 1001;
      const requestWithId = {
        id: nextId,
        status: 'Pending',
        ...newRequest
      };
      // Add new request to top of the list
      return [requestWithId, ...prev];
    });
  };

  // Handler when a service card is clicked
  const handleServiceCardClick = (serviceName) => {
    setSelectedService(serviceName);
    // Scroll to form section for better UX
    const formSection = document.getElementById('service-request-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filtered requests based on header search (by service or location)
  const filteredRequests = useMemo(() => {
    if (!searchQuery.trim()) return requests;
    const lower = searchQuery.toLowerCase();
    return requests.filter(
      (req) =>
        req.service.toLowerCase().includes(lower) ||
        req.location.toLowerCase().includes(lower)
    );
  }, [requests, searchQuery]);

  return (
    <div className="app-root">
      {/* Top header with logo, search, notifications, user */}
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="app-main">
        {/* Left: services and form / Right: announcements and requests */}
        <section className="app-grid">
          <div className="app-column app-column-left">
            <ServiceCards
              services={services}
              onServiceClick={handleServiceCardClick}
            />

            <ServiceRequestForm
              id="service-request-form"
              services={services}
              selectedService={selectedService}
              onSubmit={handleCreateRequest}
            />
          </div>

          <div className="app-column app-column-right">
            <AnnouncementsPanel announcements={initialAnnouncements} />
            <RequestsTable requests={filteredRequests} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
