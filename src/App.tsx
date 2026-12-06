import React from 'react';
import { MainLayout } from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <MainLayout>
      <div role="application" aria-label="MosquitoGuard AI Dashboard">
        <Dashboard />
      </div>
    </MainLayout>
  );
}
export default App;
