import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { EncomendasPage } from './pages/EncomendasPage';
import { AdminPage } from './pages/AdminPage';
import { OrderDrawer } from './components/global/OrderDrawer';
import { FloatingCartButton } from './components/global/FloatingCartButton';
import { AddedItemToast } from './components/global/AddedItemToast';
import { RouteMetadataManager } from './components/global/RouteMetadataManager';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <RouteMetadataManager />
      <AddedItemToast />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/encomendas" element={<EncomendasPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FloatingCartButton />
      <OrderDrawer />
    </BrowserRouter>
  );
};

export default App;
