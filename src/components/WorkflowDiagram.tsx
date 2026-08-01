import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight, Server, FileText, Database, Mail, Smartphone, Lock, Award, LayoutDashboard, Cpu } from 'lucide-react';

export const WorkflowDiagram: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<number>(1);

  const steps = [
    {
      num: 1,
      title: 'Consultant Registration',
      subtitle: 'Front-End Capture',
      icon: FileText,
      tech: 'NING / React Form',
      desc: 'Collects Consultant Name, Email, Mobile, Address, City, State, Country, Profession, and Referral Code.'
    },
    {
      num: 2,
      title: 'Auto Consultant ID',
      subtitle: 'Sequential ID Generator',
      icon: Cpu,
      tech: 'Google Apps Script / Express',
      desc: 'Generates non-duplicating auto-incremented Consultant ID (e.g. ECO-NZC-2026-000001) using concurrency locks.'
    },
    {
      num: 3,
      title: 'Appointment ID',
      subtitle: 'Unique Appointment Ref',
      icon: FileText,
      tech: 'Apps Script Engine',
      desc: 'Generates structured Appointment ID (e.g. APT-20260727-000001) mapped to registration timestamp.'
    },
    {
      num: 4,
      title: '64-Char Acceptance Token',
      subtitle: 'Cryptographic Security',
      icon: Lock,
      tech: 'Crypto Engine',
      desc: 'Generates random 64-character acceptance token with strict 30-day expiry enforcement.'
    },
    {
      num: 5,
      title: 'Appointment Letter Populate',
      subtitle: 'Doc Template Engine',
      icon: FileText,
      tech: 'Google Docs API',
      desc: 'Populates appointment letter template with Consultant ID, Appointment ID, Expiry, Acceptance URL, and QR Code.'
    },
    {
      num: 6,
      title: 'PDF Generation & Drive Save',
      subtitle: 'Cloud Document Storage',
      icon: Database,
      tech: 'Google Drive API',
      desc: 'Renders printable PDF and automatically files it in the Drive folder "Consultant Appointments".'
    },
    {
      num: 7,
      title: 'Automated Email Dispatch',
      subtitle: 'Gmail Dispatcher',
      icon: Mail,
      tech: 'Gmail API',
      desc: 'Emails consultant automatically with attached Appointment Letter PDF, Acceptance Link, and Learning Overview.'
    },
    {
      num: 8,
      title: 'WhatsApp Message Dispatch',
      subtitle: 'Instant Mobile Alert',
      icon: Smartphone,
      tech: 'WhatsApp Business API',
      desc: 'Sends congratulatory WhatsApp message containing Consultant ID and direct Acceptance Link.'
    },
    {
      num: 9,
      title: 'Acceptance Page Portal',
      subtitle: 'ecopoly.org/accept/{TOKEN}',
      icon: ShieldCheck,
      tech: 'Token-Auth Portal',
      desc: 'Consultant reviews terms, ticks checkboxes, types legal name, draws canvas signature, and verifies OTP.'
    },
    {
      num: 10,
      title: 'Audit Trail Capture',
      subtitle: 'Compliance & Telemetry',
      icon: Server,
      tech: 'Security Auditor',
      desc: 'Captures timestamp, IP address, browser/userAgent, device type, location, and digital signature hash.'
    },
    {
      num: 11,
      title: 'Google Sheet CRM Sync',
      subtitle: 'CRM Database Update',
      icon: Database,
      tech: 'Google Sheets API',
      desc: 'Automatically updates status to "Accepted" across all CRM columns in real time.'
    },
    {
      num: 12,
      title: 'Digital Asset Kit Release',
      subtitle: 'Kit Number Allocation',
      icon: Award,
      tech: 'Kit Engine',
      desc: 'Allocates sequential Kit Number (e.g. #000001) and emails Digital Handbook, Flyers, Presentations, and Forms.'
    },
    {
      num: 13,
      title: 'Learning Hub Enablement',
      subtitle: 'Course Access Grant',
      icon: Award,
      tech: 'Ecopoly LMS',
      desc: 'Unlocks Net Zero Consultant Courses: ESG, Carbon, Energy, Sales, and Green Credits Exchange.'
    },
    {
      num: 14,
      title: 'Welcome Notifications',
      subtitle: 'Activation Dispatch',
      icon: Mail,
      tech: 'Gmail + WhatsApp API',
      desc: 'Dispatches formal Welcome Email and WhatsApp notification confirming full consultant activation.'
    },
    {
      num: 15,
      title: 'Admin Command Alert',
      subtitle: 'Administrator Dashboard',
      icon: LayoutDashboard,
      tech: 'Live Dashboard',
      desc: 'Notifies Administrator via Email, WhatsApp, and live badge update on CRM Command Center.'
    }
  ];

  return (
    <div id="architecture-section" className="space-y-8">
      {/* Banner */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <Server className="w-4 h-4 text-emerald-300" />
          End-to-End Enterprise Architecture
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
          15-Step Automated Consultant Onboarding Workflow
        </h2>
        <p className="text-emerald-100/90 text-sm mt-1 max-w-2xl leading-relaxed">
          Interactive workflow diagram mapping every stage from initial NING registration to Google Apps Script processing, token security, PDF generation, and consultant activation.
        </p>
      </div>

      {/* Grid of 15 Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {steps.map((step) => {
          const IconComp = step.icon;
          const isSelected = selectedStep === step.num;

          return (
            <button
              key={step.num}
              onClick={() => setSelectedStep(step.num)}
              className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between h-36 ${
                isSelected
                  ? 'bg-emerald-900 text-white border-emerald-500 ring-2 ring-emerald-400/50 shadow-lg'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className={`text-[10px] font-extrabold font-mono px-2 py-0.5 rounded ${
                  isSelected ? 'bg-emerald-800 text-emerald-200' : 'bg-slate-100 text-slate-600'
                }`}>
                  STEP {step.num}
                </span>
                <IconComp className={`w-4 h-4 ${isSelected ? 'text-emerald-300' : 'text-slate-400'}`} />
              </div>

              <div>
                <h4 className="text-xs font-bold line-clamp-1">{step.title}</h4>
                <p className={`text-[10px] truncate ${isSelected ? 'text-emerald-200' : 'text-slate-500'}`}>
                  {step.subtitle}
                </p>
              </div>

              <div className="text-[9px] font-mono opacity-80 border-t border-current/20 pt-1">
                {step.tech}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Step Detail Panel */}
      {selectedStep && (
        <div className="bg-white rounded-2xl p-6 border border-emerald-300 shadow-md space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center justify-center text-lg">
                {selectedStep}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {steps[selectedStep - 1].title}
                </h3>
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 font-mono">
                  Engine: {steps[selectedStep - 1].tech}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              {selectedStep > 1 && (
                <button
                  onClick={() => setSelectedStep(s => Math.max(1, s - 1))}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg"
                >
                  ← Previous Step
                </button>
              )}
              {selectedStep < 15 && (
                <button
                  onClick={() => setSelectedStep(s => Math.min(15, s + 1))}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg flex items-center gap-1"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed font-sans">
            {steps[selectedStep - 1].desc}
          </p>
        </div>
      )}
    </div>
  );
};
