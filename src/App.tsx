/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { Navbar } from './components/layout/Navbar';
import { Dashboard } from './components/dashboard/Dashboard';
import { ModuleView } from './components/modules/ModuleView';
import { TopicDetail } from './components/modules/TopicDetail';
import { MockTestSection } from './components/modules/MockTestSection';
import { PreviousPapersSection } from './components/modules/PreviousPapersSection';
import { AuthScreen } from './components/auth/AuthScreen';
import { Loader2 } from 'lucide-react';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main className="container mx-auto px-4 md:px-8 pt-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/mock-tests" element={<MockTestSection />} />
          <Route path="/previous-papers" element={<PreviousPapersSection />} />
          <Route path="/:categoryId" element={<ModuleView />} />
          <Route path="/:categoryId/:topicId" element={<TopicDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      
      {/* Mobile Bottom Navigation (Optional but good for mobile-first) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-lg border-t flex items-center justify-around px-4 z-40">
         {/* Simple mobile tabs could go here */}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
