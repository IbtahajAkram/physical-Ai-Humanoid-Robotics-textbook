
import React, { useState, useEffect } from 'react';
import Layout from '@theme-original/Layout';
import Chatbot from '@site/src/components/Chatbot';
import Auth from '@site/src/components/Auth';
import { MessageCircle, LogOut } from 'lucide-react';

export default function LayoutWrapper(props: any) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [userName, setUserName] = useState<string>('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const storedUserName = localStorage.getItem('userName');

    if (token) {
      setAuthToken(token);
      setIsAuthenticated(true);
      if (storedUserName) {
        setUserName(storedUserName);
      }
    }

    // Update navbar user display
    updateNavbarDisplay(token, storedUserName);

    // Add event listener for navbar auth button
    const authButton = document.getElementById('auth-button');
    if (authButton) {
      authButton.addEventListener('click', handleAuthButtonClick);
    }

    // Cleanup
    return () => {
      if (authButton) {
        authButton.removeEventListener('click', handleAuthButtonClick);
      }
    };
  }, []);

  const updateNavbarDisplay = (token: string | null, name: string | null) => {
    const userDisplay = document.getElementById('user-display');
    const authButton = document.getElementById('auth-button');
    const userNameElement = document.getElementById('user-name');

    if (token && name && userDisplay && authButton && userNameElement) {
      userDisplay.style.display = 'flex';
      userNameElement.textContent = name;
      authButton.style.display = 'none';
    } else if (userDisplay && authButton) {
      userDisplay.style.display = 'none';
      authButton.style.display = 'block';
      authButton.textContent = 'Sign In';
    }
  };

  const handleAuthButtonClick = () => {
    setShowAuth(true);
  };

  const handleAuthSuccess = (token: string) => {
    setAuthToken(token);
    setIsAuthenticated(true);
    // Extract user name from token or API call
    // For now, set a default name
    setUserName('User');
    localStorage.setItem('authToken', token);
    localStorage.setItem('userName', 'User');
    updateNavbarDisplay(token, 'User');
  };

  const handleLogout = () => {
    setAuthToken(null);
    setIsAuthenticated(false);
    setUserName('');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userName');
    updateNavbarDisplay(null, null);
  };

  return (
    <>
      <Layout {...props}>
        {props.children}
      </Layout>

      {/* Chatbot Button */}
      {!isAuthenticated && (
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="chat-button"
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'bullishBounce 2s infinite',
            transition: 'all 0.3s ease',
          }}
          title="Open AI Assistant"
        >
          <MessageCircle size={24} />
        </button>
      )}

      <style>
        {`
          @keyframes bullishBounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateY(0);
            }
            40% {
              transform: translateY(-10px);
            }
            60% {
              transform: translateY(-5px);
            }
          }

          .chat-button:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
            animation-play-state: paused;
          }

          .chat-button:active {
            transform: scale(0.95);
          }
        `}
      </style>

      {/* Chatbot */}
      {isChatOpen && (
        <Chatbot
          authToken={authToken}
        />
      )}

      {/* Auth Modal */}
      {showAuth && (
        <Auth
          onAuthSuccess={handleAuthSuccess}
          onClose={() => setShowAuth(false)}
        />
      )}

      {/* Logout Button */}
      {isAuthenticated && (
        <button
          onClick={handleLogout}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            backgroundColor: '#dc2626',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
            zIndex: 1000,
          }}
          title="Logout"
        >
          <LogOut size={16} style={{ marginRight: '8px' }} />
          Logout
        </button>
      )}
    </>
  );
}
