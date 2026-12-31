import React from 'react';
import { createRoot } from 'react-dom/client';
import { TonicProvider } from '@tonic-ui/react';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TonicProvider
      colorMode={{ defaultValue: 'light' }}
      useCSSBaseline={true}
      useCSSVariables={true}
    >
      <App />
    </TonicProvider>
  </React.StrictMode>,
);
