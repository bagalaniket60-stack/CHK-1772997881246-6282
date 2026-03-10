import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

import Header from './components/layout/Header';
import ServiceCards from './components/services/ServiceCards';
import ServiceRequestForm from './components/forms/ServiceRequestForm';
import AnnouncementsPanel from './components/announcements/AnnouncementsPanel';
import RequestsTable from './components/requests/RequestsTable';
import AuthPage from './components/auth/AuthPage';
import AdminDashboard from './components/admin/AdminDashboard';

import { services } from './data/services';
import { LANGUAGES, translations } from './i18n/translations';
import { loadRequests, saveRequests } from './data/requestsStore';
import { loadAnnouncements, saveAnnouncements } from './data/announcementsStore';

// Main application component for the Smart Governance Portal
function App() {
  // Which top-level view is shown: auth screen, user dashboard, or admin dashboard
  const [view, setView] = useState('auth'); // 'auth' | 'user' | 'admin'

  // Language selection for the full interface
  const [language, setLanguage] = useState('en');

  // State to hold all requests (table data)
  const [requests, setRequests] = useState(() => loadRequests());

  // State to hold admin announcements
  const [announcements, setAnnouncements] = useState(() =>
    loadAnnouncements()
  );

  // State for selected service (e.g. from clicking on a service card)
  const [selectedServiceId, setSelectedServiceId] = useState('');

  // State for search text from header search bar
  const [searchQuery, setSearchQuery] = useState('');

  // Translate helper
  const t = useMemo(() => {
    const dict = translations[language] || translations.en;
    return (key, ...args) => {
      const value = key
        .split('.')
        .reduce((acc, part) => (acc ? acc[part] : undefined), dict);
      if (typeof value === 'function') return value(...args);
      return value ?? key;
    };
  }, [language]);

  // Handler when a new request is submitted from the form
  const handleCreateRequest = (newRequest) => {
    setRequests((prev) => {
      const maxNum = prev.reduce((acc, r) => {
        const match = String(r.id || '').match(/^REQ(\d+)$/);
        const n = match ? Number(match[1]) : 0;
        return Number.isFinite(n) ? Math.max(acc, n) : acc;
      }, 1022);
      const nextId = `REQ${maxNum + 1}`;
      const today = new Date().toISOString().slice(0, 10);
      const requestWithId = {
        id: nextId,
        status: 'pending',
        date: today,
        assignedTo: '',
        ...newRequest
      };
      // Add new request to top of the list
      return [requestWithId, ...prev];
    });
  };

  // Handler when a service card is clicked
  const handleServiceCardClick = (serviceId) => {
    setSelectedServiceId(serviceId);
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
        (t(`services.${req.serviceId}.name`) || '')
          .toLowerCase()
          .includes(lower) ||
        req.location.toLowerCase().includes(lower)
    );
  }, [requests, searchQuery, t]);

  const handleAuthSuccess = ({ portal }) => {
    if (portal === 'admin') {
      setView('admin');
    } else {
      setView('user');
    }
  };

  const handleLogout = () => {
    setView('auth');
  };

  useEffect(() => {
    saveRequests(requests);
  }, [requests]);

  const handleUpdateRequest = (requestId, patch) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, ...patch } : r))
    );
  };

  useEffect(() => {
    saveAnnouncements(announcements);
  }, [announcements]);

  const handleCreateAnnouncement = (data) => {
    setAnnouncements((prev) => {
      const maxNum = prev.reduce((acc, a) => {
        const match = String(a.id || '').match(/^ANN(\d+)$/);
        const n = match ? Number(match[1]) : 0;
        return Number.isFinite(n) ? Math.max(acc, n) : acc;
      }, 100);
      const nextId = `ANN${maxNum + 1}`;
      const ann = {
        id: nextId,
        ...data
      };
      return [ann, ...prev];
    });
  };

  const handleUpdateAnnouncement = (announcementId, patch) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === announcementId ? { ...a, ...patch } : a))
    );
  };

  if (view === 'auth') {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  if (view === 'admin') {
    return (
      <AdminDashboard
        requests={requests}
        services={services}
        onUpdateRequest={handleUpdateRequest}
        announcements={announcements}
        onCreateAnnouncement={handleCreateAnnouncement}
        onUpdateAnnouncement={handleUpdateAnnouncement}
        onLogout={handleLogout}
      />
    );
  }

  // User dashboard (existing Smart Governance Portal interface)
  return (
    <div className="app-root">
      {/* Top header with logo, search, notifications, user */}
      <Header
        t={t}
        languages={LANGUAGES}
        language={language}
        onLanguageChange={setLanguage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="app-main">
        {/* Left: services and form / Right: announcements and requests */}
        <section className="app-grid">
          <div className="app-column app-column-left">
            <ServiceCards
              t={t}
              services={services}
              onServiceClick={handleServiceCardClick}
            />

            <ServiceRequestForm
              t={t}
              id="service-request-form"
              services={services}
              selectedServiceId={selectedServiceId}
              onSubmit={handleCreateRequest}
            />
          </div>

          <div className="app-column app-column-right">
            <AnnouncementsPanel
              t={t}
              announcements={announcements}
              services={services}
            />
            <RequestsTable t={t} requests={filteredRequests} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
