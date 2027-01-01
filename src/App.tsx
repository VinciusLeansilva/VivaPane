import React, { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { OrderDrawer } from './components/global/OrderDrawer';
import { FloatingCartButton } from './components/global/FloatingCartButton';
import { AddedItemToast } from './components/global/AddedItemToast';
import { ErrorBoundary } from './components/global/ErrorBoundary';
import { PublishedContentLoader } from './components/global/PublishedContentLoader';
import { RouteMetadataManager } from './components/global/RouteMetadataManager';

const EncomendasPage = lazy(() =>
  import('./pages/EncomendasPage').then((m) => ({ default: m.EncomendasPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <PublishedContentLoader />
          <RouteMetadataManager />
          <AddedItemToast />
          <Suspense fallback={<div className="min-h-screen bg-cream" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/encomendas" element={<EncomendasPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <FloatingCartButton />
          <OrderDrawer />
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
};

export default App;
