import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import Root from './Root';
import ErrorBoundary from './ErrorBoundary';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <Root />
  </ErrorBoundary>
);

// Enregistrement du Service Worker (PWA — installable + offline)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swUrl = `${process.env.PUBLIC_URL || ''}/service-worker.js`;
    navigator.serviceWorker.register(swUrl).catch(() => {});
  });
}
