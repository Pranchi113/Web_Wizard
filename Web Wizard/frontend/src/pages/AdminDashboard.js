import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI, registrationsAPI } from '../services/api';
import { useAuth } from '../utils/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [myEvents, setMyEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('events');

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchMyEvents();
    }
  }, [user]);

  const fetchMyEvents = async () => {
    try {
      const response = await eventsAPI.getMyEvents();
      setMyEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEventParticipants = async (eventId) => {
    try {
      const response = await registrationsAPI.getEventParticipants(eventId);
      setParticipants(response.data);
      setSelectedEvent(myEvents.find(event => event._id === eventId));
    } catch (error) {
      console.error('Error fetching participants:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getCapacityPercentage = (registered, capacity) => {
    return Math.round((registered / capacity) * 100);
  };

  const getCapacityColor = (percentage) => {
    if (percentage >= 90) return '#dc3545';
    if (percentage >= 70) return '#ffc107';
    return '#28a745';
  };

  const handleDeleteEvent = async (eventId, eventTitle) => {
    if (window.confirm(`Are you sure you want to delete "${eventTitle}"? This action cannot be undone and will remove all registrations associated with this event.`)) {
      try {
        await eventsAPI.delete(eventId);
        // Remove the event from the local state
        setMyEvents(myEvents.filter(event => event._id !== eventId));
        // Show success message
        alert(`Event "${eventTitle}" has been deleted successfully.`);
      } catch (error) {
        console.error('Error deleting event:', error);
        alert('Failed to delete event. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '40px 0', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>You must be an administrator to access this dashboard.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '30px',
          borderRadius: '15px',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          <h1 style={{ margin: '0 0 10px 0' }}>Admin Dashboard</h1>
          <p style={{ opacity: 0.9, fontSize: '18px' }}>Welcome back, {user.name}!</p>
        </div>

        {/* Statistics Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px', 
          marginBottom: '30px' 
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📅</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '5px' }}>
              {myEvents.length}
            </div>
            <div style={{ opacity: 0.9, fontSize: '14px' }}>Total Events</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(40, 167, 69, 0.3)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>👥</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '5px' }}>
              {myEvents.reduce((total, event) => total + (event.registeredCount || 0), 0)}
            </div>
            <div style={{ opacity: 0.9, fontSize: '14px' }}>Total Registrations</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(255, 193, 7, 0.3)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>⏳</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '5px' }}>
              {myEvents.reduce((total, event) => {
                const waitingList = Math.max(0, (event.registeredCount || 0) - event.capacity);
                return total + waitingList;
              }, 0)}
            </div>
            <div style={{ opacity: 0.9, fontSize: '14px' }}>Waiting List</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #17a2b8 0%, #6f42c1 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(23, 162, 184, 0.3)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📊</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '5px' }}>
              {myEvents.length > 0 
                ? Math.round((myEvents.reduce((total, event) => total + (event.registeredCount || 0), 0) / 
                    myEvents.reduce((total, event) => total + event.capacity, 0)) * 100)
                : 0}%
            </div>
            <div style={{ opacity: 0.9, fontSize: '14px' }}>Fill Rate</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          marginBottom: '30px',
          borderBottom: '2px solid #e9ecef'
        }}>
          <button
            onClick={() => setActiveTab('events')}
            style={{
              padding: '15px 30px',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === 'events' ? '600' : '400',
              color: activeTab === 'events' ? '#667eea' : '#6c757d',
              borderBottom: activeTab === 'events' ? '3px solid #667eea' : 'none'
            }}
          >
            My Events ({myEvents.length})
          </button>
          <button
            onClick={() => setActiveTab('create')}
            style={{
              padding: '15px 30px',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === 'create' ? '600' : '400',
              color: activeTab === 'create' ? '#667eea' : '#6c757d',
              borderBottom: activeTab === 'create' ? '3px solid #667eea' : 'none'
            }}
          >
            Create Event
          </button>
        </div>

        {/* My Events Tab */}
        {activeTab === 'events' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h2 style={{ margin: 0, color: '#333' }}>My Events</h2>
              <Link
                to="/create-event"
                className="btn btn-success"
                style={{
                  background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                  border: 'none'
                }}
              >
                + Create New Event
              </Link>
            </div>

            {myEvents.length === 0 ? (
              <div className="card text-center" style={{ padding: '60px' }}>
                <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📅</div>
                <h3 style={{ marginBottom: '10px' }}>No events created yet</h3>
                <p style={{ color: '#666', marginBottom: '20px' }}>
                  Start by creating your first event to get students engaged!
                </p>
                <Link to="/create-event" className="btn btn-primary">Create Your First Event</Link>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
                {myEvents.map((event) => (
                  <div key={event._id} className="event-card">
                    <div
                      className="event-image"
                      style={{
                        background: `linear-gradient(135deg, #${Math.floor(Math.random()*16777215).toString(16)} 0%, #${Math.floor(Math.random()*16777215).toString(16)} 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    >
                      {event.category === 'workshop' && '🛠️'}
                      {event.category === 'seminar' && '🎓'}
                      {event.category === 'competition' && '🏆'}
                      {event.category === 'social' && '🎉'}
                      {event.category === 'academic' && '📚'}
                    </div>

                    <div className="event-content">
                      <h3 className="event-title">{event.title}</h3>
                      <p className="event-description">{event.description}</p>

                      <div className="event-meta">
                        <div>
                          <div className="event-date">📅 {formatDate(event.date)}</div>
                          <div className="event-location">📍 {event.location}</div>
                        </div>
                        <div style={{
                          textAlign: 'center',
                          backgroundColor: getCapacityColor(getCapacityPercentage(event.registeredCount, event.capacity)),
                          color: 'white',
                          padding: '8px 12px',
                          borderRadius: '15px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          {event.registeredCount}/{event.capacity}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                        <button
                          onClick={() => fetchEventParticipants(event._id)}
                          className="btn btn-primary"
                          style={{ flex: 1 }}
                        >
                          View Participants
                        </button>
                        <Link
                          to={`/event/${event._id}`}
                          className="btn btn-secondary"
                          style={{ flex: 1, textAlign: 'center' }}
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => handleDeleteEvent(event._id, event.title)}
                          className="btn"
                          style={{
                            flex: 1,
                            background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '10px 15px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: '500',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseOver={(e) => {
                            e.target.style.background = 'linear-gradient(135deg, #c82333 0%, #bd2130 100%)';
                            e.target.style.transform = 'translateY(-2px)';
                          }}
                          onMouseOut={(e) => {
                            e.target.style.background = 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)';
                            e.target.style.transform = 'translateY(0)';
                          }}
                        >
                          Remove Event
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Create Event Tab */}
        {activeTab === 'create' && (
          <div className="card">
            <div className="card-header">
              <h2 style={{ margin: 0 }}>Create New Event</h2>
            </div>
            <div className="card-body text-center" style={{ padding: '40px' }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>✨</div>
              <h3 style={{ marginBottom: '15px' }}>Ready to create an amazing event?</h3>
              <p style={{ color: '#666', marginBottom: '30px', fontSize: '16px' }}>
                Use our intuitive event creation form to set up your next event with custom capacity, categories, and more!
              </p>
              <Link
                to="/create-event"
                className="btn btn-success"
                style={{
                  padding: '15px 30px',
                  fontSize: '18px',
                  background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                  border: 'none'
                }}
              >
                Create Event Now
              </Link>
            </div>
          </div>
        )}

        {/* Participants Modal */}
        {selectedEvent && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '15px',
              maxWidth: '800px',
              width: '100%',
              maxHeight: '80vh',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <h3 style={{ margin: 0 }}>Participants - {selectedEvent.title}</h3>
                <button
                  onClick={() => setSelectedEvent(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    fontSize: '24px',
                    cursor: 'pointer'
                  }}
                >
                  ×
                </button>
              </div>

              <div style={{ padding: '20px', maxHeight: '60vh', overflowY: 'auto' }}>
                <div style={{ marginBottom: '30px' }}>
                  <h4>Event Statistics</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
                    <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>
                        {participants.participants?.length || 0}
                      </div>
                      <div style={{ color: '#666' }}>Registered</div>
                    </div>
                    <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107' }}>
                        {participants.waitingList?.length || 0}
                      </div>
                      <div style={{ color: '#666' }}>Waitlisted</div>
                    </div>
                    <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#6c757d' }}>
                        {participants.event?.capacity || 0}
                      </div>
                      <div style={{ color: '#666' }}>Capacity</div>
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '30px' }}>
                  <h4>Registered Participants</h4>
                  {participants.participants?.length > 0 ? (
                    <div style={{ display: 'grid', gap: '10px' }}>
                      {participants.participants.map((participant, index) => (
                        <div key={index} style={{
                          padding: '15px',
                          backgroundColor: '#f8f9fa',
                          borderRadius: '8px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                          <div>
                            <div style={{ fontWeight: '500' }}>{participant.student.name}</div>
                            <div style={{ color: '#666', fontSize: '14px' }}>{participant.student.email}</div>
                          </div>
                          <div style={{
                            backgroundColor: '#28a745',
                            color: 'white',
                            padding: '5px 10px',
                            borderRadius: '15px',
                            fontSize: '12px'
                          }}>
                            Registered
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: '#666', textAlign: 'center', padding: '20px' }}>
                      No participants registered yet.
                    </p>
                  )}
                </div>

                <div>
                  <h4>Waiting List</h4>
                  {participants.waitingList?.length > 0 ? (
                    <div style={{ display: 'grid', gap: '10px' }}>
                      {participants.waitingList.map((waitlisted, index) => (
                        <div key={index} style={{
                          padding: '15px',
                          backgroundColor: '#fff3cd',
                          borderRadius: '8px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          border: '1px solid #ffeaa7'
                        }}>
                          <div>
                            <div style={{ fontWeight: '500' }}>{waitlisted.student.name}</div>
                            <div style={{ color: '#666', fontSize: '14px' }}>{waitlisted.student.email}</div>
                          </div>
                          <div style={{
                            backgroundColor: '#ffc107',
                            color: '#212529',
                            padding: '5px 10px',
                            borderRadius: '15px',
                            fontSize: '12px'
                          }}>
                            Position #{waitlisted.waitlistPosition}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: '#666', textAlign: 'center', padding: '20px' }}>
                      No one on the waiting list.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
