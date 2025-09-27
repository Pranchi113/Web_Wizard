import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import { useAuth } from '../utils/AuthContext';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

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
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
          width: '50px',
          height: '50px',
          border: '4px solid rgba(102, 126, 234, 0.1)',
          borderTop: '4px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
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
          textAlign: 'center',
          marginBottom: '50px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '60px 40px',
          borderRadius: '25px',
          color: 'white',
          boxShadow: '0 15px 35px rgba(102, 126, 234, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h1 style={{ 
            fontSize: '3.5rem', 
            marginBottom: '20px', 
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            🎓 Welcome to EventHub
          </h1>
          <p style={{ 
            fontSize: '1.3rem', 
            opacity: 0.95, 
            maxWidth: '700px', 
            margin: '0 auto',
            lineHeight: '1.6',
            fontWeight: '300'
          }}>
            Discover amazing events, register with ease, and never miss out on opportunities that matter to you!
          </p>
        </div>

        {user && user.role === 'admin' && (
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <Link
              to="/create-event"
              style={{
                padding: '16px 32px',
                fontSize: '18px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                textDecoration: 'none',
                border: 'none',
                fontWeight: '600',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              ✨ Create New Event
            </Link>
          </div>
        )}

        {error && (
          <div style={{
            background: 'linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%)',
            color: '#d63384',
            padding: '20px',
            borderRadius: '15px',
            marginBottom: '40px',
            textAlign: 'center',
            border: '1px solid rgba(214, 51, 132, 0.2)',
            boxShadow: '0 8px 25px rgba(214, 51, 132, 0.1)',
            fontSize: '16px',
            fontWeight: '500'
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Featured Event */}
        {events.length > 0 && (
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ 
              marginBottom: '40px', 
              color: '#333', 
              fontSize: '2.2rem',
              fontWeight: '700',
              position: 'relative',
              display: 'inline-block'
            }}>
              Featured Event
              <span style={{
                position: 'absolute',
                bottom: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '60px',
                height: '4px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '2px'
              }}></span>
            </h2>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
              <div style={{
                background: 'white',
                borderRadius: '20px',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '5rem',
                    color: 'white',
                    fontWeight: 'bold',
                    height: '250px',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}>
                    {events[0].category === 'workshop' && '🛠️ Workshop'}
                    {events[0].category === 'seminar' && '🎓 Seminar'}
                    {events[0].category === 'competition' && '🏆 Competition'}
                    {events[0].category === 'social' && '🎉 Social'}
                    {events[0].category === 'academic' && '📚 Academic'}
                  </div>
                  <div style={{
                    fontSize: '5rem',
                    filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
                  }}>
                    {events[0].category === 'workshop' && '🛠️'}
                    {events[0].category === 'seminar' && '🎓'}
                    {events[0].category === 'competition' && '🏆'}
                    {events[0].category === 'social' && '🎉'}
                    {events[0].category === 'academic' && '📚'}
                  </div>
                </div>

                <div style={{ padding: '30px' }}>
                  <h3 style={{ 
                    fontSize: '1.8rem', 
                    marginBottom: '15px', 
                    color: '#333',
                    fontWeight: '700',
                    lineHeight: '1.3'
                  }}>
                    {events[0].title}
                  </h3>
                  <p style={{ 
                    marginBottom: '25px', 
                    color: '#666',
                    fontSize: '16px',
                    lineHeight: '1.6',
                    fontWeight: '400'
                  }}>
                    {events[0].description}
                  </p>

                  <div style={{ 
                    marginBottom: '30px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '15px'
                  }}>
                    <div>
                      <div style={{ 
                        marginBottom: '12px', 
                        fontSize: '16px',
                        color: '#555',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        📅 {formatDate(events[0].date)}
                      </div>
                      <div style={{
                        fontSize: '16px',
                        color: '#555',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        📍 {events[0].location}
                      </div>
                    </div>
                    <div style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      padding: '12px 20px',
                      borderRadius: '25px',
                      fontSize: '14px',
                      fontWeight: '600',
                      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      👥 {events[0].registeredCount}/{events[0].capacity} spots
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                    <Link
                      to={`/event/${events[0]._id}`}
                      style={{
                        flex: 1,
                        textAlign: 'center',
                        padding: '16px 24px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        textDecoration: 'none',
                        border: 'none',
                        fontSize: '16px',
                        fontWeight: '600',
                        boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                        transition: 'all 0.3s ease',
                        minWidth: '140px'
                      }}
                    >
                      View Details
                    </Link>
                    {user && user.role === 'student' && (
                      <Link
                        to={`/event/${events[0]._id}`}
                        style={{
                          flex: 1,
                          textAlign: 'center',
                          padding: '16px 24px',
                          borderRadius: '12px',
                          background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                          color: 'white',
                          textDecoration: 'none',
                          border: 'none',
                          fontSize: '16px',
                          fontWeight: '600',
                          boxShadow: '0 8px 25px rgba(40, 167, 69, 0.3)',
                          transition: 'all 0.3s ease',
                          minWidth: '140px'
                        }}
                      >
                        Register Now
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {events.length === 0 && !error && (
          <div style={{
            textAlign: 'center',
            padding: '80px 40px',
            color: '#666',
            fontSize: '1.2rem',
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📭</div>
            <p style={{ 
              fontSize: '1.4rem', 
              marginBottom: '15px',
              color: '#333',
              fontWeight: '600'
            }}>
              No featured events available at the moment.
            </p>
            <p style={{ 
              marginBottom: '30px',
              color: '#666',
              fontSize: '1.1rem',
              lineHeight: '1.6'
            }}>
              Check back later for exciting new events!
            </p>
            {user && user.role === 'admin' && (
              <div style={{ marginTop: '30px' }}>
                <Link
                  to="/create-event"
                  style={{
                    padding: '16px 32px',
                    fontSize: '18px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    textDecoration: 'none',
                    border: 'none',
                    fontWeight: '600',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                    transition: 'all 0.3s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                >
                  ✨ Create Your First Event
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
