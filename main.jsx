import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import './animations.css';

console.log('🚀 Zero-Carbon Platform Starting...');
console.log('✓ React imported');
console.log('✓ ReactDOM imported');
console.log('✓ App component imported');
console.log('✓ LanguageProvider imported');
console.log('✓ Animations CSS imported');

const rootElement = document.getElementById('root');
console.log('✓ Root element:', rootElement);

if (!rootElement) {
  console.error('❌ ERROR: Root element not found!');
} else {
  try {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </React.StrictMode>
    );
    console.log('✅ React app rendered successfully');
  } catch (error) {
    console.error('❌ ERROR rendering React app:', error);
  }
}
