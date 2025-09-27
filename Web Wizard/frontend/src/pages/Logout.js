import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

const Logout = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [countdown, setCountdown] = useState(3);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    setShowAnimation(true);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          logout();
          setTimeout(() => {
            navigate('/');
          }, 500);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [logout, navigate]);

  return (
    <div className="logout-page">
      <div className={`logout-container ${showAnimation ? 'animate-in' : ''}`}>
        <div className="logout-card">
          <div className="logout-icon">
            <div className="checkmark-circle">
              <div className="checkmark">✓</div>
            </div>
          </div>

          <h1 className="logout-title">Goodbye, {user?.name || 'User'}! 👋</h1>

          <p className="logout-message">
            Thank you for using EventHub. You've been successfully logged out.
          </p>

          <div className="countdown-container">
            <div className="countdown-circle">
              <span className="countdown-number">{countdown}</span>
            </div>
            <p className="countdown-text">
              Redirecting to home page in {countdown} second{countdown !== 1 ? 's' : ''}...
            </p>
          </div>

          <div className="logout-actions">
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="btn btn-primary logout-now-btn"
            >
              Go to Home Now
            </button>
          </div>

          <div className="logout-footer">
            <p>Come back soon! 🎓</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .logout-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%);
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .logout-container {
          width: 100%;
          max-width: 500px;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease-out;
        }

        .logout-container.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        .logout-card {
          background: white;
          backdrop-filter: blur(10px);
          border-radius: 25px;
          padding: 60px 50px;
          text-align: center;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .logout-icon {
          margin-bottom: 30px;
        }

        .checkmark-circle {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          box-shadow: 0 12px 30px rgba(102, 126, 234, 0.4);
          animation: pulse 2s infinite;
        }

        .checkmark {
          color: white;
          font-size: 50px;
          font-weight: bold;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }

        .logout-title {
          color: #333;
          margin-bottom: 25px;
          font-size: 32px;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .logout-message {
          color: #666;
          font-size: 17px;
          line-height: 1.7;
          margin-bottom: 40px;
          max-width: 450px;
          margin-left: auto;
          margin-right: auto;
          font-weight: 400;
        }

        .countdown-container {
          margin: 30px 0;
        }

        .countdown-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        .countdown-number {
          color: white;
          font-size: 32px;
          font-weight: bold;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .countdown-text {
          color: #666;
          font-size: 16px;
          margin: 0;
          font-weight: 500;
        }

        .logout-actions {
          margin: 30px 0;
        }

        .logout-now-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          color: white;
          padding: 16px 35px;
          border-radius: 30px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        .logout-now-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(102, 126, 234, 0.5);
        }

        .logout-footer {
          margin-top: 40px;
          padding-top: 25px;
          border-top: 1px solid rgba(102, 126, 234, 0.2);
        }

        .logout-footer p {
          color: #666;
          font-size: 16px;
          margin: 0;
          font-style: italic;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .logout-card {
            padding: 30px 20px;
            margin: 10px;
          }

          .logout-title {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  );
};

export default Logout;
