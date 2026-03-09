import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const LiveChat = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const text = {
    title: language === 'de' ? 'Live Chat' : 'Live Chat',
    subtitle: language === 'de' ? 'Wir sind hier um zu helfen' : 'We\'re here to help',
    placeholder: language === 'de' ? 'Nachricht eingeben...' : 'Type a message...',
    send: language === 'de' ? 'Senden' : 'Send',
    online: language === 'de' ? 'Online' : 'Online',
    typing: language === 'de' ? 'tippt...' : 'typing...',
    welcome: language === 'de' 
      ? 'Hallo! 👋 Willkommen bei Zero-Carbon. Wie kann ich Ihnen heute helfen?'
      : 'Hello! 👋 Welcome to Zero-Carbon. How can I help you today?',
    quickReplies: language === 'de'
      ? ['Preise & Pläne', 'Technische Fragen', 'Nachhaltigkeit', 'Mit Vertrieb sprechen']
      : ['Pricing & Plans', 'Technical Questions', 'Sustainability', 'Talk to Sales'],
    autoResponses: {
      pricing: language === 'de'
        ? 'Unsere Preispläne beginnen bei €9.99/Monat. Besuchen Sie unsere Preisseite für Details: #platform-pricing'
        : 'Our pricing plans start at €9.99/month. Visit our pricing page for details: #platform-pricing',
      technical: language === 'de'
        ? 'Für technische Fragen schauen Sie bitte in unsere API-Dokumentation oder kontaktieren Sie support@zero-carbon.de'
        : 'For technical questions, please check our API documentation or contact support@zero-carbon.de',
      sustainability: language === 'de'
        ? 'Wir sind 100% CO₂-neutral! Erfahren Sie mehr über unser Nachhaltigkeitsengagement: #sustainability'
        : 'We\'re 100% carbon neutral! Learn more about our sustainability commitment: #sustainability',
      sales: language === 'de'
        ? 'Ich verbinde Sie mit unserem Vertriebsteam. Kontaktieren Sie partnerships@zero-carbon.de oder rufen Sie uns an: +49 (0)176 47106180'
        : 'I\'ll connect you with our sales team. Contact partnerships@zero-carbon.de or call us: +49 (0)176 47106180',
    },
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = {
        id: Date.now(),
        text: text.welcome,
        sender: 'agent',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    simulateAgentResponse(inputValue);
  };

  const simulateAgentResponse = (userInput) => {
    setIsTyping(true);

    setTimeout(() => {
      let responseText = '';
      const lowerInput = userInput.toLowerCase();

      if (lowerInput.includes('pric') || lowerInput.includes('cost') || lowerInput.includes('plan') || lowerInput.includes('preis')) {
        responseText = text.autoResponses.pricing;
      } else if (lowerInput.includes('tech') || lowerInput.includes('api') || lowerInput.includes('sdk') || lowerInput.includes('integration')) {
        responseText = text.autoResponses.technical;
      } else if (lowerInput.includes('sustain') || lowerInput.includes('carbon') || lowerInput.includes('green') || lowerInput.includes('nachhaltig')) {
        responseText = text.autoResponses.sustainability;
      } else if (lowerInput.includes('sales') || lowerInput.includes('buy') || lowerInput.includes('purchase') || lowerInput.includes('vertrieb')) {
        responseText = text.autoResponses.sales;
      } else {
        responseText = language === 'de'
          ? 'Vielen Dank für Ihre Nachricht! Ein Teammitglied wird sich in Kürze bei Ihnen melden. In der Zwischenzeit können Sie auch contact@zero-carbon.de eine E-Mail senden.'
          : 'Thank you for your message! A team member will get back to you shortly. In the meantime, you can also email us at contact@zero-carbon.de';
      }

      const agentMessage = {
        id: Date.now(),
        text: responseText,
        sender: 'agent',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (reply) => {
    setInputValue(reply);
    setTimeout(() => handleSend(), 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString(language === 'de' ? 'de-DE' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!isOpen) return null;

  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(4px)',
      zIndex: 10000,
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      padding: '1rem',
      animation: 'fadeIn 0.2s ease-out',
    },
    chatWindow: {
      width: '380px',
      maxWidth: '100%',
      height: '600px',
      maxHeight: 'calc(100vh - 2rem)',
      backgroundColor: theme === 'light' ? '#FFFFFF' : '#191919',
      borderRadius: '16px',
      boxShadow: theme === 'light'
        ? '0 8px 32px rgba(0, 0, 0, 0.12)'
        : '0 8px 32px rgba(0, 0, 0, 0.6)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      animation: 'slideInUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    header: {
      padding: '1.25rem 1.5rem',
      background: 'linear-gradient(135deg, #00c49a 0%, #00846c 100%)',
      color: '#FFFFFF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    headerInfo: {
      flex: 1,
    },
    headerTitle: {
      fontSize: '18px',
      fontWeight: '600',
      marginBottom: '0.25rem',
    },
    headerSubtitle: {
      fontSize: '13px',
      opacity: 0.9,
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    onlineIndicator: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: '#00eaaf',
      boxShadow: '0 0 8px rgba(0, 234, 175, 0.6)',
      animation: 'pulse 2s ease-in-out infinite',
    },
    closeButton: {
      width: '32px',
      height: '32px',
      borderRadius: '8px',
      border: 'none',
      background: 'rgba(255, 255, 255, 0.2)',
      color: '#FFFFFF',
      fontSize: '20px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
    },
    messagesContainer: {
      flex: 1,
      overflowY: 'auto',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    },
    message: (sender) => ({
      display: 'flex',
      flexDirection: 'column',
      alignItems: sender === 'user' ? 'flex-end' : 'flex-start',
      gap: '0.25rem',
    }),
    messageBubble: (sender) => ({
      maxWidth: '75%',
      padding: '0.875rem 1.125rem',
      borderRadius: sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
      backgroundColor: sender === 'user'
        ? '#00c49a'
        : (theme === 'light' ? '#F5F5F7' : '#2C2C2E'),
      color: sender === 'user' ? '#FFFFFF' : (theme === 'light' ? '#1D1D1F' : '#F5F5F7'),
      fontSize: '15px',
      lineHeight: '1.4',
      wordWrap: 'break-word',
      animation: 'fadeInUp 0.3s ease-out',
    }),
    messageTime: {
      fontSize: '12px',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
      paddingLeft: '0.5rem',
      paddingRight: '0.5rem',
    },
    typingIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.875rem 1.125rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#2C2C2E',
      borderRadius: '16px 16px 16px 4px',
      maxWidth: '75px',
    },
    typingDot: (delay) => ({
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: theme === 'light' ? '#86868B' : '#6E6E73',
      animation: `bounce 1.4s ease-in-out ${delay}s infinite`,
    }),
    quickRepliesContainer: {
      padding: '0 1.5rem 1rem',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
    },
    quickReplyButton: {
      padding: '0.5rem 0.875rem',
      fontSize: '13px',
      fontWeight: '500',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#2C2C2E',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'}`,
      borderRadius: '20px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      whiteSpace: 'nowrap',
    },
    inputContainer: {
      padding: '1rem 1.5rem',
      borderTop: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)'}`,
      display: 'flex',
      gap: '0.75rem',
      alignItems: 'center',
    },
    input: {
      flex: 1,
      padding: '0.875rem 1.125rem',
      fontSize: '15px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#2C2C2E',
      border: 'none',
      borderRadius: '12px',
      outline: 'none',
      resize: 'none',
      fontFamily: 'inherit',
    },
    sendButton: {
      width: '44px',
      height: '44px',
      borderRadius: '12px',
      border: 'none',
      background: inputValue.trim() ? 'linear-gradient(135deg, #00c49a 0%, #00846c 100%)' : (theme === 'light' ? '#E5E5EA' : '#3A3A3C'),
      color: inputValue.trim() ? '#FFFFFF' : (theme === 'light' ? '#86868B' : '#6E6E73'),
      fontSize: '20px',
      cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
      flexShrink: 0,
    },
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-8px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <div 
        style={styles.overlay}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div style={styles.chatWindow} onClick={(e) => e.stopPropagation()}>
          <div style={styles.header}>
            <div style={styles.headerInfo}>
              <div style={styles.headerTitle}>{text.title}</div>
              <div style={styles.headerSubtitle}>
                <span style={styles.onlineIndicator}></span>
                {text.online}
              </div>
            </div>
            <button
              style={styles.closeButton}
              onClick={onClose}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div style={styles.messagesContainer}>
            {messages.map((message) => (
              <div key={message.id} style={styles.message(message.sender)}>
                <div style={styles.messageBubble(message.sender)}>
                  {message.text}
                </div>
                <div style={styles.messageTime}>
                  {formatTime(message.timestamp)}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={styles.message('agent')}>
                <div style={styles.typingIndicator}>
                  <div style={styles.typingDot(0)}></div>
                  <div style={styles.typingDot(0.2)}></div>
                  <div style={styles.typingDot(0.4)}></div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div style={styles.quickRepliesContainer}>
              {text.quickReplies.map((reply, index) => (
                <button
                  key={index}
                  style={styles.quickReplyButton}
                  onClick={() => handleQuickReply(reply)}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = theme === 'light' ? 'rgba(0, 196, 154, 0.1)' : 'rgba(0, 196, 154, 0.15)';
                    e.target.style.borderColor = '#00c49a';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = theme === 'light' ? '#F5F5F7' : '#2C2C2E';
                    e.target.style.borderColor = theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          <div style={styles.inputContainer}>
            <textarea
              ref={inputRef}
              style={styles.input}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={text.placeholder}
              rows={1}
              maxLength={500}
            />
            <button
              style={styles.sendButton}
              onClick={handleSend}
              disabled={!inputValue.trim()}
              onMouseEnter={(e) => {
                if (inputValue.trim()) {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 4px 12px rgba(0, 196, 154, 0.3)';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = 'none';
              }}
              aria-label={text.send}
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LiveChat;
