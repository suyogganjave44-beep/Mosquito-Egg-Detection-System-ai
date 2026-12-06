import React from 'react';

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header role="banner" className="p-4 border-b">
        <nav role="navigation" aria-label="Primary Navigation">
          <h1 className="text-xl font-bold">MosquitoGuard AI</h1>
        </nav>
      </header>
      <main role="main" id="main-content" className="p-4">
        {children}
      </main>
      <footer role="contentinfo" className="p-4 border-t text-center text-xs text-gray-500">
        <p>"This application provides an estimated environmental risk based on environmental data. It is not a medical diagnosis."</p>
      </footer>
    </div>
  );
};
