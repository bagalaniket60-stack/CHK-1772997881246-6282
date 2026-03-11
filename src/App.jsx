import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTranslation } from 'react-i18next';

import Header from './components/layout/Header';
import ServiceCards from './components/services/ServiceCards';
import ServiceRequestForm from './components/forms/ServiceRequestForm';
import AnnouncementsPanel from './components/announcements/AnnouncementsPanel';
import RequestsTable from './components/requests/RequestsTable';
import AdminDashboard from './components/admin/AdminDashboard';

import { services } from './data/services';

// Main application component for the Smart Governance Portal
function App() {
  const API_BASE =
    (typeof import.meta !== 'undefined' &&
      import.meta.env &&
      import.meta.env.VITE_API_BASE_URL) ||
    'http://localhost:5000/api';

  // Which top-level view is shown: user dashboard or admin dashboard (no auth screen)
  const [view, setView] = useState('user'); // 'user' | 'admin'

  // Auth state - default allows access without login; API calls may fail without real token
  const [auth, setAuth] = useState({ token: null, user: null });

  // State to hold all requests (table data)
  const [requests, setRequests] = useState([]);

  // State to hold admin announcements
  const [announcements, setAnnouncements] = useState([]);

  // State for selected service (e.g. from clicking on a service card)
  const [selectedServiceId, setSelectedServiceId] = useState('');

  // State for search text from header search bar
  const [searchQuery, setSearchQuery] = useState('');

  const currentUserId = auth.user?.id;
  const isAdmin = auth.user?.role === 'admin';

  const { t } = useTranslation();

  const apiRequestToUi = (r) => {
    const serviceName = r.service || '';
    const serviceId =
      services.find((s) => s.name === serviceName)?.id || r.serviceId || '';

    const statusLower = String(r.status || '').toLowerCase();
    let uiStatus = 'pending';
    if (statusLower === 'in progress' || statusLower === 'in_progress') {
      uiStatus = 'in_progress';
    } else if (statusLower === 'resolved') {
      uiStatus = 'resolved';
    }

    return {
      id: r._id || r.id,
      serviceId,
      location: r.location,
      description: r.description,
      status: uiStatus,
      date: (r.createdAt && String(r.createdAt).slice(0, 10)) || r.date,
      assignedTo: r.assignedWorker || r.assignedTo || '',
      attachmentName: r.image ? r.image.split('/').pop() : null,
      attachmentDataUrl: null
    };
  };

  // Handler when a new request is submitted from the form
  const handleCreateRequest = async ({
    serviceId,
    location,
    description,
    file
  }) => {
    if (!auth.token || !currentUserId) {
      throw new Error('Not authenticated');
    }

    const serviceName =
      services.find((s) => s.id === serviceId)?.name || serviceId;

    const formData = new FormData();
    formData.append('service', serviceName);
    formData.append('location', location);
    formData.append('description', description);
    if (file) {
      formData.append('image', file);
    }

    const res = await fetch(`${API_BASE}/requests`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${auth.token}`
      },
      body: formData
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.message || 'Failed to create request');
    }

    const data = await res.json();
    setRequests((prev) => [apiRequestToUi(data), ...prev]);
    toast.success('Your request has been submitted successfully');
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

  const handleLogout = () => {
    setAuth({ token: null, user: null });
    setRequests([]);
    setAnnouncements([]);
    setView('user');
  };

  const handleUpdateRequest = async (requestId, patch) => {
    // Optimistic UI update
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, ...patch } : r
      )
    );

    if (!auth.token || !isAdmin) {
      return;
    }

    const body = {};
    if (patch.status) {
      const statusLower = String(patch.status).toLowerCase();
      if (statusLower === 'in_progress') {
        body.status = 'In Progress';
      } else if (statusLower === 'resolved') {
        body.status = 'Resolved';
      } else {
        body.status = 'Pending';
      }
    }
    if (typeof patch.assignedTo === 'string') {
      body.assignedWorker = patch.assignedTo;
    }

    try {
      const res = await fetch(`${API_BASE}/admin/requests/${requestId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`
        },
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        throw new Error('Failed to update request status');
      }
      toast.success('Request status updated successfully');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to update request', err);
      toast.error('Failed to update request status');
    }
  };

  const handleCreateAnnouncement = async (data) => {
    if (!auth.token || !isAdmin) {
      throw new Error('Not authenticated as admin');
    }

    const departmentName =
      services.find((s) => s.id === data.department)?.name || data.department;

    const res = await fetch(`${API_BASE}/admin/announcements`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${auth.token}`
      },
      body: JSON.stringify({
        department: departmentName,
        title: data.title,
        message: data.message,
        date: data.date,
        status: data.status
      })
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.message || 'Failed to create announcement');
    }

    const created = await res.json();
    setAnnouncements((prev) => [created, ...prev]);
    toast.success('Announcement published successfully');
  };

  const handleUpdateAnnouncement = (announcementId, patch) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === announcementId ? { ...a, ...patch } : a))
    );
  };

  // Initial load: announcements
  useEffect(() => {
    async function fetchAnnouncements() {
      try {
        const res = await fetch(`${API_BASE}/announcements`);
        if (!res.ok) return;
        const data = await res.json();
        setAnnouncements(data);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to load announcements', err);
      }
    }
    fetchAnnouncements();
  }, [API_BASE]);

  // Load requests for user portal ("My Requests")
  useEffect(() => {
    if (view !== 'user' || !auth.token || !currentUserId) return;

    async function fetchUserRequests() {
      try {
        const res = await fetch(
          `${API_BASE}/requests/user/${currentUserId}`,
          {
            headers: {
              Authorization: `Bearer ${auth.token}`
            }
          }
        );
        if (!res.ok) return;
        const data = await res.json();
        setRequests(data.map(apiRequestToUi));
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to load user requests', err);
      }
    }

    fetchUserRequests();
  }, [API_BASE, view, auth.token, currentUserId]);

  // Load requests for admin portal
  useEffect(() => {
    if (view !== 'admin' || !auth.token || !isAdmin) return;

    async function fetchAdminRequests() {
      try {
        const res = await fetch(`${API_BASE}/admin/requests`, {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        if (!res.ok) return;
        const data = await res.json();
        setRequests(data.map(apiRequestToUi));
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to load admin requests', err);
      }
    }

    fetchAdminRequests();
  }, [API_BASE, view, auth.token, isAdmin]);

  if (view === 'admin') {
    return (
      <>
        <AdminDashboard
          requests={requests}
          services={services}
          onUpdateRequest={handleUpdateRequest}
          announcements={announcements}
          onCreateAnnouncement={handleCreateAnnouncement}
          onUpdateAnnouncement={handleUpdateAnnouncement}
          onLogout={handleLogout}
        />
        <ToastContainer position="top-right" autoClose={3000} />
      </>
    );
  }

  // User dashboard (main portal interface)
  return (
    <>
      <div className="app-root">
        <div className="app-header-row">
          <Header
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          <button
            type="button"
            className="app-admin-link"
            onClick={() => setView('admin')}
            title={t('appAdminDashboardTitle')}
          >
            {t('appAdminDashboard')}
          </button>
      </div>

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
                selectedServiceId={selectedServiceId}
                onSubmit={handleCreateRequest}
              />
            </div>

            <div className="app-column app-column-right">
              <AnnouncementsPanel
                announcements={announcements}
                services={services}
              />
              <RequestsTable requests={filteredRequests} />
            </div>
          </section>
      </main>
    </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
