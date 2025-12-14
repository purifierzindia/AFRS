import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { MainWebsite } from './pages/MainWebsite';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { NewROLandingPage } from './pages/NewROLandingPage';
import { AdminPanel } from './pages/AdminPanel';
import { ContentProvider } from './context/ContentContext';

function App() {
  return (
    <ContentProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainWebsite />} />
          <Route path="/service-landing" element={<ServiceLandingPage />} />
          <Route path="/buy-new-ro" element={<NewROLandingPage />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Router>
    </ContentProvider>
  );
}

export default App;