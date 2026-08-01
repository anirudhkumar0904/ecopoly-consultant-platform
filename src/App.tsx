import React, { useState, useEffect } from 'react';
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

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('registration');
  const [consultants, setConsultants] = useState<Consultant[]>(INITIAL_CONSULTANTS);
  const [selectedTokenForAcceptance, setSelectedTokenForAcceptance] = useState<string>('');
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

  // When new consultant registers
  const handleRegistrationSuccess = (newConsultant: Consultant, acceptanceUrl: string) => {
    setConsultants(prev => [newConsultant, ...prev]);
    setSelectedTokenForAcceptance(newConsultant.token);
    setCurrentConsultant(newConsultant);
  };

  // Navigate directly to Acceptance portal with token
  const handleGoToAcceptance = (token: string) => {
    setSelectedTokenForAcceptance(token);
    setActiveTab('acceptance');
  };

  // When appointment is accepted
  const handleAcceptanceSuccess = (acceptedConsultant: Consultant) => {
    setConsultants(prev =>
      prev.map(c => (c.id === acceptedConsultant.id ? acceptedConsultant : c))
    );
    setCurrentConsultant(acceptedConsultant);
  };

  const pendingCount = consultants.filter(c => c.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col lg:flex-row antialiased selection:bg-emerald-500 selection:text-white">
      {/* Left Vertical Sidebar Navigation */}
      <SidebarNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingCount={pendingCount}
      />

      {/* Main Content Workspace on the Right */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          {activeTab === 'registration' && (
            <RegistrationStep
              onRegistrationSuccess={handleRegistrationSuccess}
              goToAcceptance={handleGoToAcceptance}
            />
          )}

          {activeTab === 'acceptance' && (
            <AcceptancePortal
              tokenFromProps={selectedTokenForAcceptance}
              onAcceptanceSuccess={handleAcceptanceSuccess}
              goToLearningHub={() => setActiveTab('learning')}
            />
          )}

          {activeTab === 'learning' && (
            <LearningHub currentConsultant={currentConsultant} />
          )}

          {activeTab === 'tasks' && (
            <TaskEngineAndMall
              consultants={consultants}
              currentConsultant={currentConsultant}
            />
          )}

          {activeTab === 'crm' && (
            <AdminDashboard
              mode="crm"
              consultants={consultants}
              onConsultantsUpdate={setConsultants}
              goToAcceptance={handleGoToAcceptance}
            />
          )}

          {activeTab === 'admin' && (
            <AdminDashboard
              mode="admin"
              consultants={consultants}
              onConsultantsUpdate={setConsultants}
              goToAcceptance={handleGoToAcceptance}
            />
          )}

          {activeTab === 'ai' && <AIAssistant />}

          {activeTab === 'workflow' && <WorkflowDiagram />}

          {activeTab === 'code' && <CodeExporter />}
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
