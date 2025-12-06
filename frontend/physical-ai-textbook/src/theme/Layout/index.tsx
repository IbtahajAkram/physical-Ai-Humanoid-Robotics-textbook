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

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setAuthToken(token);
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setAuthToken(null);
    setIsAuthenticated(false);
  };

  const handleChatToggle = () => {
    if (!isAuthenticated) {
      setShowAuth(true);
    } else {
      setIsChatOpen(!isChatOpen);
    }
  };

  const handleAuthSuccess = (token: string) => {
    setAuthToken(token);
    setIsAuthenticated(true);
    setShowAuth(false);
  };

  return (
    <>
      <Layout {...props} />

      {/* Floating Chat Button */}
      <div style={styles.floatingButtons}>
        {isAuthenticated && (
          <button onClick={handleLogout} style={styles.logoutButton} title="Logout">
            <LogOut style={{ width: '20px', height: '20px', color: 'white' }} />
          </button>
        )}
        <button onClick={handleChatToggle} style={styles.chatButton}>
          <MessageCircle style={{ width: '28px', height: '28px', color: 'white' }} />
          {isAuthenticated && <span style={styles.activeDot} />}
        </button>
      </div>

      {/* Chatbot Modal */}
      {isChatOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.chatModal}>
            {/* Header */}
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontWeight: 'bold', color: 'white' }}>AI Assistant</h3>
              <button onClick={() => setIsChatOpen(false)} style={styles.closeButton}>
                ✕
              </button>
            </div>

            {/* Chat Content */}
            <div style={styles.chatContent}>
              <Chatbot authToken={authToken} />
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {showAuth && (
        <Auth
          onAuthSuccess={handleAuthSuccess}
          onClose={() => setShowAuth(false)}
        />
      )}

      {/* Custom Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from {opacity: 0;}
            to {opacity: 1;}
          }
          @keyframes slideUp {
            from {transform: translateY(50px); opacity: 0;}
            to {transform: translateY(0); opacity: 1;}
          }
          @keyframes bounce {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          @keyframes pulseDot {
            0%,100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.3); opacity: 0.6; }
          }
        `}
      </style>
    </>
  );
}

// Plain CSS in JS styles
const styles: Record<string, React.CSSProperties> = {
  floatingButtons: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    zIndex: 1000,
  },
  logoutButton: {
    backgroundColor: '#6B7280',
    padding: '12px',
    borderRadius: '50%',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  chatButton: {
    position: 'relative',
    background: 'linear-gradient(45deg, #8b5cf6, #ec4899, #f43f5e)',
    padding: '16px',
    borderRadius: '50%',
    boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
    border: 'none',
    cursor: 'pointer',
    animation: 'bounce 2s infinite',
    transition: 'all 0.3s ease',
  },
  activeDot: {
    position: 'absolute',
    top: '-6px',
    right: '-6px',
    width: '10px',
    height: '10px',
    backgroundColor: '#22c55e',
    borderRadius: '50%',
    animation: 'pulseDot 1.5s infinite',
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    animation: 'fadeIn 0.3s ease forwards',
    zIndex: 1000,
  },
  chatModal: {
    width: '360px',
    maxHeight: '80vh',
    backgroundColor: '#fff',
    borderRadius: '24px 24px 0 0',
    boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    animation: 'slideUp 0.4s ease forwards',
    marginRight: '16px',
    marginBottom: '16px',
  },
  modalHeader: {
    padding: '20px',
    background: 'linear-gradient(45deg, #8b5cf6, #ec4899, #f43f5e)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeButton: {
    background: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  chatContent: {
    padding: '16px',
    flex: 1,
    overflowY: 'auto',
    backgroundColor: '#f3f4f6',
  },
};
