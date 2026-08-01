import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SidebarNav } from './components/SidebarNav';
import { RegistrationStep } from './components/RegistrationStep';
import { AcceptancePortal } from './components/AcceptancePortal';
import { LearningHub } from './components/LearningHub';
import { TaskEngineAndMall } from './components/TaskEngineAndMall';
import { AdminDashboard } from './components/AdminDashboard';
import { AIAssistant } from './components/AIAssistant';
import { WorkflowDiagram } from './components/WorkflowDiagram';
import { CodeExporter } from './components/CodeExporter';
import { Consultant } from './types';
import { INITIAL_CONSULTANTS } from './data/mockData';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { ConsultantRoute, AdminRoute, SuperAdminRoute } from './components/auth/RoleRoute';

function AppLayout() {
  const [consultants, setConsultants] = useState<Consultant[]>(INITIAL_CONSULTANTS);
  const [currentConsultant, setCurrentConsultant] = useState<Consultant | null>(INITIAL_CONSULTANTS[0]);

  // Fetch consultants list from backend API
  const fetchConsultants = async () => {
    try {
      const res = await fetch('/api/consultants');
      const data = await res.json();
      if (data.consultants && data.consultants.length > 0) {
        setConsultants(data.consultants);
      }
    } catch (err) {
      console.error('Failed to fetch consultants list from backend:', err);
    }
  };

  useEffect(() => {
    fetchConsultants();
  }, []);

  const pendingCount = consultants.filter(c => c.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col lg:flex-row antialiased selection:bg-emerald-500 selection:text-white">
      {/* Left Vertical Sidebar Navigation */}
      <SidebarNav pendingCount={pendingCount} />

      {/* Main Content Workspace on the Right */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegistrationStep onRegistrationSuccess={() => {}} goToAcceptance={() => {}} />} />
            <Route path="/consultant/accept/:token" element={
              <AcceptancePortal 
                onAcceptanceSuccess={() => {
                  fetchConsultants();
                }} 
                goToLearningHub={() => {}} 
              />
            } />
            
            {/* Protected Role-Based Routes */}
            <Route element={<ConsultantRoute />}>
              <Route path="/learning" element={<LearningHub currentConsultant={currentConsultant} />} />
              <Route path="/tasks" element={<TaskEngineAndMall consultants={consultants} currentConsultant={currentConsultant} />} />
              <Route path="/ai" element={<AIAssistant />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminDashboard mode="admin" consultants={consultants} onConsultantsUpdate={setConsultants} goToAcceptance={() => {}} />} />
              <Route path="/crm" element={<AdminDashboard mode="crm" consultants={consultants} onConsultantsUpdate={setConsultants} goToAcceptance={() => {}} />} />
              <Route path="/workflow" element={<WorkflowDiagram />} />
              <Route path="/code" element={<CodeExporter />} />
            </Route>

            {/* Default Route */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-5 text-xs mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-white">ECOPOLY.ORG</span>
              <span className="text-slate-600">•</span>
              <span>Promoted by <strong>Xylem Foundations</strong></span>
            </div>

            <div className="flex items-center space-x-4 text-slate-500">
              <span>Net Zero Consultant Onboarding Engine v2.4</span>
              <span>•</span>
              <span className="text-emerald-400 font-medium">Scalable to 100,000+ Consultants</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
