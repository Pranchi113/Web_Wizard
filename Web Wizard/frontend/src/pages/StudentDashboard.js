import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import { eventsAPI } from '../services/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await eventsAPI.getAll();
      setEvents(response.data);
    } catch (error) {
      setError('Failed to fetch events');
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getCapacityText = (event) => {
    const registered = event.registeredCount || 0;
    const capacity = event.capacity || 0;
    
    if (registered >= capacity) {
      return 'Fully Booked';
    } else if (registered >= capacity * 0.8) {
      return 'Few Spots Left';
    } else {
      return 'Available';
    }
  };

  const getCapacityColor = (event) => {
    const registered = event.registeredCount || 0;
    const capacity = event.capacity || 0;
    
    if (registered >= capacity) {
      return '#dc3545'; // Red for fully booked
    } else if (registered >= capacity * 0.8) {
      return '#ffc107'; // Yellow for few spots left
    } else {
      return '#28a745'; // Green for available
    }
  };

  if (!user || user.role !== 'student') {
    return (
      <div style={{ 
        padding: '60px 0',
        background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)',
        minHeight: '100vh'
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.1)',
            padding: '60px 40px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🚫</div>
            <h2 style={{ 
              marginBottom: '15px', 
              color: '#333',
              fontSize: '2rem',
              fontWeight: '700'
            }}>Access Denied</h2>
            <p style={{ 
              color: '#666', 
              marginBottom: '30px', 
              fontSize: '16px',
              lineHeight: '1.6'
            }}>
              You must be a student to access this dashboard.
            </p>
            <Link 
              to="/" 
              style={{
                padding: '14px 28px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                textDecoration: 'none',
                border: 'none',
                fontSize: '16px',
                fontWeight: '600',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '60px 0',
      background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)',
      minHeight: '100vh'
    }}>
      <div className="container">
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '50px 40px',
          borderRadius: '25px',
          marginBottom: '50px',
          textAlign: 'center',
          boxShadow: '0 15px 35px rgba(102, 126, 234, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h1 style={{ 
            margin: '0 0 15px 0',
            fontSize: '2.8rem',
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>Student Dashboard</h1>
          <p style={{ 
            opacity: 0.95, 
            fontSize: '1.3rem',
            fontWeight: '300',
            lineHeight: '1.6'
          }}>Welcome back, {user.name}! 👋</p>
        </div>

        {/* Events Section */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 15px 40px rgba(0, 0, 0, 0.1)',
          padding: '40px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease'
        }}>
          <h2 style={{ 
            marginBottom: '30px', 
            color: '#333',
            fontSize: '2.2rem',
            fontWeight: '700',
            position: 'relative',
            display: 'inline-block'
          }}>
            Available Events
            <span style={{
              position: 'absolute',
              bottom: '-8px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '50px',
              height: '3px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '2px'
            }}></span>
          </h2>

          {loading && (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                border: '4px solid rgba(102, 126, 234, 0.1)',
                borderTop: '4px solid #667eea',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto'
              }}></div>
              <p style={{ marginTop: '20px', color: '#666' }}>Loading events...</p>
            </div>
          )}

          {error && (
            <div style={{
              background: 'linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%)',
              color: '#d63384',
              padding: '20px',
              borderRadius: '15px',
              marginBottom: '30px',
              textAlign: 'center',
              border: '1px solid rgba(214, 51, 132, 0.2)',
              boxShadow: '0 8px 25px rgba(214, 51, 132, 0.1)',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              ⚠️ {error}
            </div>
          )}

          {!loading && !error && events.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 40px' }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📭</div>
              <h3 style={{ 
                fontSize: '1.5rem', 
                marginBottom: '15px',
                color: '#333',
                fontWeight: '600'
              }}>No Events Available</h3>
              <p style={{ 
                color: '#666',
                fontSize: '16px',
                lineHeight: '1.6',
                marginBottom: '30px'
              }}>
                Check back later for exciting events and opportunities!
              </p>
            </div>
          )}

          {!loading && !error && events.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '25px'
            }}>
              {events.map((event) => (
                <div key={event._id} style={{
                  background: 'white',
                  borderRadius: '15px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '20px',
                    color: 'white',
                    position: 'relative'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      padding: '4px 12px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      fontWeight: '600',
                      backdropFilter: 'blur(10px)'
                    }}>
                      {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </div>
                    <h3 style={{ 
                      margin: '0 0 10px 0',
                      fontSize: '1.3rem',
                      fontWeight: '700'
                    }}>{event.title}</h3>
                    <div style={{
                      fontSize: '3rem',
                      textAlign: 'center',
                      margin: '10px 0'
                    }}>
                      {event.category === 'workshop' && '🛠️'}
                      {event.category === 'seminar' && '🎓'}
                      {event.category === 'competition' && '🏆'}
                      {event.category === 'social' && '🎉'}
                      {event.category === 'academic' && '📚'}
                    </div>
                  </div>
                  <div style={{ padding: '20px' }}>
                    <p style={{ 
                      color: '#666',
                      fontSize: '14px',
                      marginBottom: '15px',
                      lineHeight: '1.5'
                    }}>
                      {event.description.length > 100 ? event.description.substring(0, 100) + '...' : event.description}
                    </p>
                    <div style={{ marginBottom: '15px' }}>
                      <div style={{ 
                        fontSize: '14px',
                        color: '#555',
                        fontWeight: '500',
                        marginBottom: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        📅 {formatDate(event.date)}
                      </div>
                      <div style={{
                        fontSize: '14px',
                        color: '#555',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        📍 {event.location}
                      </div>
                    </div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '20px'
                    }}>
                      <div style={{
                        background: getCapacityColor(event),
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                      }}>
                        {getCapacityText(event)}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        color: '#666',
                        fontWeight: '500'
                      }}>
                        👥 {event.registeredCount || 0}/{event.capacity}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <Link
                        to={`/event/${event._id}`}
                        style={{
                          flex: 1,
                          textAlign: 'center',
                          padding: '12px 16px',
                          borderRadius: '10px',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          textDecoration: 'none',
                          border: 'none',
                          fontSize: '14px',
                          fontWeight: '600',
                          boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ 
            display: 'flex', 
            gap: '20px', 
            justifyContent: 'center', 
            flexWrap: 'wrap'
          }}>
            <Link
              to="/"
              style={{
                padding: '16px 32px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                textDecoration: 'none',
                border: 'none',
                fontSize: '16px',
                fontWeight: '600',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                minWidth: '160px'
              }}
            >
              ← Back to Home
            </Link>
            <Link
              to="/events"
              style={{
                padding: '16px 32px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                color: 'white',
                textDecoration: 'none',
                border: 'none',
                fontSize: '16px',
                fontWeight: '600',
                boxShadow: '0 8px 25px rgba(40, 167, 69, 0.3)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                minWidth: '160px'
              }}
            >
              🔍 Browse Events
            </Link>
          </div>
        </div>
      </div>
  );
};

export default StudentDashboard;
