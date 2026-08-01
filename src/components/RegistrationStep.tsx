import React, { useState } from 'react';
import { Consultant } from '../types';
import { generateQRCodeSVG } from '../utils/qrGenerator';
import { CheckCircle2, Send, QrCode, Mail, MessageSquare, Download, ExternalLink, UserPlus, Shield, Clock } from 'lucide-react';

interface RegistrationStepProps {
  onRegistrationSuccess: (consultant: Consultant, acceptanceUrl: string) => void;
  goToAcceptance: (token: string) => void;
}

export const RegistrationStep: React.FC<RegistrationStepProps> = ({
  onRegistrationSuccess,
  goToAcceptance
}) => {
  const [formData, setFormData] = useState({
    name: 'Dr. Vikramaditya Roy',
    email: 'vikram.roy@example.com',
    mobile: '+919820011223',
    address: '45 Green Energy Enclave',
    city: 'New Delhi',
    state: 'Delhi',
    country: 'India',
    profession: 'Energy & Sustainability Specialist',
    referralCode: 'XYLEM-NETZERO-2026'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredConsultant, setRegisteredConsultant] = useState<Consultant | null>(null);
  const [generatedAcceptanceUrl, setGeneratedAcceptanceUrl] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/consultants/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setRegisteredConsultant(data.consultant);
      setGeneratedAcceptanceUrl(data.acceptanceUrl);
      onRegistrationSuccess(data.consultant, data.acceptanceUrl);
    } catch (err: any) {
      setError(err.message || 'Error processing registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="registration-section" className="space-y-8">
      {/* Intro Banner */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="max-w-4xl">
          <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Steps 1 - 8: Automated Registration & Appointment Generation
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mb-2 font-sans">
            Recruit Net Zero Consultants at Scale
          </h2>
          <p className="text-emerald-100/90 text-sm leading-relaxed">
            Register new Ecopoly Net Zero Consultants without manual intervention. The automation engine instantly generates sequential Consultant IDs, Appointment IDs, 64-char security tokens, downloadable appointment letters with QR codes, and dispatches email & WhatsApp notifications.
          </p>

          <div className="mt-4 pt-3 border-t border-emerald-800/80 flex flex-wrap items-center gap-4 text-xs text-emerald-200">
            <span className="font-semibold text-white">Ecopoly Admin Desk:</span>
            <span className="font-mono text-emerald-300">admin@ecopoly.org</span>
            <span className="text-emerald-500">•</span>
            <span className="font-mono text-emerald-300 font-bold">+91 9344621432</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Step 1 Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900">Consultant Registration</h3>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-medium border border-emerald-200">
              No Manual Touch
            </span>
          </div>

          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                placeholder="Dr. Full Name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  placeholder="consultant@domain.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Mobile Number *
                </label>
                <input
                  type="text"
                  name="mobile"
                  required
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Street Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                placeholder="Suite, Street Name, Area"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Profession / Domain
                </label>
                <input
                  type="text"
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g. Energy Auditor, ESG Analyst"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Referral Code
                </label>
                <input
                  type="text"
                  name="referralCode"
                  value={formData.referralCode}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500 uppercase font-mono"
                />
              </div>
            </div>

            <button
              id="submit-registration-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Generating IDs & Dispatching...</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Register & Auto-Generate Appointment</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Step 2-8 Output & Live Generated Letter */}
        <div className="lg:col-span-7 space-y-6">
          {registeredConsultant ? (
            <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-md space-y-6 animate-fadeIn">
              
              {/* Success Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl p-4 gap-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-950">
                      Automation Executed Successfully!
                    </h4>
                    <p className="text-xs text-emerald-800">
                      Consultant registered, IDs created, Drive PDF generated, Email & WhatsApp sent.
                    </p>
                  </div>
                </div>

                <button
                  id="test-acceptance-btn"
                  onClick={() => goToAcceptance(registeredConsultant.token)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 shadow-sm"
                >
                  <span>Test Acceptance Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* ID Metadata Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-semibold uppercase block text-[10px]">Consultant ID</span>
                  <span className="font-mono font-bold text-emerald-700 text-sm">{registeredConsultant.id}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-semibold uppercase block text-[10px]">Appointment ID</span>
                  <span className="font-mono font-bold text-slate-800 text-sm">{registeredConsultant.appointmentId}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-semibold uppercase block text-[10px]">Issue Date</span>
                  <span className="font-semibold text-slate-800 text-sm">{registeredConsultant.issueDate}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-semibold uppercase block text-[10px]">30-Day Expiry</span>
                  <span className="font-semibold text-rose-600 text-sm">{registeredConsultant.expiryDate}</span>
                </div>
              </div>

              {/* Simulated Notification Feeds */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Gmail API Dispatch */}
                <div className="bg-slate-900 text-slate-200 p-4 rounded-xl space-y-2 border border-slate-800">
                  <div className="flex items-center justify-between text-emerald-400 font-bold border-b border-slate-800 pb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" /> Gmail API Dispatch
                    </span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800">DELIVERED</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    <strong>To:</strong> {registeredConsultant.email}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    <strong>Subject:</strong> Official Appointment: Ecopoly Net Zero Consultant ({registeredConsultant.id})
                  </p>
                  <div className="p-2 bg-slate-950 rounded text-slate-400 text-[10px] font-mono leading-relaxed truncate">
                    Includes PDF Attachment + Acceptance Token Link: https://ecopoly.org/consultant/accept/{registeredConsultant.token.substring(0, 16)}...
                  </div>
                </div>

                {/* WhatsApp Dispatch */}
                <div className="bg-emerald-950 text-emerald-100 p-4 rounded-xl space-y-2 border border-emerald-900">
                  <div className="flex items-center justify-between text-emerald-300 font-bold border-b border-emerald-900 pb-1.5">
                    <span className="flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" /> WhatsApp API Dispatch
                    </span>
                    <span className="text-[10px] bg-emerald-900 text-emerald-300 px-2 py-0.5 rounded border border-emerald-700">DELIVERED</span>
                  </div>
                  <p className="text-[11px]">
                    <strong>To:</strong> {registeredConsultant.mobile}
                  </p>
                  <div className="p-2 bg-emerald-900/60 rounded text-emerald-200 text-[10px] font-mono leading-relaxed">
                    Congratulations {registeredConsultant.name}! ID: {registeredConsultant.id}. Accept appointment & unlock learning hub: https://ecopoly.org/accept/{registeredConsultant.token.substring(0, 12)}...
                  </div>
                </div>
              </div>

              {/* Printable Appointment Letter Preview */}
              <div className="bg-slate-50 border border-slate-300 rounded-xl p-6 space-y-4 shadow-inner relative">
                <div className="flex justify-between items-start border-b border-slate-300 pb-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900 font-serif tracking-tight">
                      ECOPOLY NET ZERO CONSULTANT APPOINTMENT
                    </h2>
                    <p className="text-xs text-emerald-800 font-semibold mt-0.5">
                      Promoted by Xylem Foundations | https://ecopoly.org
                    </p>
                  </div>
                  <div
                    className="p-1 bg-white rounded border border-slate-200 shadow-sm"
                    dangerouslySetInnerHTML={{
                      __html: generateQRCodeSVG(generatedAcceptanceUrl, 100)
                    }}
                  />
                </div>

                <div className="text-xs text-slate-700 space-y-2 font-serif leading-relaxed">
                  <div className="flex justify-between font-mono text-[11px] text-slate-600 bg-white p-2 rounded border border-slate-200">
                    <span><strong>Consultant ID:</strong> {registeredConsultant.id}</span>
                    <span><strong>Appointment ID:</strong> {registeredConsultant.appointmentId}</span>
                  </div>

                  <p><strong>To:</strong> {registeredConsultant.name}</p>
                  <p><strong>Profession:</strong> {registeredConsultant.profession} | <strong>Location:</strong> {registeredConsultant.city}, {registeredConsultant.country}</p>

                  <p className="pt-2">
                    We are pleased to formally appoint you as an Official <strong>Ecopoly Net Zero Consultant</strong>. In this role, you are authorized to represent Ecopoly.org and Xylem Foundations in guiding commercial enterprises, institutions, and communities toward carbon footprint reduction, GHG protocol compliance, and energy optimization.
                  </p>

                  <p>
                    Please review and accept your appointment within <strong>30 days of issue</strong> ({registeredConsultant.expiryDate}) using your secure acceptance link:
                  </p>

                  <div className="p-2.5 bg-emerald-50 rounded-lg border border-emerald-200 font-mono text-[11px] text-emerald-900 break-all">
                    {generatedAcceptanceUrl}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-300 pt-3 text-[11px] text-slate-500 font-sans">
                  <span>Issued automatically by Ecopoly Automation Engine</span>
                  <button
                    onClick={() => window.print()}
                    className="flex items-center space-x-1 text-slate-700 hover:text-slate-900 font-semibold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            /* Placeholder state before registration */
            <div className="bg-slate-50 rounded-2xl p-8 border border-dashed border-slate-300 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <Shield className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto">
                <h3 className="text-lg font-bold text-slate-800">
                  Ready for Instant Automated Onboarding
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Fill in the registration form on the left to trigger the full automated onboarding pipeline: auto ID increment, Drive PDF generation, 64-char token creation, and email/WhatsApp dispatch.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left pt-4 max-w-lg mx-auto text-xs">
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="font-bold text-emerald-700 block">Step 2</span>
                  <span className="text-slate-600">Auto Consultant ID</span>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="font-bold text-emerald-700 block">Step 3 & 4</span>
                  <span className="text-slate-600">APT ID & Token</span>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="font-bold text-emerald-700 block">Step 5 & 6</span>
                  <span className="text-slate-600">Letter & Drive PDF</span>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="font-bold text-emerald-700 block">Step 7 & 8</span>
                  <span className="text-slate-600">Email & WhatsApp</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
