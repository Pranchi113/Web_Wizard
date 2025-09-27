import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import { useAuth } from '../utils/AuthContext';

const CreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    capacity: '',
    category: 'workshop',
    registrationDeadline: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Basic validation
    if (!formData.title || !formData.description || !formData.date || !formData.time || !formData.location || !formData.capacity || !formData.registrationDeadline) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (parseInt(formData.capacity) <= 0) {
      setError('Capacity must be greater than 0');
      setLoading(false);
      return;
    }

    const eventData = {
      ...formData,
      capacity: parseInt(formData.capacity),
      date: new Date(formData.date).toISOString(),
      registrationDeadline: new Date(formData.registrationDeadline).toISOString(),
    };

    try {
      await eventsAPI.create(eventData);
      setSuccess('Event created successfully!');
      setTimeout(() => {
        navigate('/admin-dashboard');
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  // Redirect if not admin
  if (user && user.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '40px 0', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>You must be an administrator to create events.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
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
            to="/admin-dashboard"
            className="btn"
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
            ← Back to Admin Dashboard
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
              margin: 0, 
              fontSize: '2.5rem', 
              fontWeight: '700',
              marginBottom: '10px'
            }}>Create New Event</h1>
            <p style={{ 
              margin: 0, 
              opacity: 0.9, 
              fontSize: '1.1rem',
              fontWeight: '300'
            }}>
              Fill in the details below to create an amazing event for students!
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ padding: '40px' }}>
            {error && (
              <div style={{
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                color: 'white',
                padding: '20px',
                borderRadius: '15px',
                marginBottom: '30px',
                boxShadow: '0 4px 15px rgba(255, 107, 107, 0.2)',
                fontSize: '16px',
                fontWeight: '500',
                textAlign: 'center'
              }}>
                ⚠️ {error}
              </div>
            )}

            {success && (
              <div style={{
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                color: 'white',
                padding: '20px',
                borderRadius: '15px',
                marginBottom: '30px',
                boxShadow: '0 4px 15px rgba(40, 167, 69, 0.2)',
                fontSize: '16px',
                fontWeight: '500',
                textAlign: 'center'
              }}>
                ✅ {success}
              </div>
            )}

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '40px',
              marginBottom: '40px'
            }}>
              <div>
                <div>
                  <label htmlFor="title" style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    Event Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Enter event title"
                    style={{
                      width: '100%',
                      padding: '15px 20px',
                      backgroundColor: '#f8f9ff',
                      border: '2px solid #e1e8ff',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="category" style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '15px 20px',
                      backgroundColor: '#f8f9ff',
                      border: '2px solid #e1e8ff',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="workshop">🛠️ Workshop</option>
                    <option value="seminar">🎓 Seminar</option>
                    <option value="competition">🏆 Competition</option>
                    <option value="social">🎉 Social Event</option>
                    <option value="academic">📚 Academic</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="date" style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    Event Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '15px 20px',
                      backgroundColor: '#f8f9ff',
                      border: '2px solid #e1e8ff',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="time" style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    Event Time *
                  </label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '15px 20px',
                      backgroundColor: '#f8f9ff',
                      border: '2px solid #e1e8ff',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
                    }}
                  />
                </div>
              </div>

              <div>
                <div>
                  <label htmlFor="location" style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="Enter event location"
                    style={{
                      width: '100%',
                      padding: '15px 20px',
                      backgroundColor: '#f8f9ff',
                      border: '2px solid #e1e8ff',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="capacity" style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    Capacity *
                  </label>
                  <input
                    type="number"
                    id="capacity"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    required
                    min="1"
                    placeholder="Enter maximum capacity"
                    style={{
                      width: '100%',
                      padding: '15px 20px',
                      backgroundColor: '#f8f9ff',
                      border: '2px solid #e1e8ff',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="registrationDeadline" style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    Registration Deadline *
                  </label>
                  <input
                    type="datetime-local"
                    id="registrationDeadline"
                    name="registrationDeadline"
                    value={formData.registrationDeadline}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '15px 20px',
                      backgroundColor: '#f8f9ff',
                      border: '2px solid #e1e8ff',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '40px' }}>
              <label htmlFor="description" style={{
                display: 'block',
                marginBottom: '12px',
                fontSize: '16px',
                fontWeight: '600',
                color: '#333'
              }}>
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Describe your event in detail..."
                rows="6"
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  backgroundColor: '#f8f9ff',
                  border: '2px solid #e1e8ff',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '500',
                  color: '#333',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
              padding: '30px',
              borderRadius: '15px',
              marginBottom: '40px',
              border: '1px solid rgba(102, 126, 234, 0.1)'
            }}>
              <h4 style={{ 
                margin: '0 0 20px 0', 
                color: '#667eea', 
                fontSize: '1.2rem',
                fontWeight: '600'
              }}>📝 Event Creation Tips</h4>
              <ul style={{ 
                margin: 0, 
                paddingLeft: '20px', 
                color: '#555',
                fontSize: '15px',
                lineHeight: '1.6'
              }}>
                <li style={{ marginBottom: '8px' }}>Choose a clear, descriptive title that attracts students</li>
                <li style={{ marginBottom: '8px' }}>Write a detailed description highlighting benefits and learning outcomes</li>
                <li style={{ marginBottom: '8px' }}>Set realistic capacity based on venue size and resources</li>
                <li style={{ marginBottom: '8px' }}>Ensure registration deadline is before the event date</li>
                <li>Consider the appropriate category for better discoverability</li>
              </ul>
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '20px',
              justifyContent: 'center'
            }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  flex: 1,
                  maxWidth: '300px',
                  padding: '18px 30px',
                  fontSize: '18px',
                  fontWeight: '600',
                  borderRadius: '15px',
                  background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                  border: 'none',
                  color: 'white',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                  boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="spinner" style={{ width: '20px', height: '20px', marginRight: '10px' }}></div>
                    Creating Event...
                  </div>
                ) : (
                  '🎉 Create Event'
                )}
              </button>

              <Link
                to="/admin-dashboard"
                style={{
                  padding: '18px 30px',
                  fontSize: '16px',
                  fontWeight: '500',
                  textAlign: 'center',
                  borderRadius: '15px',
                  background: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)',
                  color: 'white',
                  textDecoration: 'none',
                  border: 'none',
                  boxShadow: '0 4px 15px rgba(108, 117, 125, 0.3)',
                  transition: 'all 0.3s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
