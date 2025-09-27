import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { eventsAPI, registrationsAPI } from '../services/api';
import { useAuth } from '../utils/AuthContext';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await eventsAPI.getById(id);
      setEvent(response.data);
    } catch (error) {
      setError('Failed to fetch event details');
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      setError('Only students can register for events');
      return;
    }

    setRegistering(true);
    setError('');
    setSuccess('');

    try {
      const response = await registrationsAPI.registerForEvent(id);
      setSuccess(response.data.message);
      setIsRegistered(true);
      fetchEvent(); // Refresh event data
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const handleCancelRegistration = async () => {
    setRegistering(true);
    setError('');
    setSuccess('');

    try {
      await registrationsAPI.cancelRegistration(id);
      setSuccess('Registration cancelled successfully');
      setIsRegistered(false);
      fetchEvent(); // Refresh event data
    } catch (error) {
      setError(error.response?.data?.message || 'Cancellation failed');
    } finally {
      setRegistering(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCapacityColor = () => {
    if (!event) return '#6c757d';
    const percentage = (event.registeredCount / event.capacity) * 100;
    if (percentage >= 90) return '#dc3545'; // Red
    if (percentage >= 70) return '#ffc107'; // Yellow
    return '#28a745'; // Green
  };

  const getCapacityText = () => {
    if (!event) return '';
    const percentage = (event.registeredCount / event.capacity) * 100;
    if (percentage >= 90) return 'Almost Full!';
    if (percentage >= 70) return 'Filling Up!';
    return 'Spots Available';
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '60px',
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📭</div>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>Event not found</h2>
          <Link
            to="/"
            style={{
              padding: '15px 30px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              textDecoration: 'none',
              border: 'none',
              fontSize: '16px',
              fontWeight: '500',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.2)',
              transition: 'all 0.3s ease',
              display: 'inline-block'
            }}
          >
            ← Back to Events
          </Link>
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
        <div style={{ marginBottom: '40px' }}>
          <Link
            to="/"
            style={{
              padding: '12px 24px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              textDecoration: 'none',
              border: 'none',
              fontSize: '16px',
              fontWeight: '500',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.2)',
              transition: 'all 0.3s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ← Back to Events
          </Link>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '40px',
            textAlign: 'center'
          }}>
            <h1 style={{ 
              color: 'white', 
              margin: 0, 
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '15px'
            }}>{event.title}</h1>
            <div style={{
              display: 'flex',
              gap: '15px',
              justifyContent: 'center',
              marginTop: '20px',
              flexWrap: 'wrap'
            }}>
              <span style={{
                background: 'rgba(255, 255, 255, 0.2)',
                padding: '8px 20px',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '500',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}>
                {event.category === 'workshop' && '🛠️ '}
                {event.category === 'seminar' && '🎓 '}
                {event.category === 'competition' && '🏆 '}
                {event.category === 'social' && '🎉 '}
                {event.category === 'academic' && '📚 '}
                {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
              </span>
              <span style={{
                background: 'rgba(255, 255, 255, 0.2)',
                padding: '8px 20px',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '500',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}>
                {getCapacityText()}
              </span>
            </div>
          </div>

          <div style={{ padding: '40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '60px' }}>
              <div>
                <h3 style={{ 
                  color: '#333', 
                  marginBottom: '25px', 
                  fontSize: '1.8rem',
                  fontWeight: '600'
                }}>Event Details</h3>
                <p style={{ 
                  fontSize: '16px', 
                  lineHeight: 1.8, 
                  marginBottom: '40px', 
                  color: '#555'
                }}>
                  {event.description}
                </p>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                  gap: '25px', 
                  marginBottom: '40px' 
                }}>
                  <div style={{ 
                    padding: '25px', 
                    background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)', 
                    borderRadius: '15px',
                    border: '1px solid rgba(102, 126, 234, 0.1)',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📅</div>
                    <strong style={{ color: '#333', fontSize: '16px', fontWeight: '600' }}>Date & Time</strong>
                    <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: '15px' }}>
                      {formatDate(event.date)} at {event.time}
                    </p>
                  </div>

                  <div style={{ 
                    padding: '25px', 
                    background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)', 
                    borderRadius: '15px',
                    border: '1px solid rgba(102, 126, 234, 0.1)',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📍</div>
                    <strong style={{ color: '#333', fontSize: '16px', fontWeight: '600' }}>Location</strong>
                    <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: '15px' }}>
                      {event.location}
                    </p>
                  </div>

                  <div style={{ 
                    padding: '25px', 
                    background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)', 
                    borderRadius: '15px',
                    border: '1px solid rgba(102, 126, 234, 0.1)',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>👥</div>
                    <strong style={{ color: '#333', fontSize: '16px', fontWeight: '600' }}>Capacity</strong>
                    <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: '15px' }}>
                      {event.registeredCount} / {event.capacity} registered
                    </p>
                  </div>

                  <div style={{ 
                    padding: '25px', 
                    background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)', 
                    borderRadius: '15px',
                    border: '1px solid rgba(102, 126, 234, 0.1)',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⏰</div>
                    <strong style={{ color: '#333', fontSize: '16px', fontWeight: '600' }}>Registration Deadline</strong>
                    <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: '15px' }}>
                      {formatDate(event.registrationDeadline)}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div style={{ marginBottom: '40px' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    marginBottom: '15px',
                    alignItems: 'center'
                  }}>
                    <span style={{ 
                      fontSize: '16px', 
                      fontWeight: '600',
                      color: '#333'
                    }}>Registration Progress</span>
                    <span style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#667eea',
                      background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
                      padding: '8px 16px',
                      borderRadius: '20px'
                    }}>
                      {Math.round((event.registeredCount / event.capacity) * 100)}%
                    </span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '12px',
                    background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.1)'
                  }}>
                    <div style={{
                      width: `${(event.registeredCount / event.capacity) * 100}%`,
                      height: '100%',
                      background: `linear-gradient(135deg, ${getCapacityColor()} 0%, ${getCapacityColor()}dd 100%)`,
                      transition: 'width 0.3s ease',
                      borderRadius: '10px',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
                    }}></div>
                  </div>
                </div>
              </div>

              <div>
                <div style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '40px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <h3 style={{ 
                    margin: '0 0 30px 0', 
                    fontSize: '1.8rem',
                    fontWeight: '600'
                  }}>Registration</h3>

                  {user ? (
                    user.role === 'student' ? (
                      <>
                        {isRegistered ? (
                          <div>
                            <div style={{
                              fontSize: '5rem',
                              marginBottom: '20px',
                              filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
                            }}>✅</div>
                            <h4 style={{ 
                              marginBottom: '20px', 
                              fontSize: '1.5rem',
                              fontWeight: '600'
                            }}>You're Registered!</h4>
                            <button
                              onClick={handleCancelRegistration}
                              disabled={registering}
                              style={{
                                width: '100%',
                                padding: '15px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
                                color: 'white',
                                border: 'none',
                                fontSize: '16px',
                                fontWeight: '500',
                                cursor: registering ? 'not-allowed' : 'pointer',
                                opacity: registering ? 0.7 : 1,
                                boxShadow: '0 4px 15px rgba(220, 53, 69, 0.3)',
                                transition: 'all 0.3s ease',
                                marginBottom: '15px'
                              }}
                            >
                              {registering ? 'Cancelling...' : 'Cancel Registration'}
                            </button>
                          </div>
                        ) : event.registeredCount >= event.capacity ? (
                          <div>
                            <div style={{
                              fontSize: '5rem',
                              marginBottom: '20px',
                              filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
                            }}>⏰</div>
                            <h4 style={{ 
                              marginBottom: '20px', 
                              fontSize: '1.5rem',
                              fontWeight: '600'
                            }}>Event Full</h4>
                            <p style={{ 
                              opacity: 0.9, 
                              marginBottom: '25px', 
                              fontSize: '16px',
                              lineHeight: '1.5'
                            }}>
                              This event has reached its maximum capacity. You can join the waiting list.
                            </p>
                            <button
                              onClick={handleRegister}
                              disabled={registering}
                              style={{
                                width: '100%',
                                padding: '15px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #ffc107 0%, #e0a800 100%)',
                                color: '#333',
                                border: 'none',
                                fontSize: '16px',
                                fontWeight: '500',
                                cursor: registering ? 'not-allowed' : 'pointer',
                                opacity: registering ? 0.7 : 1,
                                boxShadow: '0 4px 15px rgba(255, 193, 7, 0.3)',
                                transition: 'all 0.3s ease'
                              }}
                            >
                              {registering ? 'Adding to Waitlist...' : 'Join Waitlist'}
                            </button>
                          </div>
                        ) : (
                          <div>
                            <div style={{
                              fontSize: '5rem',
                              marginBottom: '20px',
                              filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
                            }}>🎟️</div>
                            <h4 style={{ 
                              marginBottom: '20px', 
                              fontSize: '1.5rem',
                              fontWeight: '600'
                            }}>Register Now</h4>
                            <p style={{ 
                              opacity: 0.9, 
                              marginBottom: '25px', 
                              fontSize: '16px',
                              lineHeight: '1.5'
                            }}>
                              Secure your spot before it's too late!
                            </p>
                            <button
                              onClick={handleRegister}
                              disabled={registering}
                              style={{
                                width: '100%',
                                padding: '15px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                                color: 'white',
                                border: 'none',
                                fontSize: '16px',
                                fontWeight: '500',
                                cursor: registering ? 'not-allowed' : 'pointer',
                                opacity: registering ? 0.7 : 1,
                                boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
                                transition: 'all 0.3s ease'
                              }}
                            >
                              {registering ? 'Registering...' : 'Register for Event'}
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <div>
                        <div style={{
                          fontSize: '5rem',
                          marginBottom: '20px',
                          filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
                        }}>👑</div>
                        <h4 style={{ 
                          marginBottom: '20px', 
                          fontSize: '1.5rem',
                          fontWeight: '600'
                        }}>Admin Access</h4>
                        <p style={{ 
                          opacity: 0.9, 
                          fontSize: '16px',
                          lineHeight: '1.5'
                        }}>
                          You have admin privileges for this event.
                        </p>
                      </div>
                    )
                  ) : (
                    <div>
                      <div style={{
                        fontSize: '5rem',
                        marginBottom: '20px',
                        filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
                      }}>🔐</div>
                      <h4 style={{ 
                        marginBottom: '20px', 
                        fontSize: '1.5rem',
                        fontWeight: '600'
                      }}>Sign In Required</h4>
                      <p style={{ 
                        opacity: 0.9, 
                        marginBottom: '25px', 
                        fontSize: '16px',
                        lineHeight: '1.5'
                      }}>
                        Please sign in to register for events.
                      </p>
                      <Link
                        to="/login"
                        style={{
                          width: '100%',
                          padding: '15px',
                          borderRadius: '12px',
                          background: 'rgba(255, 255, 255, 0.2)',
                          color: 'white',
                          border: '2px solid rgba(255, 255, 255, 0.3)',
                          textDecoration: 'none',
                          fontSize: '16px',
                          fontWeight: '500',
                          backdropFilter: 'blur(10px)',
                          transition: 'all 0.3s ease',
                          display: 'inline-block',
                          boxShadow: '0 4px 15px rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        Sign In
                      </Link>
                    </div>
                  )}

                  {error && (
                    <div style={{
                      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                      color: 'white',
                      padding: '15px',
                      borderRadius: '12px',
                      marginTop: '20px',
                      fontSize: '14px',
                      fontWeight: '500',
                      boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)',
                      backdropFilter: 'blur(10px)'
                    }}>
                      ⚠️ {error}
                    </div>
                  )}

                  {success && (
                    <div style={{
                      background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                      color: 'white',
                      padding: '15px',
                      borderRadius: '12px',
                      marginTop: '20px',
                      fontSize: '14px',
                      fontWeight: '500',
                      boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
                      backdropFilter: 'blur(10px)'
                    }}>
                      ✅ {success}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
