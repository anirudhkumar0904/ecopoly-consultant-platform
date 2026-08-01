import React, { useState } from 'react';
import { NetZeroProject, KitForm, KitEBrochure, KitNewsletter, KitRelationshipTool } from '../types';
import { FileText, Download, Share2, Mail, CheckCircle2, Sparkles, Building, Layers, Send, Copy, ExternalLink, Calculator, BookOpen, ShieldCheck, Award, X, ChevronRight } from 'lucide-react';

interface ProjectKitModalProps {
  project: NetZeroProject;
  onClose: () => void;
}

export const ProjectKitModal: React.FC<ProjectKitModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'forms' | 'ebrochures' | 'newsletters' | 'tools'>('forms');
  const [activeFormToFill, setActiveFormToFill] = useState<KitForm | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [formSubmittedMsg, setFormSubmittedMsg] = useState('');

  const [activeNewsletterToPreview, setActiveNewsletterToPreview] = useState<KitNewsletter | null>(null);
  const [newsletterSentMsg, setNewsletterSentMsg] = useState('');

  const [activeToolToLaunch, setActiveToolToLaunch] = useState<KitRelationshipTool | null>(null);
  const [copiedLink, setCopiedLink] = useState('');

  // ROI Calculator internal state
  const [roiAnnualSpend, setRoiAnnualSpend] = useState('2500000');
  const [roiEnergySavingPct, setRoiEnergySavingPct] = useState('18');

  const kit = project.digitalKit || {
    kitName: `${project.title} Launch Kit`,
    version: 'v2026.1',
    forms: [
      { id: 'KIT-FORM-GEN-1', title: 'On-site Energy & Baseline Data Intake Form', type: 'Data Intake', description: 'Record fuel invoices, generator runtime logs, and electricity sub-meter readings.', fieldsCount: 10, status: 'Ready' },
      { id: 'KIT-FORM-GEN-2', title: 'Facility Inspection & Thermal Leak Checklist', type: 'Audit Checklist', description: 'Log thermal insulation defects, steam leaks, and boiler efficiency parameters.', fieldsCount: 8, status: 'Ready' }
    ],
    eBrochures: [
      { id: 'KIT-BRO-GEN-1', title: `${project.category} Executive Presentation E-Brochure`, description: 'Co-branded 12-page PDF brochure detailing decarbonization ROI and regulatory compliance.', format: 'PDF Brochure', fileSize: '3.8 MB' }
    ],
    newsletters: [
      { id: 'KIT-NEWS-GEN-1', title: 'Quarterly Net Zero Insights Digest', issue: 'Issue #01', topic: 'Carbon Accounting & Energy Efficiency', summary: 'Pre-formatted digital newsletter to email client facilities for advisory engagement.' }
    ],
    relationshipTools: [
      { id: 'KIT-TOOL-GEN-1', title: 'Client Engagement Agreement & Non-Disclosure Agreement (NDA)', toolType: 'Client Engagement Agreement & NDA', description: 'Legal terms of engagement and confidentiality agreement.' },
      { id: 'KIT-TOOL-GEN-2', title: 'CXO Board Kickoff Presentation Deck', toolType: 'Kickoff Deck', description: '12-slide executive presentation to align client leadership.' },
      { id: 'KIT-TOOL-GEN-3', title: 'Interactive Energy Conservation ROI Payback Calculator', toolType: 'ROI Calculator', description: 'Financial model calculating payback period for energy retrofits.' }
    ]
  };

  const handleCopyLink = (title: string) => {
    setCopiedLink(title);
    setTimeout(() => setCopiedLink(''), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmittedMsg(`Form "${activeFormToFill?.title}" successfully submitted & attached to project ${project.id}!`);
    setTimeout(() => {
      setFormSubmittedMsg('');
      setActiveFormToFill(null);
      setFormValues({});
    }, 2000);
  };

  const handleSendNewsletterToClients = (newsTitle: string) => {
    const clientListStr = project.clients ? project.clients.map(c => c.clientName).join(', ') : project.clientName;
    setNewsletterSentMsg(`Digital Newsletter "${newsTitle}" successfully dispatched via email to facility managers at: ${clientListStr}!`);
    setTimeout(() => setNewsletterSentMsg(''), 3500);
  };

  // ROI calculations
  const annualSpendNum = Number(roiAnnualSpend) || 0;
  const savingPctNum = Number(roiEnergySavingPct) || 0;
  const annualSavings = Math.round(annualSpendNum * (savingPctNum / 100));
  const projectCostEstimate = Math.round(annualSavings * 2.1); // approx payback ~2.1 years
  const co2OffsetTons = Math.round((annualSavings / 9.5) / 1000); // approx estimate

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden my-auto">
        
        {/* Header Banner */}
        <div className="bg-[#064e3b] text-white p-5 space-y-3 shrink-0 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-emerald-200 hover:text-white bg-emerald-900/60 p-1.5 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono font-bold bg-emerald-900/80 text-emerald-300 px-2.5 py-0.5 rounded uppercase tracking-wider border border-emerald-700">
              {project.id}
            </span>
            <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded border border-amber-500/40 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              Assigned Project Digital Launch Kit ({kit.version})
            </span>
          </div>

          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-white">{kit.kitName}</h3>
            <p className="text-xs text-emerald-100/90 mt-0.5 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-emerald-400" />
              <span>Project: <strong>{project.title}</strong> • Client: <strong>{project.clientName}</strong></span>
            </p>
          </div>

          {/* Quick Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
            <div className="bg-emerald-900/50 p-2 rounded-lg border border-emerald-700/50 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-300" />
              <div>
                <span className="text-[9.5px] text-emerald-200 block uppercase">Intake Forms</span>
                <span className="font-bold text-white">{kit.forms.length} Digital Tools</span>
              </div>
            </div>
            <div className="bg-emerald-900/50 p-2 rounded-lg border border-emerald-700/50 flex items-center gap-2">
              <Download className="w-4 h-4 text-emerald-300" />
              <div>
                <span className="text-[9.5px] text-emerald-200 block uppercase">E-Brochures</span>
                <span className="font-bold text-white">{kit.eBrochures.length} Collaterals</span>
              </div>
            </div>
            <div className="bg-emerald-900/50 p-2 rounded-lg border border-emerald-700/50 flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-300" />
              <div>
                <span className="text-[9.5px] text-emerald-200 block uppercase">Newsletters</span>
                <span className="font-bold text-white">{kit.newsletters.length} Client Issues</span>
              </div>
            </div>
            <div className="bg-emerald-900/50 p-2 rounded-lg border border-emerald-700/50 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <div>
                <span className="text-[9.5px] text-emerald-200 block uppercase">Launch Tools</span>
                <span className="font-bold text-white">{kit.relationshipTools.length} Decks & NDAs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Notifications inside Modal */}
        {copiedLink && (
          <div className="bg-emerald-600 text-white text-xs px-4 py-2 font-medium flex items-center justify-between shrink-0">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Shareable link for "{copiedLink}" copied to clipboard!
            </span>
            <span className="text-[10px] bg-emerald-800 px-2 py-0.5 rounded font-mono">Ready to email</span>
          </div>
        )}

        {newsletterSentMsg && (
          <div className="bg-slate-900 text-emerald-400 text-xs px-4 py-2 font-medium flex items-center justify-between shrink-0 border-b border-emerald-800">
            <span className="flex items-center gap-1.5">
              <Send className="w-4 h-4 text-emerald-400" />
              {newsletterSentMsg}
            </span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="bg-slate-100 border-b border-slate-200 px-5 pt-3 flex space-x-2 shrink-0 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('forms')}
            className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'forms'
                ? 'border-emerald-700 text-emerald-900 font-extrabold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>1. Audit Data Intake Forms ({kit.forms.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('ebrochures')}
            className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'ebrochures'
                ? 'border-emerald-700 text-emerald-900 font-extrabold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Download className="w-4 h-4 text-emerald-600" />
            <span>2. E-Brochures & Marketing ({kit.eBrochures.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('newsletters')}
            className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'newsletters'
                ? 'border-emerald-700 text-emerald-900 font-extrabold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Mail className="w-4 h-4 text-emerald-600" />
            <span>3. Newsletters & Client Updates ({kit.newsletters.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('tools')}
            className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'tools'
                ? 'border-emerald-700 text-emerald-900 font-extrabold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>4. Relationship & Launch Tools ({kit.relationshipTools.length})</span>
          </button>
        </div>

        {/* Tab Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">

          {/* TAB 1: AUDIT DATA INTAKE FORMS */}
          {activeTab === 'forms' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Interactive On-site Audit Data Intake Forms</h4>
                  <p className="text-xs text-slate-500">
                    Deploy these digital questionnaires when performing on-site client inspections or onboarding facility engineers.
                  </p>
                </div>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded">
                  Cloud Data Sync Enabled
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {kit.forms.map(form => (
                  <div key={form.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 hover:border-emerald-500 transition-all shadow-sm">
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded text-emerald-800 border border-slate-200">
                        {form.type}
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                        {form.fieldsCount} Data Fields
                      </span>
                    </div>

                    <div>
                      <h5 className="font-bold text-slate-900 text-xs">{form.title}</h5>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{form.description}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-slate-200">
                      <span className="text-[10px] text-slate-500">Status: <strong className="text-emerald-700">{form.status}</strong></span>
                      <button
                        onClick={() => setActiveFormToFill(form)}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Open & Fill Form</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Form Filling Drawer / Modal */}
              {activeFormToFill && (
                <div className="bg-emerald-50/80 border border-emerald-300 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase">{activeFormToFill.type}</span>
                      <h4 className="font-extrabold text-sm text-slate-900">{activeFormToFill.title}</h4>
                    </div>
                    <button onClick={() => setActiveFormToFill(null)} className="text-slate-500 hover:text-slate-800 font-bold text-sm">✕ Close</button>
                  </div>

                  {formSubmittedMsg ? (
                    <div className="bg-emerald-700 text-white p-4 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                      <span>{formSubmittedMsg}</span>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-700 font-bold mb-1">Facility Name / Sub-Unit:</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. CyberCity Tower A - Boiler Unit 2"
                            value={formValues.facility || ''}
                            onChange={e => setFormValues({...formValues, facility: e.target.value})}
                            className="w-full bg-white border border-slate-300 rounded-lg p-2 text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-700 font-bold mb-1">On-Site Auditor Name:</label>
                          <input
                            type="text"
                            required
                            placeholder="Consultant Full Name"
                            value={formValues.auditor || ''}
                            onChange={e => setFormValues({...formValues, auditor: e.target.value})}
                            className="w-full bg-white border border-slate-300 rounded-lg p-2 text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-700 font-bold mb-1">Monthly Electricity Consumption (kWh):</label>
                          <input
                            type="number"
                            placeholder="e.g. 145000"
                            value={formValues.kwh || ''}
                            onChange={e => setFormValues({...formValues, kwh: e.target.value})}
                            className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-700 font-bold mb-1">Diesel Generator Fuel Liters/Month:</label>
                          <input
                            type="number"
                            placeholder="e.g. 2400"
                            value={formValues.diesel || ''}
                            onChange={e => setFormValues({...formValues, diesel: e.target.value})}
                            className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono text-slate-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">On-Site Inspection Notes & Observations:</label>
                        <textarea
                          rows={2}
                          placeholder="Record thermal camera findings, pipe insulation gaps, boiler flue temperature readings..."
                          value={formValues.notes || ''}
                          onChange={e => setFormValues({...formValues, notes: e.target.value})}
                          className="w-full bg-white border border-slate-300 rounded-lg p-2 text-slate-900"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveFormToFill(null)}
                          className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-bold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Audit Form</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: E-BROCHURES & MARKETING COLLATERAL */}
          {activeTab === 'ebrochures' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Co-Branded Client E-Brochures & Collateral</h4>
                  <p className="text-xs text-slate-500">
                    High-impact digital brochures and executive flyers to present to client CXOs and property managers.
                  </p>
                </div>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded">
                  PDF & Deck Downloads
                </span>
              </div>

              <div className="space-y-3">
                {kit.eBrochures.map(bro => (
                  <div key={bro.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-emerald-500 transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                          {bro.format}
                        </span>
                        <span className="text-slate-400 text-xs">• {bro.fileSize}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-sm">{bro.title}</h5>
                      <p className="text-xs text-slate-600 leading-relaxed">{bro.description}</p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0 self-start sm:self-auto">
                      <button
                        onClick={() => handleCopyLink(bro.title)}
                        className="bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold px-3 py-2 rounded-lg text-xs flex items-center gap-1"
                      >
                        <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Share Link</span>
                      </button>
                      <button
                        onClick={() => alert(`Downloading brochure PDF: "${bro.title}" (${bro.fileSize})`)}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-2 rounded-lg text-xs flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: NEWSLETTERS & CLIENT UPDATES */}
          {activeTab === 'newsletters' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Client Nurturing Digital Newsletters</h4>
                  <p className="text-xs text-slate-500">
                    Pre-designed periodic digests to dispatch to client management to foster long-term consulting relationships.
                  </p>
                </div>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded">
                  One-Click Email Dispatch
                </span>
              </div>

              <div className="space-y-4">
                {kit.newsletters.map(news => (
                  <div key={news.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                          {news.issue} • {news.topic}
                        </span>
                        <h5 className="font-bold text-slate-900 text-sm mt-1">{news.title}</h5>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-lg border border-slate-100">
                      {news.summary}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setActiveNewsletterToPreview(news)}
                        className="text-xs text-emerald-800 font-bold flex items-center gap-1 hover:underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read Issue Preview</span>
                      </button>

                      <button
                        onClick={() => handleSendNewsletterToClients(news.title)}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Email to Client Facilities</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Newsletter Preview Drawer */}
              {activeNewsletterToPreview && (
                <div className="bg-white border-2 border-emerald-600 p-5 rounded-2xl space-y-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-mono font-bold text-emerald-800">{activeNewsletterToPreview.issue}: {activeNewsletterToPreview.topic}</span>
                    <button onClick={() => setActiveNewsletterToPreview(null)} className="text-slate-500 font-bold text-xs">✕ Close Preview</button>
                  </div>
                  <h4 className="font-extrabold text-base text-slate-900">{activeNewsletterToPreview.title}</h4>
                  <div className="text-xs text-slate-700 leading-relaxed space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200 font-sans">
                    <p className="font-bold text-slate-900">Dear Enterprise Client Facility Team,</p>
                    <p>
                      Welcome to this edition of our Net Zero Advisory Bulletin. As part of our active project engagement (<strong>{project.title}</strong>), we are sharing key operational insights to optimize thermal performance and regulatory compliance.
                    </p>
                    <p>
                      <strong>Key Takeaways for this Month:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-800">
                      <li>SEBI BRSR Core Scope 1-3 greenhouse gas inventory reporting requirements.</li>
                      <li>Thermal heat recovery from boiler blowdown water yielding up to 12% fuel savings.</li>
                      <li>Accelerated depreciation tax benefits for rooftop solar installations.</li>
                    </ul>
                  </div>
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => {
                        handleSendNewsletterToClients(activeNewsletterToPreview.title);
                        setActiveNewsletterToPreview(null);
                      }}
                      className="bg-emerald-700 text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Confirm Email Dispatch</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: RELATIONSHIP & LAUNCH TOOLS */}
          {activeTab === 'tools' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Client Relationship & Project Launch Tools</h4>
                  <p className="text-xs text-slate-500">
                    Legal framework templates, executive pitch decks, and financial calculators to launch and sustain client advisory engagements.
                  </p>
                </div>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded">
                  Legal & Pitch Tools
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {kit.relationshipTools.map(tool => (
                  <div key={tool.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 hover:border-emerald-500 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                        {tool.toolType}
                      </span>
                    </div>

                    <div>
                      <h5 className="font-bold text-slate-900 text-xs">{tool.title}</h5>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{tool.description}</p>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => setActiveToolToLaunch(tool)}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Launch Tool / Deck</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Tool Modal View */}
              {activeToolToLaunch && (
                <div className="bg-white border-2 border-emerald-600 p-5 rounded-2xl space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-mono font-bold text-emerald-800 uppercase">{activeToolToLaunch.toolType}</span>
                    <button onClick={() => setActiveToolToLaunch(null)} className="text-slate-500 font-bold text-xs">✕ Close Tool</button>
                  </div>

                  <h4 className="font-extrabold text-base text-slate-900">{activeToolToLaunch.title}</h4>

                  {/* If ROI Calculator */}
                  {activeToolToLaunch.toolType === 'ROI Calculator' ? (
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="block text-slate-700 font-bold mb-1">Annual Client Energy Bill (₹):</label>
                          <input
                            type="number"
                            value={roiAnnualSpend}
                            onChange={e => setRoiAnnualSpend(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono text-slate-900 font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-700 font-bold mb-1">Expected Energy Reduction (%):</label>
                          <input
                            type="number"
                            value={roiEnergySavingPct}
                            onChange={e => setRoiEnergySavingPct(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono text-slate-900 font-bold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-center">
                        <div className="bg-emerald-100 p-3 rounded-xl border border-emerald-200">
                          <span className="text-[10px] text-emerald-800 font-bold uppercase block">Estimated Annual Savings</span>
                          <span className="text-lg font-black font-mono text-emerald-900">₹{annualSavings.toLocaleString()}</span>
                        </div>
                        <div className="bg-slate-900 text-white p-3 rounded-xl">
                          <span className="text-[10px] text-emerald-400 font-bold uppercase block">Est. Payback Period</span>
                          <span className="text-lg font-black font-mono text-emerald-300">2.1 Years</span>
                        </div>
                        <div className="bg-amber-100 p-3 rounded-xl border border-amber-200">
                          <span className="text-[10px] text-amber-800 font-bold uppercase block">Avoided Carbon Offset</span>
                          <span className="text-lg font-black font-mono text-amber-900">~{co2OffsetTons} Tons CO2e</span>
                        </div>
                      </div>
                    </div>
                  ) : activeToolToLaunch.toolType === 'Client Engagement Agreement & NDA' ? (
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs">
                      <div className="bg-white p-4 rounded-lg border border-slate-300 space-y-2 font-serif text-slate-800">
                        <h5 className="font-bold text-center text-sm font-sans uppercase tracking-wider text-slate-900 border-b pb-1">
                          Non-Disclosure & Master Net Zero Advisory Agreement
                        </h5>
                        <p>
                          This Agreement is entered into on <strong>{new Date().toLocaleDateString()}</strong> by and between <strong>{project.clientName}</strong> ("Client") and <strong>Ecopoly Net Zero Consultants</strong> ("Consultant").
                        </p>
                        <p>
                          <strong>Scope of Confidentiality:</strong> Consultant shall maintain complete confidentiality regarding all energy bill data, boiler thermal logs, fuel specifications, and factory operational metrics collected during project <strong>{project.id} ({project.title})</strong>.
                        </p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleCopyLink(`NDA Terms for ${project.clientName}`)}
                          className="bg-emerald-700 text-white font-bold px-4 py-2 rounded-lg text-xs"
                        >
                          Generate & Copy E-Signature Link
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-900 text-white p-6 rounded-xl space-y-3 text-center">
                      <Layers className="w-8 h-8 text-emerald-400 mx-auto" />
                      <h5 className="font-extrabold text-sm">{activeToolToLaunch.title} - Slide Deck Viewer</h5>
                      <p className="text-xs text-slate-300 max-w-md mx-auto">
                        16:9 Widescreen Presentation pre-loaded with project scope, audit methodologies, and client executive team kickoff agenda.
                      </p>
                      <button
                        onClick={() => alert(`Launching Slide Deck for ${project.title}`)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2 rounded-lg text-xs"
                      >
                        Open Widescreen Presentation (12 Slides)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 px-6 py-3 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="text-[11px] text-slate-600 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <span>Digital Launch Kit assigned automatically upon project acceptance.</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors"
          >
            Close Digital Kit
          </button>
        </div>

      </div>
    </div>
  );
};
