import React, { useState } from 'react';
import { APPS_SCRIPT_CODE, GOOGLE_SHEETS_SCHEMA } from '../data/mockData';
import { Code, Copy, Check, FileCode, Database, Server, Terminal, ShieldAlert } from 'lucide-react';

export const CodeExporter: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeTab, setActiveTab] = useState<'appscript' | 'schema' | 'html' | 'cloudsql'>('appscript');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const HTML_TEMPLATE = `<!DOCTYPE html>
<html>
<head>
  <base target="_top">
  <meta charset="utf-8">
  <title>Ecopoly Consultant Acceptance</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 20px; }
    .card { max-width: 600px; margin: 0 auto; background: #1e293b; padding: 24px; border-radius: 16px; border: 1px solid #334155; }
    h1 { color: #34d399; font-size: 20px; margin-bottom: 8px; }
    .btn { background: #059669; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; cursor: pointer; width: 100%; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>ECOPOLY NET ZERO CONSULTANT APPOINTMENT</h1>
    <p>Token: <?= token ?></p>
    <p>Welcome Appointee! Please complete your signature and OTP verification below to unlock your Digital Asset Kit & Learning Hub access.</p>
    <button class="btn" onclick="acceptAppointment()">ACCEPT APPOINTMENT</button>
  </div>
  <script>
    function acceptAppointment() {
      google.script.run.withSuccessHandler(function(res){
        alert("Appointment Accepted! Kit #" + res.kitNumber + " Released.");
      }).processAcceptance({ token: "<?= token ?>" });
    }
  </script>
</body>
</html>`;

  const CLOUDSQL_MIGRATION = `-- =============================================================
-- ECOPOLY CONSULTANTS DATABASE MIGRATION SCHEMA (Cloud SQL / PostgreSQL)
-- Target DB: PostgreSQL 15+ / Cloud SQL
-- Designed for Seamless Migration from Google Sheets CRM
-- =============================================================

CREATE TABLE consultants (
    id VARCHAR(32) PRIMARY KEY, -- e.g. ECO-NZC-2026-000001
    appointment_id VARCHAR(32) UNIQUE NOT NULL, -- e.g. APT-20260727-000001
    kit_number VARCHAR(16), -- e.g. 000001
    token VARCHAR(64) UNIQUE NOT NULL,
    token_expiry TIMESTAMP WITH TIME ZONE NOT NULL,
    
    -- Profile Information
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile VARCHAR(32) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100) DEFAULT 'India',
    profession VARCHAR(150),
    referral_code VARCHAR(50),
    
    -- Status & Audits
    status VARCHAR(20) DEFAULT 'Pending', -- Pending, Accepted, Rejected
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    accepted_at TIMESTAMP WITH TIME ZONE,
    ip_address VARCHAR(45),
    browser_device VARCHAR(255),
    location VARCHAR(150),
    digital_signature TEXT,
    otp_verified BOOLEAN DEFAULT FALSE,
    
    -- Metrics & Progress
    kit_released BOOLEAN DEFAULT FALSE,
    learning_status VARCHAR(30) DEFAULT 'Not Started',
    learning_progress INT DEFAULT 0,
    green_credits INT DEFAULT 0,
    client_count INT DEFAULT 0,
    project_count INT DEFAULT 0
);

-- Indexing for high-performance querying
CREATE INDEX idx_consultants_email ON consultants(email);
CREATE INDEX idx_consultants_token ON consultants(token);
CREATE INDEX idx_consultants_status ON consultants(status);
`;

  return (
    <div id="code-exporter-section" className="space-y-8">
      {/* Banner */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <Code className="w-4 h-4 text-emerald-300" />
              Production Deployment Deliverables
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
              Google Apps Script & Database Source Code
            </h2>
            <p className="text-emerald-100/90 text-sm mt-1 max-w-2xl leading-relaxed">
              Complete, production-ready, fully commented Google Apps Script (`Code.gs`), Google HTML Template (`Acceptance.html`), Google Sheet CRM Schema, and PostgreSQL / Cloud SQL Migration Script.
            </p>
          </div>
        </div>
      </div>

      {/* Code Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-900 border-b border-slate-800 p-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex space-x-2 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('appscript')}
              className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-1.5 ${
                activeTab === 'appscript' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Google Apps Script (Code.gs)</span>
            </button>

            <button
              onClick={() => setActiveTab('schema')}
              className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-1.5 ${
                activeTab === 'schema' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Google Sheets CRM Schema</span>
            </button>

            <button
              onClick={() => setActiveTab('html')}
              className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-1.5 ${
                activeTab === 'html' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Acceptance.html</span>
            </button>

            <button
              onClick={() => setActiveTab('cloudsql')}
              className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-1.5 ${
                activeTab === 'cloudsql' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              <span>Cloud SQL Migration (PostgreSQL)</span>
            </button>
          </div>

          <button
            onClick={() => {
              const codeToCopy =
                activeTab === 'appscript' ? APPS_SCRIPT_CODE :
                activeTab === 'html' ? HTML_TEMPLATE :
                activeTab === 'cloudsql' ? CLOUDSQL_MIGRATION :
                JSON.stringify(GOOGLE_SHEETS_SCHEMA, null, 2);
              handleCopy(codeToCopy);
            }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 border border-slate-700"
          >
            {copiedCode ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Source Code</span>
              </>
            )}
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto max-h-[500px]">
          {activeTab === 'appscript' && (
            <pre className="leading-relaxed">{APPS_SCRIPT_CODE}</pre>
          )}

          {activeTab === 'html' && (
            <pre className="leading-relaxed">{HTML_TEMPLATE}</pre>
          )}

          {activeTab === 'cloudsql' && (
            <pre className="leading-relaxed">{CLOUDSQL_MIGRATION}</pre>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4">
              <p className="text-emerald-400 font-sans text-xs font-semibold">
                Google Sheets Column Alignment for Consultants_CRM Sheet:
              </p>
              <table className="w-full text-left border border-slate-800 font-sans">
                <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase font-mono">
                  <tr>
                    <th className="p-2.5 border-b border-slate-800">Col</th>
                    <th className="p-2.5 border-b border-slate-800">Field Header</th>
                    <th className="p-2.5 border-b border-slate-800">Example Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 text-xs">
                  {GOOGLE_SHEETS_SCHEMA.map((s) => (
                    <tr key={s.col} className="hover:bg-slate-900/50">
                      <td className="p-2.5 font-mono text-emerald-400 font-bold">{s.col}</td>
                      <td className="p-2.5 font-semibold text-white">{s.field}</td>
                      <td className="p-2.5 text-slate-400 font-mono">{s.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
