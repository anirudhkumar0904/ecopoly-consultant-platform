import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  ShoppingBag,
  FileText,
  Award,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Upload,
  Send,
  PlusCircle,
  Search,
  Building,
  ShieldCheck,
  Zap,
  ExternalLink,
  Layers,
  ArrowRight,
  Sparkles,
  Info,
  Check,
  CreditCard,
  Users,
  FolderPlus,
  Lock,
  ArrowUpRight,
  Download,
  BookOpen,
  Trash2,
  Eye,
  FileSpreadsheet,
  FileCode
} from 'lucide-react';
import { ProjectKitModal } from './ProjectKitModal';
import {
  Consultant,
  NetZeroProject,
  RealTimeTask,
  EcoMallProduct,
  ConsultantWallet,
  EcoMallOrder,
  ClientAccount,
  DigitalKitLibraryItem
} from '../types';

interface TaskEngineAndMallProps {
  consultants: Consultant[];
  currentConsultant: Consultant | null;
}

export const TaskEngineAndMall: React.FC<TaskEngineAndMallProps> = ({
  consultants,
  currentConsultant
}) => {
  const acceptedConsultants = consultants.filter(c => c.status === 'Accepted');
  const defaultConsultant = currentConsultant && currentConsultant.status === 'Accepted'
    ? currentConsultant
    : (acceptedConsultants[0] || consultants[0]);

  const [selectedConsultantId, setSelectedConsultantId] = useState<string>(
    defaultConsultant ? defaultConsultant.id : ''
  );

  const activeConsultant = consultants.find(c => c.id === selectedConsultantId) || defaultConsultant;

  const [subTab, setSubTab] = useState<'funnel' | 'projects' | 'tasks' | 'ecomall' | 'wallet' | 'project_wallet' | 'digital_kit_library'>('funnel');

  // State loaded from API
  const [projects, setProjects] = useState<NetZeroProject[]>([]);
  const [tasks, setTasks] = useState<RealTimeTask[]>([]);
  const [products, setProducts] = useState<EcoMallProduct[]>([]);
  const [wallet, setWallet] = useState<ConsultantWallet | null>(null);
  const [orders, setOrders] = useState<EcoMallOrder[]>([]);
  const [clientAccounts, setClientAccounts] = useState<ClientAccount[]>([]);
  const [digitalKits, setDigitalKits] = useState<DigitalKitLibraryItem[]>([]);

  // Project Wallet & Green Credit Ledger States
  const [ledgerSearchQuery, setLedgerSearchQuery] = useState('');
  const [ledgerStatusFilter, setLedgerStatusFilter] = useState<string>('All');
  const [ledgerViewMode, setLedgerViewMode] = useState<'project' | 'client'>('project');

  // Digital Kit Library States
  const [kitSearchQuery, setKitSearchQuery] = useState('');
  const [kitCategoryFilter, setKitCategoryFilter] = useState<string>('All');
  const [kitProjectFilter, setKitProjectFilter] = useState<string>('All');
  const [showUploadKitModal, setShowUploadKitModal] = useState(false);
  const [previewingKitItem, setPreviewingKitItem] = useState<DigitalKitLibraryItem | null>(null);
  const [uploadKitSuccessMsg, setUploadKitSuccessMsg] = useState('');

  // Upload Kit Form State (Admin Mode)
  const [uploadKitTitle, setUploadKitTitle] = useState('');
  const [uploadKitCategory, setUploadKitCategory] = useState<'E-Brochure' | 'Newsletter Template' | 'Project Documentation' | 'Relationship Tool'>('E-Brochure');
  const [uploadKitFormat, setUploadKitFormat] = useState<'PDF' | 'PPTX' | 'DOCX' | 'ZIP' | 'XLSX' | 'HTML'>('PDF');
  const [uploadKitFileSize, setUploadKitFileSize] = useState('2.8 MB');
  const [uploadKitDescription, setUploadKitDescription] = useState('');
  const [uploadKitTargetProjectId, setUploadKitTargetProjectId] = useState('');
  const [uploadKitPreviewContent, setUploadKitPreviewContent] = useState('');
  const [uploadKitUploadedBy, setUploadKitUploadedBy] = useState('Admin - Net Zero Directorate');

  // Client Funnel Modals
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newIndustry, setNewIndustry] = useState('Commercial Real Estate');
  const [newContactPerson, setNewContactPerson] = useState('');
  const [newClientEmail, setNewClientEmail] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [newClientCity, setNewClientCity] = useState('');
  const [newClientNotes, setNewClientNotes] = useState('');

  // Account Expansion Modal
  const [expandingClientAccount, setExpandingClientAccount] = useState<ClientAccount | null>(null);
  const [selectedExpansionProjectId, setSelectedExpansionProjectId] = useState<string>('');
  const [clientSuccessMsg, setClientSuccessMsg] = useState('');

  const [selectedProjectForDetail, setSelectedProjectForDetail] = useState<NetZeroProject | null>(null);
  const [projectForKitModal, setProjectForKitModal] = useState<NetZeroProject | null>(null);
  const [taskForSubmission, setTaskForSubmission] = useState<RealTimeTask | null>(null);

  // Performance submission form
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [proofDocumentUrl, setProofDocumentUrl] = useState('https://ecopoly.org/docs/audit_proof_report.pdf');
  const [co2eReduced, setCo2eReduced] = useState('25');
  const [kwhSaved, setKwhSaved] = useState('32000');
  const [auditScore, setAuditScore] = useState('96');
  const [submitSuccessMsg, setSubmitSuccessMsg] = useState('');

  // Eco Mall Order Modal
  const [orderProduct, setOrderProduct] = useState<EcoMallProduct | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientMobile, setClientMobile] = useState('');
  const [orderSuccessMsg, setOrderSuccessMsg] = useState('');

  // Fetch data
  const fetchData = async () => {
    try {
      const [pRes, tRes, mRes, oRes, cRes, kRes] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/tasks'),
        fetch('/api/eco-mall/products'),
        fetch('/api/eco-mall/orders'),
        fetch('/api/client-accounts'),
        fetch('/api/digital-kit-library')
      ]);

      const pData = await pRes.json();
      const tData = await tRes.json();
      const mData = await mRes.json();
      const oData = await oRes.json();
      const cData = await cRes.json();
      const kData = await kRes.json();

      if (pData.projects) setProjects(pData.projects);
      if (tData.tasks) setTasks(tData.tasks);
      if (mData.products) setProducts(mData.products);
      if (oData.orders) setOrders(oData.orders);
      if (cData.clientAccounts) setClientAccounts(cData.clientAccounts);
      if (kData.library) setDigitalKits(kData.library);
    } catch (err) {
      console.error('Failed to load task engine data:', err);
    }
  };

  // Upload New Digital Kit Document (Admin Mode)
  const handleUploadKitItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadKitTitle) return;

    try {
      const matchedPrj = projects.find(p => p.id === uploadKitTargetProjectId);

      const res = await fetch('/api/digital-kit-library', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: uploadKitTitle,
          category: uploadKitCategory,
          format: uploadKitFormat,
          fileSize: uploadKitFileSize || '2.8 MB',
          description: uploadKitDescription,
          targetProjectId: uploadKitTargetProjectId || undefined,
          targetProjectTitle: matchedPrj ? matchedPrj.title : undefined,
          previewContent: uploadKitPreviewContent,
          uploadedBy: uploadKitUploadedBy || 'Admin - Net Zero Directorate'
        })
      });

      const data = await res.json();
      if (data.success) {
        setUploadKitSuccessMsg(`Digital Kit Asset "${uploadKitTitle}" successfully published to Library!`);
        setShowUploadKitModal(false);
        setUploadKitTitle('');
        setUploadKitDescription('');
        setUploadKitPreviewContent('');
        fetchData();
        setTimeout(() => setUploadKitSuccessMsg(''), 6000);
      }
    } catch (err) {
      console.error('Failed to upload digital kit item:', err);
    }
  };

  // Download Digital Kit Asset
  const handleDownloadKitAsset = async (item: DigitalKitLibraryItem) => {
    try {
      await fetch(`/api/digital-kit-library/${item.id}/increment-download`, { method: 'POST' });
      fetchData();

      const content = item.previewContent || `[ECOPOLY OFFICIAL DIGITAL KIT ASSET]\nTitle: ${item.title}\nCategory: ${item.category}\nFormat: ${item.format}\nDescription: ${item.description}\nUploaded By: ${item.uploadedBy}\n\nDownloaded by Consultant: ${activeConsultant ? activeConsultant.name : 'Authorized Consultant'} (${activeConsultant ? activeConsultant.id : 'ECO-NZC'})`;
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${item.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.${item.format.toLowerCase()}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to download kit asset:', err);
    }
  };

  // Delete Digital Kit Asset
  const handleDeleteKitAsset = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}" from the Digital Kit Library?`)) return;

    try {
      await fetch(`/api/digital-kit-library/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) {
      console.error('Failed to delete kit asset:', err);
    }
  };

  // Add Client Account
  const handleAddClientAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName || !activeConsultant) return;

    try {
      const res = await fetch('/api/client-accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: newClientName,
          companyName: newCompanyName || newClientName,
          industry: newIndustry,
          contactPerson: newContactPerson,
          email: newClientEmail,
          phone: newClientPhone,
          city: newClientCity,
          owningConsultantId: activeConsultant.id,
          owningConsultantName: activeConsultant.name,
          notes: newClientNotes
        })
      });

      const data = await res.json();
      if (data.success) {
        setClientSuccessMsg(`Client Account "${newClientName}" permanently created under ${activeConsultant.name}!`);
        setShowAddClientModal(false);
        setNewClientName('');
        setNewCompanyName('');
        setNewContactPerson('');
        setNewClientEmail('');
        setNewClientPhone('');
        setNewClientCity('');
        setNewClientNotes('');
        fetchData();
        setTimeout(() => setClientSuccessMsg(''), 6000);
      }
    } catch (err) {
      console.error('Failed to add client account:', err);
    }
  };

  // Update Funnel Stage
  const handleUpdateStage = async (accountId: string, stage: ClientAccount['funnelStage']) => {
    try {
      const res = await fetch(`/api/client-accounts/${accountId}/update-stage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ funnelStage: stage })
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      }
    } catch (err) {
      console.error('Failed to update stage:', err);
    }
  };

  // Enroll Client in Additional Project (Multi-Project Expansion)
  const handleEnrollClientInProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expandingClientAccount || !selectedExpansionProjectId) return;

    const project = projects.find(p => p.id === selectedExpansionProjectId);
    const requiredGcr = project?.requiredGreenCreditsToUnlock || 0;

    if (activeConsultant && activeConsultant.greenCredits < requiredGcr) {
      alert(`Permission Locked! You currently have ${activeConsultant.greenCredits} Green Credits. This project master requires ${requiredGcr} Green Credits. Please complete courses in the Learning Hub to gain credits!`);
      return;
    }

    try {
      const res = await fetch(`/api/client-accounts/${expandingClientAccount.id}/enroll-project`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: selectedExpansionProjectId,
          additionalBilling: project ? project.totalBudget : 35000,
          additionalEarnings: project ? (project.fixedPayoutAmount || project.totalBudget * 0.15) : 5250,
          additionalGreenCredits: project ? project.greenCreditsReward : 200
        })
      });

      const data = await res.json();
      if (data.success) {
        setClientSuccessMsg(`Account "${expandingClientAccount.clientName}" enrolled in "${project?.title}"! Earnings & credits credited to your wallet.`);
        setExpandingClientAccount(null);
        setSelectedExpansionProjectId('');
        fetchData();
        fetchWallet(activeConsultant.id);
        setTimeout(() => setClientSuccessMsg(''), 7000);
      }
    } catch (err) {
      console.error('Failed to enroll client in project:', err);
    }
  };

  const fetchWallet = async (cId: string) => {
    if (!cId) return;
    try {
      const wRes = await fetch(`/api/wallet/${cId}`);
      const wData = await wRes.json();
      if (wData.wallet) setWallet(wData.wallet);
    } catch (err) {
      console.error('Failed to load wallet:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedConsultantId) {
      fetchWallet(selectedConsultantId);
    }
  }, [selectedConsultantId]);

  // Handle task accept
  const handleAcceptTask = async (taskId: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultantId: activeConsultant.id,
          consultantName: activeConsultant.name
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
        fetchWallet(activeConsultant.id);
      }
    } catch (err) {
      console.error('Failed to accept task:', err);
    }
  };

  // Handle submit performance proof
  const handleSubmitPerformance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskForSubmission) return;

    try {
      const res = await fetch(`/api/tasks/${taskForSubmission.id}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionNotes,
          proofDocumentUrl,
          metricsSubmitted: {
            co2eReducedTons: Number(co2eReduced),
            kwhSaved: Number(kwhSaved),
            auditScore: Number(auditScore)
          }
        })
      });

      const data = await res.json();
      if (data.success) {
        setSubmitSuccessMsg(`Performance proof submitted for ${taskForSubmission.title}. Awaiting Admin Verification.`);
        setTaskForSubmission(null);
        setSubmissionNotes('');
        fetchData();
        fetchWallet(activeConsultant.id);
        setTimeout(() => setSubmitSuccessMsg(''), 6000);
      }
    } catch (err) {
      console.error('Failed to submit performance:', err);
    }
  };

  // Handle Eco Mall Order placement
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderProduct) return;

    try {
      const res = await fetch('/api/eco-mall/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: orderProduct.id,
          consultantId: activeConsultant.id,
          clientName,
          clientMobile
        })
      });

      const data = await res.json();
      if (data.success) {
        setOrderSuccessMsg(`Order placed! ₹${orderProduct.consultantIncome.toLocaleString()} commission credited to your wallet.`);
        setOrderProduct(null);
        setClientName('');
        setClientMobile('');
        fetchData();
        fetchWallet(activeConsultant.id);
        setTimeout(() => setOrderSuccessMsg(''), 7000);
      }
    } catch (err) {
      console.error('Failed to place order:', err);
    }
  };

  // Filter tasks for active consultant
  const myTasks = tasks.filter(t => t.consultantId === activeConsultant.id);
  const openMarketplaceTasks = tasks.filter(t => t.status === 'Open');

  return (
    <div id="permanent-consultant-section" className="space-y-8">
      {/* Banner Header */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              Ecopoly Permanent Consultant Maintenance & Task Engine
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
              Real-Time Task Execution & Eco Mall Revenue Engine
            </h2>
            <p className="text-emerald-100/90 text-sm max-w-3xl leading-relaxed">
              Once onboarded, Ecopoly Net Zero Consultants gain immediate access to live client audit projects, step-by-step SOP procedures, performance submission logs, and the Eco Mall revenue catalog with predefined admin commission payouts.
            </p>
          </div>

          {/* Active Consultant Selector */}
          <div className="bg-emerald-950/90 p-3.5 rounded-xl border border-emerald-700/70 min-w-[280px]">
            <label className="text-[11px] text-emerald-300 font-semibold uppercase tracking-wider block mb-1.5">
              Active Consultant Context:
            </label>
            <select
              value={selectedConsultantId}
              onChange={e => setSelectedConsultantId(e.target.value)}
              className="w-full bg-emerald-900/80 border border-emerald-600/70 text-white text-xs font-medium rounded-lg px-3 py-2 focus:ring-1 focus:ring-emerald-400"
            >
              {consultants.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.id}) {c.status === 'Accepted' ? '• Active' : '• Pending'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Real-time Wallet Summary Strip */}
        <div className="mt-6 pt-5 border-t border-emerald-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-emerald-900/50 p-3 rounded-lg border border-emerald-700/50">
            <span className="text-emerald-300 text-[11px] font-medium block mb-1">Available Wallet Balance</span>
            <div className="text-xl font-bold font-mono text-white">
              ₹{(wallet ? wallet.totalBalance : 0).toLocaleString()}
            </div>
            <span className="text-[10px] text-emerald-200/70">Directly withdrawable</span>
          </div>

          <div className="bg-emerald-900/50 p-3 rounded-lg border border-emerald-700/50">
            <span className="text-emerald-300 text-[11px] font-medium block mb-1">Total Earned to Date</span>
            <div className="text-xl font-bold font-mono text-emerald-300">
              ₹{(wallet ? wallet.totalEarnedToDate : 0).toLocaleString()}
            </div>
            <span className="text-[10px] text-emerald-200/70">Project + Mall earnings</span>
          </div>

          <div className="bg-emerald-900/50 p-3 rounded-lg border border-emerald-700/50">
            <span className="text-emerald-300 text-[11px] font-medium block mb-1">Green Credits (GCR)</span>
            <div className="text-xl font-bold font-mono text-amber-300 flex items-center gap-1">
              <Award className="w-4 h-4 text-amber-400" />
              {wallet ? wallet.totalGreenCredits : activeConsultant.greenCredits}
            </div>
            <span className="text-[10px] text-emerald-200/70">Net Zero rank impact</span>
          </div>

          <div className="bg-emerald-900/50 p-3 rounded-lg border border-emerald-700/50">
            <span className="text-emerald-300 text-[11px] font-medium block mb-1">Active Projects & Tasks</span>
            <div className="text-xl font-bold font-mono text-white">
              {myTasks.length} Assigned
            </div>
            <span className="text-[10px] text-emerald-200/70">Real-time status</span>
          </div>
        </div>
      </div>

      {/* Success Notification Banners */}
      {clientSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm">
          <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{clientSuccessMsg}</span>
        </div>
      )}

      {submitSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{submitSuccessMsg}</span>
        </div>
      )}

      {orderSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm">
          <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{orderSuccessMsg}</span>
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="border-b border-slate-200 flex space-x-2 text-sm font-medium overflow-x-auto pb-1">
        <button
          onClick={() => setSubTab('funnel')}
          className={`pb-3 px-4 flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            subTab === 'funnel'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Users className="w-4 h-4 text-emerald-600" />
          <span>1. Client Funnel & Multi-Project Accounts ({clientAccounts.filter(a => a.owningConsultantId === activeConsultant.id).length})</span>
        </button>

        <button
          onClick={() => setSubTab('projects')}
          className={`pb-3 px-4 flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            subTab === 'projects'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4 text-emerald-600" />
          <span>2. Live Projects & SOP Procedures ({projects.length})</span>
        </button>

        <button
          onClick={() => setSubTab('tasks')}
          className={`pb-3 px-4 flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            subTab === 'tasks'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>3. My Tasks & Performance Logs ({myTasks.length})</span>
        </button>

        <button
          onClick={() => setSubTab('ecomall')}
          className={`pb-3 px-4 flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            subTab === 'ecomall'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <ShoppingBag className="w-4 h-4 text-emerald-600" />
          <span>4. Eco Mall (Predefined Income) ({products.length})</span>
        </button>

        <button
          onClick={() => setSubTab('wallet')}
          className={`pb-3 px-4 flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            subTab === 'wallet'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <DollarSign className="w-4 h-4 text-emerald-600" />
          <span>5. Financial Wallet & Earnings</span>
        </button>

        <button
          onClick={() => setSubTab('project_wallet')}
          className={`pb-3 px-4 flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            subTab === 'project_wallet'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Award className="w-4 h-4 text-emerald-600" />
          <span>6. Project Wallet & Green Credit Ledger</span>
        </button>

        <button
          onClick={() => setSubTab('digital_kit_library')}
          className={`pb-3 px-4 flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            subTab === 'digital_kit_library'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>7. Digital Kit Library ({digitalKits.length})</span>
        </button>
      </div>

      {/* SUB TAB 0: CLIENT ACCOUNT FUNNEL & MULTI-PROJECT MANAGER */}
      {subTab === 'funnel' && (() => {
        const myClients = clientAccounts.filter(a => a.owningConsultantId === activeConsultant.id);
        const totalBilling = myClients.reduce((acc, c) => acc + c.totalBillingRevenue, 0);
        const totalEarnings = myClients.reduce((acc, c) => acc + c.totalConsultantEarningsFromClient, 0);

        return (
          <div className="space-y-6">
            {/* Rule Header */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                  <Lock className="w-4 h-4 text-emerald-700" />
                  <span>Permanent Client Relationship Account Rule</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed max-w-3xl">
                  Once assigned or onboarded by you, a client stays <strong>permanently tied to your Consultant Account</strong>. Every new project expansion, carbon audit renewal, or Eco Mall solution billing for this account continuously derives income and Green Credits back to your wallet!
                </p>
              </div>

              <button
                onClick={() => setShowAddClientModal(true)}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-all shadow-sm flex-shrink-0"
              >
                <PlusCircle className="w-4 h-4 text-emerald-300" />
                <span>Add Prospect Client to Funnel</span>
              </button>
            </div>

            {/* Client Portfolio Overview Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-1">
                <span className="text-[11px] text-slate-500 font-medium">Assigned Client Accounts</span>
                <div className="text-2xl font-bold font-mono text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-emerald-600" />
                  {myClients.length} Accounts
                </div>
                <span className="text-[10px] text-emerald-700">Permanent relationship ownership</span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-1">
                <span className="text-[11px] text-slate-500 font-medium">Total Client Billing Revenue</span>
                <div className="text-2xl font-bold font-mono text-emerald-700">
                  ₹{totalBilling.toLocaleString()}
                </div>
                <span className="text-[10px] text-slate-500">Across multi-project enrollments</span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-1">
                <span className="text-[11px] text-slate-500 font-medium">Your Accrued Consultant Earnings</span>
                <div className="text-2xl font-bold font-mono text-emerald-900">
                  ₹{totalEarnings.toLocaleString()}
                </div>
                <span className="text-[10px] text-amber-700 font-semibold">Credited to wallet ledger</span>
              </div>
            </div>

            {/* Clients Cards Board */}
            {myClients.length === 0 ? (
              <div className="bg-white p-12 rounded-xl border border-dashed border-slate-300 text-center space-y-3">
                <Users className="w-12 h-12 text-slate-300 mx-auto" />
                <h4 className="font-bold text-slate-800 text-base">No Client Accounts in Your Funnel Yet</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Start filling your sales & carbon audit funnel! Click "Add Prospect Client to Funnel" to register corporate prospects and begin project engagement.
                </p>
                <button
                  onClick={() => setShowAddClientModal(true)}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-lg inline-flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add First Client Prospect</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myClients.map(acc => {
                  const enrolledProjectsList = projects.filter(p => acc.enrolledProjectIds.includes(p.id));

                  return (
                    <div
                      key={acc.id}
                      className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 hover:border-emerald-500 transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        {/* Permanent Ownership Header */}
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                            {acc.id}
                          </span>
                          <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-emerald-700" />
                            Account Holder: {acc.owningConsultantName}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-slate-900 text-base">{acc.clientName}</h4>
                          <p className="text-xs text-slate-500">{acc.companyName} • {acc.industry}</p>
                          <p className="text-[11px] text-emerald-700 font-medium mt-0.5">{acc.contactPerson} ({acc.phone}) • {acc.city}</p>
                        </div>

                        {/* Funnel Stage Selector */}
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                            <span>Funnel Lifecycle Stage:</span>
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                              {acc.funnelStage}
                            </span>
                          </div>
                          <select
                            value={acc.funnelStage}
                            onChange={e => handleUpdateStage(acc.id, e.target.value as any)}
                            className="w-full bg-white border border-slate-300 rounded px-2.5 py-1 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-emerald-500"
                          >
                            <option value="Prospect / Lead">1. Prospect / Lead</option>
                            <option value="Initial Pitch">2. Initial Pitch</option>
                            <option value="Data Intake Audit">3. Data Intake Audit</option>
                            <option value="Agreement Signed">4. Agreement Signed</option>
                            <option value="Active Project Service">5. Active Project Service</option>
                            <option value="Billed & Closed">6. Billed & Closed</option>
                          </select>
                        </div>

                        {/* Multi-Project & Product Enrolled Section */}
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-bold text-slate-800 block">
                            Enrolled Net Zero Projects ({enrolledProjectsList.length}):
                          </span>
                          <div className="space-y-1.5">
                            {enrolledProjectsList.map(prj => (
                              <div key={prj.id} className="bg-emerald-50/60 p-2 rounded-lg border border-emerald-100 flex items-center justify-between text-xs">
                                <div>
                                  <span className="font-bold text-emerald-950 block">{prj.title}</span>
                                  <span className="text-[10px] text-emerald-700 font-mono">{prj.category} • Budget: ₹{prj.totalBudget.toLocaleString()}</span>
                                </div>
                                <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded font-bold">
                                  +{prj.greenCreditsReward} GCR
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Billing & Income Metrics */}
                        <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-100">
                          <div className="bg-slate-50 p-2 rounded">
                            <span className="text-[10px] text-slate-500 block">Total Client Billing</span>
                            <strong className="text-slate-900 font-mono text-xs">₹{acc.totalBillingRevenue.toLocaleString()}</strong>
                          </div>
                          <div className="bg-emerald-50 p-2 rounded">
                            <span className="text-[10px] text-emerald-800 block">Consultant Income</span>
                            <strong className="text-emerald-900 font-mono text-xs">₹{acc.totalConsultantEarningsFromClient.toLocaleString()}</strong>
                          </div>
                        </div>
                      </div>

                      {/* Expand Account Action */}
                      <div className="pt-2 border-t border-slate-100">
                        <button
                          onClick={() => {
                            setExpandingClientAccount(acc);
                            setSelectedExpansionProjectId(projects[0]?.id || '');
                          }}
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg py-2 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                        >
                          <FolderPlus className="w-4 h-4 text-amber-300" />
                          <span>Enroll Client in Additional Project Master</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}

      {/* SUB TAB 1: PROJECTS & PROCEDURES */}
      {subTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Active Real-Time Projects</h3>
              <p className="text-xs text-slate-500">Each project comes with step-by-step SOP procedures and admin-programmed payouts.</p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-semibold">
              Admin Prescribed Payout Models
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => (
              <div
                key={p.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-slate-100 text-slate-700 text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                      {p.id}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      p.status === 'Open'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {p.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-2 leading-snug">
                      {p.title}
                    </h4>
                    <p className="text-xs text-emerald-700 font-medium mt-1 flex items-center gap-1">
                      <Building className="w-3.5 h-3.5" />
                      {p.clientName} • {p.location}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {p.description}
                  </p>

                  {/* Multi-Client Engagements List */}
                  {p.clients && p.clients.length > 0 && (
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-800">
                        <span className="flex items-center gap-1">
                          <Building className="w-3.5 h-3.5 text-emerald-600" />
                          Listed Clients ({p.clients.length}):
                        </span>
                        <span className="text-[10px] text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">Multi-Client Project</span>
                      </div>
                      <div className="space-y-1 max-h-24 overflow-y-auto">
                        {p.clients.map(cli => (
                          <div key={cli.id} className="flex items-center justify-between text-[11px] bg-white p-1.5 rounded border border-slate-100">
                            <div>
                              <span className="font-semibold text-slate-900 block">{cli.clientName}</span>
                              <span className="text-[9.5px] text-slate-500">{cli.industry} • {cli.location}</span>
                            </div>
                            <span className="font-mono font-bold text-emerald-700 text-[10.5px]">
                              ₹{cli.revenueAllocated.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Payout Structure Box */}
                  <div className="bg-emerald-50/70 border border-emerald-100 p-3 rounded-lg space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-slate-700 font-semibold">
                      <span>Payout Structure:</span>
                      <span className="text-emerald-800 font-mono">{p.payoutType}</span>
                    </div>

                    <div className="flex items-center justify-between text-emerald-900 font-bold text-sm">
                      <span>Total Payout Budget:</span>
                      <span className="font-mono text-emerald-700">₹{p.totalBudget.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-amber-700 font-medium">
                      <span>Green Credits Reward:</span>
                      <span className="flex items-center gap-1 font-mono font-bold">
                        <Award className="w-3 h-3 text-amber-500" />
                        +{p.greenCreditsReward} GCR
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <button
                    onClick={() => setProjectForKitModal(p)}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg px-3 py-2 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Launch Project Digital Kit (Forms, Brochures, Newsletters)</span>
                  </button>
                  <button
                    onClick={() => setSelectedProjectForDetail(p)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-emerald-400" />
                    <span>View SOP Procedures ({p.procedures.length} Steps)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Modal: View Project SOP Procedures */}
          {selectedProjectForDetail && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl border border-slate-200">
                <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-mono text-emerald-700 font-bold uppercase">{selectedProjectForDetail.id}</span>
                    <h3 className="text-lg font-bold text-slate-900">{selectedProjectForDetail.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{selectedProjectForDetail.clientName} | {selectedProjectForDetail.location}</p>
                  </div>
                  <button
                    onClick={() => setSelectedProjectForDetail(null)}
                    className="text-slate-400 hover:text-slate-600 font-bold text-xl px-2"
                  >
                    ✕
                  </button>
                </div>

                {/* Listed Multi-Client Portfolio Engagements */}
                {selectedProjectForDetail.clients && selectedProjectForDetail.clients.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-emerald-600" />
                        Multi-Client Project Portfolio ({selectedProjectForDetail.clients.length} Listed Facilities)
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                        Combined Revenue: ₹{selectedProjectForDetail.clients.reduce((acc, c) => acc + c.revenueAllocated, 0).toLocaleString()}
                      </span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedProjectForDetail.clients.map(cli => (
                        <div key={cli.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-slate-900">{cli.clientName}</span>
                            <span className="bg-emerald-100 text-emerald-800 text-[9.5px] px-1.5 py-0.5 rounded font-semibold">
                              {cli.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">{cli.industry} • {cli.location}</p>
                          <div className="pt-1.5 flex items-center justify-between border-t border-slate-200 text-xs">
                            <span className="text-slate-600 text-[10.5px]">Consultant Income:</span>
                            <span className="font-mono font-bold text-emerald-700">₹{cli.revenueAllocated.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SOP Procedures List */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-emerald-600" />
                    Standard Operating Procedures (SOP Guidelines)
                  </h4>

                  <div className="space-y-3">
                    {selectedProjectForDetail.procedures.map((proc, idx) => (
                      <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                          <span className="text-emerald-800 font-mono">Step {proc.stepNumber}: {proc.title}</span>
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded font-semibold">
                            Deliverable: {proc.requiredDeliverable}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed pt-1">
                          {proc.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Payment Levels (if any) */}
                  {selectedProjectForDetail.paymentLevels && selectedProjectForDetail.paymentLevels.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Milestone Level Payout Schedule</h5>
                      <div className="space-y-1.5 text-xs">
                        {selectedProjectForDetail.paymentLevels.map((lvl, lIdx) => (
                          <div key={lIdx} className="flex items-center justify-between bg-emerald-50/60 px-3 py-2 rounded-lg border border-emerald-100">
                            <span className="font-medium text-slate-800">{lvl.levelName}</span>
                            <div className="flex items-center space-x-3 font-mono font-bold">
                              <span className="text-emerald-700">₹{lvl.payoutAmount.toLocaleString()}</span>
                              <span className="text-amber-600 text-[11px]">+{lvl.greenCredits} GCR</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => setSelectedProjectForDetail(null)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold"
                  >
                    Close Procedure Guide
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB TAB 2: MY TASKS & PERFORMANCE LOGS */}
      {subTab === 'tasks' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Consultant Task Execution & Performance</h3>
              <p className="text-xs text-slate-500">Accept open tasks, perform field audit procedures, and submit proof to collect wallet payout.</p>
            </div>
          </div>

          {/* Open Tasks Marketplace */}
          {openMarketplaceTasks.length > 0 && (
            <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                <PlusCircle className="w-4 h-4 text-emerald-700" />
                Available Tasks Open for Acceptance
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {openMarketplaceTasks.map(t => (
                  <div key={t.id} className="bg-white p-4 rounded-xl border border-emerald-200 space-y-3 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-700">{t.id}</span>
                      <span className="text-xs font-mono font-bold text-emerald-700">₹{t.payoutAmount.toLocaleString()}</span>
                    </div>

                    <h5 className="font-bold text-slate-900 text-xs">{t.title}</h5>
                    <p className="text-xs text-slate-600 leading-relaxed">{t.procedureSummary}</p>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-[11px] text-amber-700 font-bold flex items-center gap-1">
                        <Award className="w-3 h-3 text-amber-500" /> +{t.greenCredits} GCR
                      </span>
                      <button
                        onClick={() => handleAcceptTask(t.id)}
                        className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1"
                      >
                        <span>Accept & Start Task</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assigned & Submitted Tasks */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Assigned Tasks for {activeConsultant.name} ({myTasks.length})
              </h4>
            </div>

            {myTasks.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">
                No tasks currently assigned. Accept an open task above to begin audit execution.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {myTasks.map(t => (
                  <div key={t.id} className="p-5 space-y-3 hover:bg-slate-50/50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-mono font-bold text-slate-500">{t.id}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            t.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                            t.status === 'Submitted' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {t.status}
                          </span>
                        </div>
                        <h5 className="font-bold text-slate-900 text-sm">{t.title}</h5>
                        <p className="text-xs text-slate-500">{t.projectTitle}</p>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm font-bold font-mono text-emerald-700">₹{t.payoutAmount.toLocaleString()}</div>
                          <div className="text-[10px] text-amber-600 font-bold flex items-center justify-end gap-0.5">
                            <Award className="w-3 h-3 text-amber-500" /> +{t.greenCredits} GCR
                          </div>
                        </div>

                        {t.status === 'Accepted' && (
                          <button
                            onClick={() => setTaskForSubmission(t)}
                            className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 shadow-sm"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Submit Proof & Claim</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Submission Details if submitted or approved */}
                    {t.submissionNotes && (
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1.5">
                        <div className="font-semibold text-slate-800">Submitted Performance Notes:</div>
                        <p className="text-slate-600">{t.submissionNotes}</p>
                        {t.proofDocumentUrl && (
                          <a
                            href={t.proofDocumentUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-700 hover:underline font-semibold text-[11px]"
                          >
                            <FileText className="w-3 h-3" /> View Audit Proof Document
                          </a>
                        )}
                        {t.adminFeedback && (
                          <div className="mt-2 pt-2 border-t border-slate-200 text-emerald-800 font-semibold flex items-center gap-1.5 text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Admin Feedback: {t.adminFeedback}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal: Submit Performance & Output Proof */}
          {taskForSubmission && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <form onSubmit={handleSubmitPerformance} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200">
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">{taskForSubmission.id}</span>
                    <h3 className="text-base font-bold text-slate-900">Submit Audit Performance Proof</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{taskForSubmission.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTaskForSubmission(null)}
                    className="text-slate-400 hover:text-slate-600 font-bold text-lg px-2"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Performance Summary & Audit Findings:</label>
                    <textarea
                      required
                      rows={3}
                      value={submissionNotes}
                      onChange={e => setSubmissionNotes(e.target.value)}
                      placeholder="Detail your audit procedures performed, fuel data verified, and key energy conservation measures..."
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Proof Document / Audit Report Link:</label>
                    <input
                      type="url"
                      required
                      value={proofDocumentUrl}
                      onChange={e => setProofDocumentUrl(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-mono focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">CO2e Reduced (t):</label>
                      <input
                        type="number"
                        value={co2eReduced}
                        onChange={e => setCo2eReduced(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">kWh Saved:</label>
                      <input
                        type="number"
                        value={kwhSaved}
                        onChange={e => setKwhSaved(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">Audit Score (%):</label>
                      <input
                        type="number"
                        value={auditScore}
                        onChange={e => setAuditScore(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-800 text-[11px] font-medium">
                    Payout upon Admin Approval: <strong className="font-mono text-emerald-900">₹{taskForSubmission.payoutAmount.toLocaleString()}</strong> + <strong className="font-mono text-amber-700">+{taskForSubmission.greenCredits} GCR</strong>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setTaskForSubmission(null)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Performance Proof</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* SUB TAB 3: ECO MALL (PREDEFINED CONSULTANT INCOME) */}
      {subTab === 'ecomall' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Ecopoly Eco Mall Store</h3>
              <p className="text-xs text-slate-500">Every product and service has a predefined consultant income prescribed by Admin on launch.</p>
            </div>
            <span className="bg-emerald-800 text-white text-xs px-3 py-1 rounded-full font-bold shadow-sm">
              Admin Prescribed Referral Income
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(prod => (
              <div key={prod.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
                <div className="relative h-44 bg-slate-100">
                  <img
                    src={prod.imageUrl}
                    alt={prod.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 right-2 bg-emerald-950/90 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-emerald-700">
                    {prod.category}
                  </span>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-xs line-clamp-2 leading-snug">
                      {prod.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {prod.description}
                    </p>
                  </div>

                  {/* Pricing & Predefined Consultant Income */}
                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg space-y-1 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Retail Price:</span>
                      <span className="font-mono font-bold text-slate-900">₹{prod.price.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center justify-between font-bold text-emerald-800 pt-1 border-t border-emerald-200/60">
                      <span>Consultant Income:</span>
                      <span className="font-mono text-sm text-emerald-700">₹{prod.consultantIncome.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-amber-700 font-semibold">
                      <span>Green Credits Award:</span>
                      <span>+{prod.greenCredits} GCR</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setOrderProduct(prod)}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg px-3 py-2 text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Recommend / Order for Client</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Modal: Eco Mall Client Order */}
          {orderProduct && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <form onSubmit={handlePlaceOrder} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-200">
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">{orderProduct.id}</span>
                    <h3 className="text-base font-bold text-slate-900">Eco Mall Order for Client</h3>
                    <p className="text-xs text-slate-500">{orderProduct.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOrderProduct(null)}
                    className="text-slate-400 hover:text-slate-600 font-bold text-lg px-2"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200 space-y-1">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>Product Price:</span>
                      <span className="font-mono">₹{orderProduct.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-bold text-emerald-800">
                      <span>Your Predefined Wallet Payout:</span>
                      <span className="font-mono text-sm">₹{orderProduct.consultantIncome.toLocaleString()}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Client Business / Person Name:</label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={e => setClientName(e.target.value)}
                      placeholder="e.g. Acme Tech Parks Ltd"
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Client Mobile / WhatsApp:</label>
                    <input
                      type="text"
                      required
                      value={clientMobile}
                      onChange={e => setClientMobile(e.target.value)}
                      placeholder="e.g. +91 9344621432"
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setOrderProduct(null)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-sm"
                  >
                    Confirm Order & Credit Wallet
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* SUB TAB 4: FINANCIAL WALLET */}
      {subTab === 'wallet' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Financial Revenue Wallet & Payout Ledger</h3>
                <p className="text-xs text-slate-500">Real-time ledger tracking completed project task payouts, Eco Mall commissions, and Green Credits.</p>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl text-right">
                <span className="text-[10px] text-slate-500 font-semibold uppercase block">Withdrawable Balance</span>
                <span className="text-2xl font-bold font-mono text-emerald-800">
                  ₹{(wallet ? wallet.totalBalance : 0).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Itemized Income Breakdown Per Project & Client Matrix */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-2 gap-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-emerald-700" />
                    Itemized Income Breakdown Per Project & Client
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Detailed listing of consultant earnings itemized by individual client facility under each project.
                  </p>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded font-mono self-start sm:self-auto">
                  Multi-Client Wallet Tracking
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map(prj => {
                  const projectTxns = (wallet?.transactions || []).filter(t => t.projectId === prj.id || t.projectTitle === prj.title);
                  const totalProjectEarned = projectTxns.reduce((acc, t) => acc + t.amount, 0);

                  return (
                    <div key={prj.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                            {prj.id}
                          </span>
                          <h5 className="font-bold text-xs text-slate-900 mt-1">{prj.title}</h5>
                        </div>
                        <div className="text-right font-mono">
                          <span className="text-[9.5px] text-slate-500 uppercase block">Project Earnings</span>
                          <span className="text-sm font-bold text-emerald-700">₹{totalProjectEarned.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Client Revenue Allocation & Ledger:</span>
                        {prj.clients && prj.clients.length > 0 ? (
                          prj.clients.map(cli => {
                            const clientTxns = projectTxns.filter(t => t.clientName === cli.clientName);
                            const clientEarned = clientTxns.reduce((acc, t) => acc + t.amount, 0);

                            return (
                              <div key={cli.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                                <div>
                                  <span className="font-bold text-slate-900 block text-[11px]">{cli.clientName}</span>
                                  <span className="text-[9.5px] text-slate-500">{cli.industry} • {cli.location}</span>
                                  {clientTxns.length > 0 && (
                                    <span className="text-[9px] text-emerald-600 font-medium block mt-0.5">
                                      {clientTxns.length} Credited Milestone(s)
                                    </span>
                                  )}
                                </div>
                                <div className="text-right font-mono">
                                  <span className="font-bold text-emerald-800 text-xs block">₹{clientEarned.toLocaleString()}</span>
                                  <span className="text-[9px] text-slate-400">of ₹{cli.revenueAllocated.toLocaleString()} allocated</span>
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <div className="bg-slate-50 p-2 rounded text-[11px] text-slate-500 flex justify-between">
                            <span>{prj.clientName}</span>
                            <span className="font-bold font-mono text-emerald-700">₹{totalProjectEarned.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wallet Transactions Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] border-y border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Transaction ID</th>
                    <th className="py-3 px-4">Date & Time</th>
                    <th className="py-3 px-4">Project & Client</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-4 text-right">Amount (₹)</th>
                    <th className="py-3 px-4 text-right">Green Credits</th>
                    <th className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {wallet && wallet.transactions.length > 0 ? (
                    wallet.transactions.map(txn => (
                      <tr key={txn.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-slate-900">{txn.id}</td>
                        <td className="py-3 px-4 text-slate-500 text-[11px]">
                          {new Date(txn.date).toLocaleString()}
                        </td>
                        <td className="py-3 px-4 font-sans text-xs">
                          <span className="font-bold text-slate-900 block text-[11px]">
                            {txn.projectTitle || 'Ecopoly Direct Project'}
                          </span>
                          <span className="text-[10px] text-emerald-700 font-medium">
                            Client: {txn.clientName || 'CyberCity Tower A (IT Hub)'}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-sans">
                          <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px] font-semibold text-slate-800">
                            {txn.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-sans text-slate-800">{txn.description}</td>
                        <td className="py-3 px-4 text-right font-bold text-emerald-700">
                          +₹{txn.amount.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-amber-600">
                          +{txn.greenCredits} GCR
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded font-bold uppercase font-sans">
                            {txn.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-500 font-sans text-xs">
                        No transactions recorded yet for this consultant wallet context.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB TAB 5: PROJECT WALLET & REAL-TIME GREEN CREDIT LEDGER */}
      {subTab === 'project_wallet' && (() => {
        const myClients = clientAccounts.filter(a => a.owningConsultantId === activeConsultant.id);
        
        // Calculate total Green Credits
        const totalGcrFromClients = myClients.reduce((acc, c) => acc + (c.greenCreditsGenerated || 0), 0);
        const walletTxnsGcr = (wallet?.transactions || []).reduce((acc, t) => acc + (t.greenCredits || 0), 0);
        const totalGcr = Math.max(activeConsultant.greenCredits, totalGcrFromClients + walletTxnsGcr);

        // Aggregate Green Credits by Project
        const projectAggregation = projects.map(prj => {
          const enrolledClients = clientAccounts.filter(c => c.enrolledProjectIds.includes(prj.id));
          const prjTxns = (wallet?.transactions || []).filter(t => t.projectId === prj.id || t.projectTitle === prj.title);
          
          const clientGcrSum = enrolledClients.reduce((sum, c) => sum + (c.greenCreditsGenerated || 0), 0);
          const txnGcrSum = prjTxns.reduce((sum, t) => sum + (t.greenCredits || 0), 0);
          const totalPrjGcr = Math.max(prj.greenCreditsReward * Math.max(enrolledClients.length, 1), clientGcrSum + txnGcrSum);
          
          const totalPrjRevenue = enrolledClients.reduce((sum, c) => sum + c.totalBillingRevenue, prj.totalBudget);
          const totalConsultantEarnings = prjTxns.reduce((sum, t) => sum + t.amount, prj.fixedPayoutAmount || prj.totalBudget * 0.15);

          return {
            project: prj,
            enrolledClients,
            totalPrjGcr,
            totalPrjRevenue,
            totalConsultantEarnings,
            transactionCount: prjTxns.length
          };
        });

        // Construct Real-Time Ledger Records combining Wallet Transactions & Client Accounts
        const ledgerRecords: Array<{
          id: string;
          timestamp: string;
          clientName: string;
          projectTitle: string;
          category: string;
          greenCredits: number;
          financialPayout: number;
          type: string;
          status: 'Verified Audit' | 'Milestone Approved' | 'Project Expansion' | 'Ecopoly Credited';
        }> = [];

        // 1. From Wallet Transactions
        (wallet?.transactions || []).forEach(t => {
          ledgerRecords.push({
            id: `LEDGER-${t.id}`,
            timestamp: t.date,
            clientName: t.clientName || 'CyberCity Tower A',
            projectTitle: t.projectTitle || 'GHG Protocol Carbon Audit',
            category: 'Project Payout',
            greenCredits: t.greenCredits || 150,
            financialPayout: t.amount || 5000,
            type: t.type || 'Project Payout',
            status: t.status === 'Credited' ? 'Verified Audit' : 'Milestone Approved'
          });
        });

        // 2. From Client Accounts Enrolled
        clientAccounts.forEach(c => {
          if (c.owningConsultantId === activeConsultant.id) {
            c.enrolledProjectIds.forEach((pId, idx) => {
              const matchedPrj = projects.find(p => p.id === pId);
              ledgerRecords.push({
                id: `LEDGER-CLI-${c.id}-${idx + 1}`,
                timestamp: c.createdAt || new Date().toISOString(),
                clientName: c.clientName,
                projectTitle: matchedPrj ? matchedPrj.title : 'Net Zero Building Audit',
                category: matchedPrj ? matchedPrj.category : 'ESG Consulting',
                greenCredits: matchedPrj ? matchedPrj.greenCreditsReward : 200,
                financialPayout: Math.round(c.totalConsultantEarningsFromClient / Math.max(c.enrolledProjectIds.length, 1)),
                type: 'Multi-Project Enrollment',
                status: 'Project Expansion'
              });
            });
          }
        });

        // 3. Fallback mock entries if needed so ledger is populated
        if (ledgerRecords.length === 0) {
          ledgerRecords.push({
            id: 'LEDGER-INIT-101',
            timestamp: new Date().toISOString(),
            clientName: 'CyberCity Tower A (IT Park)',
            projectTitle: 'GHG Scope 1 & 2 Audit Master',
            category: 'Carbon Accounting',
            greenCredits: 250,
            financialPayout: 15000,
            type: 'Initial Audit Milestone',
            status: 'Verified Audit'
          });
          ledgerRecords.push({
            id: 'LEDGER-INIT-102',
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            clientName: 'Grand Horizon Resort & Spa',
            projectTitle: 'Rooftop Solar & Microgrid Feasibility',
            category: 'Renewable Energy',
            greenCredits: 450,
            financialPayout: 35000,
            type: 'SOP Verification Complete',
            status: 'Milestone Approved'
          });
        }

        // Apply filters
        const filteredLedger = ledgerRecords.filter(item => {
          const matchesSearch =
            item.clientName.toLowerCase().includes(ledgerSearchQuery.toLowerCase()) ||
            item.projectTitle.toLowerCase().includes(ledgerSearchQuery.toLowerCase()) ||
            item.id.toLowerCase().includes(ledgerSearchQuery.toLowerCase());

          const matchesStatus =
            ledgerStatusFilter === 'All' || item.status === ledgerStatusFilter;

          return matchesSearch && matchesStatus;
        });

        return (
          <div className="space-y-6">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-emerald-950 text-white rounded-2xl p-6 shadow-xl border border-emerald-800/40 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      REAL-TIME PROJECT GREEN CREDIT WALLET
                    </span>
                    <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full">
                      Ledger ID: W-GCR-{activeConsultant.id}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">Project Green Credit Earnings & Real-Time Ledger</h3>
                  <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                    Aggregated Green Credit rewards ({totalGcr} GCR) accrued across all Net Zero Project Masters and Corporate Client Accounts. Every audit submission generates immutable ledger entries tied to verified carbon offset credentials.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-4 flex-shrink-0">
                  <Award className="w-10 h-10 text-amber-400" />
                  <div>
                    <span className="text-[10px] text-slate-300 uppercase tracking-wider block font-semibold">Total Consultant Green Credits</span>
                    <span className="text-2xl font-black font-mono text-amber-300">{totalGcr.toLocaleString()} GCR</span>
                  </div>
                </div>
              </div>

              {/* KPI Breakdown Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-emerald-800/60 text-xs">
                <div className="bg-emerald-950/60 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-[10px] text-slate-400 block font-medium">Assigned Client Accounts</span>
                  <strong className="text-white font-mono text-base">{myClients.length} Accounts</strong>
                </div>
                <div className="bg-emerald-950/60 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-[10px] text-slate-400 block font-medium">Deployed Net Zero Projects</span>
                  <strong className="text-white font-mono text-base">{projects.length} Masters</strong>
                </div>
                <div className="bg-emerald-950/60 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-[10px] text-slate-400 block font-medium">Ledger Audit Entries</span>
                  <strong className="text-emerald-300 font-mono text-base">{ledgerRecords.length} Verified Entries</strong>
                </div>
                <div className="bg-emerald-950/60 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-[10px] text-slate-400 block font-medium">Carbon Mitigation Impact</span>
                  <strong className="text-amber-300 font-mono text-base">~{(totalGcr * 2.4).toFixed(0)} Tons CO₂e</strong>
                </div>
              </div>
            </div>

            {/* Aggregation Mode Selector & View Toggles */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-slate-700">Aggregate Green Credits By:</span>
                <div className="bg-slate-100 p-1 rounded-lg flex space-x-1">
                  <button
                    onClick={() => setLedgerViewMode('project')}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      ledgerViewMode === 'project'
                        ? 'bg-emerald-800 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    1. Net Zero Projects ({projectAggregation.length})
                  </button>
                  <button
                    onClick={() => setLedgerViewMode('client')}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      ledgerViewMode === 'client'
                        ? 'bg-emerald-800 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    2. Corporate Client Accounts ({myClients.length})
                  </button>
                </div>
              </div>

              <div className="text-xs text-slate-500 font-medium">
                Showing {ledgerViewMode === 'project' ? 'Project Masters' : 'Client Account Portfolios'} with real-time green credit aggregation.
              </div>
            </div>

            {/* Aggregated Section: BY PROJECT */}
            {ledgerViewMode === 'project' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectAggregation.map(({ project: prj, enrolledClients, totalPrjGcr, totalConsultantEarnings }) => (
                  <div key={prj.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 hover:border-emerald-500 transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                          {prj.id}
                        </span>
                        <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono">
                          <Award className="w-3.5 h-3.5 text-amber-600" />
                          +{totalPrjGcr} GCR Aggregated
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-slate-900 text-base">{prj.title}</h4>
                        <p className="text-xs text-slate-500">{prj.category} • Budget: ₹{prj.totalBudget.toLocaleString()}</p>
                      </div>

                      {/* Enrolled Clients List */}
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2">
                        <span className="text-[11px] font-bold text-slate-800 flex items-center justify-between">
                          <span>Clients Enrolled ({enrolledClients.length}):</span>
                          <span className="text-[10px] text-emerald-700 font-mono font-bold">₹{totalConsultantEarnings.toLocaleString()} Commission</span>
                        </span>

                        {enrolledClients.length > 0 ? (
                          <div className="space-y-1.5">
                            {enrolledClients.map(cli => (
                              <div key={cli.id} className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between text-xs">
                                <div>
                                  <span className="font-bold text-slate-900 block text-[11px]">{cli.clientName}</span>
                                  <span className="text-[9.5px] text-slate-500">{cli.industry} • {cli.city}</span>
                                </div>
                                <span className="bg-emerald-50 text-emerald-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-emerald-200">
                                  +{cli.greenCreditsGenerated || prj.greenCreditsReward} GCR
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="bg-white p-2 rounded border border-slate-200 text-center text-[11px] text-slate-500">
                            No corporate clients enrolled in this project master yet.
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Progress indicator */}
                    <div className="pt-2 border-t border-slate-100 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                        <span>Milestone Threshold: {prj.requiredGreenCreditsToUnlock} GCR</span>
                        <span className="font-bold text-emerald-800">Status: Unlocked & Earning</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-600 h-full rounded-full transition-all"
                          style={{ width: `${Math.min(100, (totalPrjGcr / Math.max(1, prj.requiredGreenCreditsToUnlock || 100)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Aggregated Section: BY CLIENT */}
            {ledgerViewMode === 'client' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myClients.map(acc => {
                  const enrolledPrjs = projects.filter(p => acc.enrolledProjectIds.includes(p.id));

                  return (
                    <div key={acc.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 hover:border-emerald-500 transition-all">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                          {acc.id}
                        </span>
                        <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono">
                          <Award className="w-3.5 h-3.5 text-amber-600" />
                          +{acc.greenCreditsGenerated} GCR Total
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-slate-900 text-base">{acc.clientName}</h4>
                        <p className="text-xs text-slate-500">{acc.companyName} • {acc.industry}</p>
                        <p className="text-[11px] text-emerald-700 font-medium mt-0.5">Contact: {acc.contactPerson} ({acc.city})</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Total Client Billing</span>
                          <strong className="text-slate-900 font-mono text-xs">₹{acc.totalBillingRevenue.toLocaleString()}</strong>
                        </div>
                        <div className="bg-emerald-50 p-2.5 rounded border border-emerald-200">
                          <span className="text-[10px] text-emerald-800 block">Consultant Commission</span>
                          <strong className="text-emerald-900 font-mono text-xs">₹{acc.totalConsultantEarningsFromClient.toLocaleString()}</strong>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold text-slate-800 block">
                          Enrolled Projects & Green Credit Contribution ({enrolledPrjs.length}):
                        </span>
                        <div className="space-y-1">
                          {enrolledPrjs.map(p => (
                            <div key={p.id} className="bg-emerald-50/60 p-2 rounded border border-emerald-100 flex items-center justify-between text-xs">
                              <div>
                                <span className="font-bold text-slate-900 block text-[11px]">{p.title}</span>
                                <span className="text-[9.5px] text-slate-500">{p.category}</span>
                              </div>
                              <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded font-bold font-mono">
                                +{p.greenCreditsReward} GCR
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* REAL-TIME AUDIT LEDGER RECORDS TABLE */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-700" />
                    <span>Real-Time Green Credit Audit Ledger Records</span>
                  </h4>
                  <p className="text-xs text-slate-500">
                    Chronological immutable ledger entries recording verified carbon offset milestones, project deployments, and consultant credit disbursements.
                  </p>
                </div>

                {/* Filter & Search Bar */}
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search ledger..."
                      value={ledgerSearchQuery}
                      onChange={e => setLedgerSearchQuery(e.target.value)}
                      className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold focus:ring-1 focus:ring-emerald-500 w-48"
                    />
                  </div>

                  <select
                    value={ledgerStatusFilter}
                    onChange={e => setLedgerStatusFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Verified Audit">Verified Audit</option>
                    <option value="Milestone Approved">Milestone Approved</option>
                    <option value="Project Expansion">Project Expansion</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] border-y border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Ledger Record ID</th>
                      <th className="py-3 px-4">Timestamp</th>
                      <th className="py-3 px-4">Client Account</th>
                      <th className="py-3 px-4">Project Master & Category</th>
                      <th className="py-3 px-4 text-right">Green Credits</th>
                      <th className="py-3 px-4 text-right">Payout Amount (₹)</th>
                      <th className="py-3 px-4 text-center">Audit Status</th>
                      <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {filteredLedger.length > 0 ? (
                      filteredLedger.map(rec => (
                        <tr key={rec.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-900 text-[11px]">{rec.id}</td>
                          <td className="py-3 px-4 text-slate-500 text-[10.5px]">
                            {new Date(rec.timestamp).toLocaleString()}
                          </td>
                          <td className="py-3 px-4 font-sans">
                            <span className="font-bold text-slate-900 block text-xs">{rec.clientName}</span>
                            <span className="text-[10px] text-emerald-700 font-medium">Verified Account</span>
                          </td>
                          <td className="py-3 px-4 font-sans">
                            <span className="font-bold text-slate-800 block text-xs">{rec.projectTitle}</span>
                            <span className="text-[10px] text-slate-400">{rec.category} • {rec.type}</span>
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-amber-600 text-xs">
                            +{rec.greenCredits} GCR
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-emerald-700 text-xs">
                            +₹{rec.financialPayout.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase font-sans border ${
                              rec.status === 'Verified Audit'
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                                : rec.status === 'Milestone Approved'
                                ? 'bg-amber-100 text-amber-900 border-amber-300'
                                : 'bg-slate-100 text-slate-800 border-slate-300'
                            }`}>
                              {rec.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center font-sans">
                            <button
                              onClick={() => alert(`Official Green Credit Ledger Certificate for ${rec.id}\nClient: ${rec.clientName}\nProject: ${rec.projectTitle}\nCredits Issued: +${rec.greenCredits} GCR\nAudit Status: ${rec.status}`)}
                              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded text-[10px] font-bold inline-flex items-center gap-1 transition-colors"
                            >
                              <FileText className="w-3 h-3 text-emerald-700" />
                              <span>Audit Proof</span>
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-500 font-sans text-xs">
                          No real-time ledger entries match your filter or search query.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      })()}

      {/* SUB TAB 7: DIGITAL KIT LIBRARY & ADMIN DOCUMENT MANAGEMENT */}
      {subTab === 'digital_kit_library' && (() => {
        // Stats calculations
        const totalBrochures = digitalKits.filter(k => k.category === 'E-Brochure').length;
        const totalNewsletters = digitalKits.filter(k => k.category === 'Newsletter Template').length;
        const totalProjectDocs = digitalKits.filter(k => k.category === 'Project Documentation').length;
        const totalDownloads = digitalKits.reduce((acc, k) => acc + (k.downloadsCount || 0), 0);

        // Filter digital kits
        const filteredKits = digitalKits.filter(item => {
          const matchesSearch =
            item.title.toLowerCase().includes(kitSearchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(kitSearchQuery.toLowerCase()) ||
            (item.targetProjectTitle && item.targetProjectTitle.toLowerCase().includes(kitSearchQuery.toLowerCase())) ||
            item.id.toLowerCase().includes(kitSearchQuery.toLowerCase());

          const matchesCategory =
            kitCategoryFilter === 'All' || item.category === kitCategoryFilter;

          const matchesProject =
            kitProjectFilter === 'All' || item.targetProjectId === kitProjectFilter;

          return matchesSearch && matchesCategory && matchesProject;
        });

        return (
          <div className="space-y-6">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-emerald-800/40 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      ADMINISTRATOR DIGITAL KIT LIBRARY
                    </span>
                    <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full">
                      Central Document Hub
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">E-Brochures, Newsletter Templates & Project Documentation</h3>
                  <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                    Repository managed by Net Zero Administrators. Download high-converting executive E-brochures, newsletter templates, project-specific audit questionnaires, and client agreements to pitch C-suite executives.
                  </p>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <button
                    onClick={() => setShowUploadKitModal(true)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg hover:shadow-emerald-900/40 transition-all border border-emerald-400/30"
                  >
                    <PlusCircle className="w-4 h-4 text-amber-300" />
                    <span>Upload Kit Document (Admin)</span>
                  </button>
                </div>
              </div>

              {/* KPI Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-emerald-800/60 text-xs">
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium">Executive E-Brochures</span>
                  <strong className="text-emerald-300 font-mono text-base">{totalBrochures} Files</strong>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium">Newsletter Templates</span>
                  <strong className="text-amber-300 font-mono text-base">{totalNewsletters} Templates</strong>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium">Project Documentation</span>
                  <strong className="text-blue-300 font-mono text-base">{totalProjectDocs} Docs</strong>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium">Consultant Downloads</span>
                  <strong className="text-white font-mono text-base">{totalDownloads} Downloads</strong>
                </div>
              </div>
            </div>

            {uploadKitSuccessMsg && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-3.5 rounded-xl text-xs font-bold flex items-center justify-between shadow-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{uploadKitSuccessMsg}</span>
                </div>
                <button onClick={() => setUploadKitSuccessMsg('')} className="text-emerald-700 hover:text-emerald-900">✕</button>
              </div>
            )}

            {/* Filter and Search Bar */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search e-brochures, newsletter templates, SOP docs..."
                    value={kitSearchQuery}
                    onChange={e => setKitSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Project Filter */}
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-slate-700 whitespace-nowrap">Filter By Project:</span>
                  <select
                    value={kitProjectFilter}
                    onChange={e => setKitProjectFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="All">All Net Zero Project Masters</option>
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.id}: {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Category Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pt-1 pb-1 text-xs">
                {['All', 'E-Brochure', 'Newsletter Template', 'Project Documentation', 'Relationship Tool'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setKitCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap ${
                      kitCategoryFilter === cat
                        ? 'bg-emerald-800 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {cat === 'All' ? '📁 All Library Categories' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of Digital Kit Documents */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredKits.length > 0 ? (
                filteredKits.map(item => {
                  const isBrochure = item.category === 'E-Brochure';
                  const isNewsletter = item.category === 'Newsletter Template';
                  const isProjectDoc = item.category === 'Project Documentation';

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 hover:border-emerald-500 transition-all flex flex-col justify-between group"
                    >
                      <div className="space-y-3">
                        {/* Header Badges */}
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full font-mono uppercase border ${
                            isBrochure
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : isNewsletter
                              ? 'bg-amber-100 text-amber-900 border-amber-300'
                              : isProjectDoc
                              ? 'bg-blue-100 text-blue-900 border-blue-300'
                              : 'bg-purple-100 text-purple-900 border-purple-300'
                          }`}>
                            {item.category}
                          </span>

                          <div className="flex items-center space-x-1">
                            <span className="text-[10px] font-mono bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded">
                              {item.format} • {item.fileSize}
                            </span>
                            <button
                              onClick={() => handleDeleteKitAsset(item.id, item.title)}
                              title="Delete Asset (Admin)"
                              className="text-slate-400 hover:text-red-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Title & Description */}
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-emerald-700 transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-3 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Associated Project Tag */}
                        {item.targetProjectTitle && (
                          <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-[11px]">
                            <span className="text-slate-400 font-medium block text-[9.5px] uppercase tracking-wider">Associated Project Master:</span>
                            <span className="font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                              <Briefcase className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                              <span className="truncate">{item.targetProjectTitle}</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Footer Actions & Metadata */}
                      <div className="pt-3 border-t border-slate-100 space-y-3">
                        <div className="flex items-center justify-between text-[10.5px] text-slate-400 font-medium">
                          <span>{item.uploadedBy}</span>
                          <span className="font-mono text-emerald-700 font-bold">{item.downloadsCount} downloads</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <button
                            onClick={() => setPreviewingKitItem(item)}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-600" />
                            <span>Preview</span>
                          </button>

                          <button
                            onClick={() => handleDownloadKitAsset(item)}
                            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                          >
                            <Download className="w-3.5 h-3.5 text-amber-300" />
                            <span>Download</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
                  <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
                  <h4 className="font-bold text-slate-800 text-base">No Digital Kit Documents Found</h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    There are no e-brochures, newsletter templates, or project documentation matching your current filter. Use the button above to upload a new asset.
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Modal: Add Prospect Client to Consultant Funnel */}
      {showAddClientModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddClientAccount} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">PERMANENT ACCOUNT PORTFOLIO</span>
                <h3 className="text-lg font-bold text-slate-900">Add Prospect Corporate Client</h3>
                <p className="text-xs text-slate-500">
                  Assign client under <strong>{activeConsultant.name}</strong> ({activeConsultant.id})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddClientModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-900 text-[11px] leading-relaxed">
                <strong>Account Rule:</strong> Once created, this client account remains permanently linked to {activeConsultant.name}. All future carbon audits, solar installations, or Eco Mall billing will credit income directly to your wallet.
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Client Business / Organization Name *</label>
                <input
                  type="text"
                  required
                  value={newClientName}
                  onChange={e => setNewClientName(e.target.value)}
                  placeholder="e.g. Apex Biotech Tech Park"
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Company Legal Name</label>
                  <input
                    type="text"
                    value={newCompanyName}
                    onChange={e => setNewCompanyName(e.target.value)}
                    placeholder="e.g. Apex Biotech Pvt Ltd"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Industry Vertical</label>
                  <select
                    value={newIndustry}
                    onChange={e => setNewIndustry(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="Commercial Real Estate">Commercial Real Estate</option>
                    <option value="Manufacturing & Industrial">Manufacturing & Industrial</option>
                    <option value="Hospitality & Resorts">Hospitality & Resorts</option>
                    <option value="Healthcare & Hospitals">Healthcare & Hospitals</option>
                    <option value="IT & Data Centers">IT & Data Centers</option>
                    <option value="Educational Institutions">Educational Institutions</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Contact Person</label>
                  <input
                    type="text"
                    value={newContactPerson}
                    onChange={e => setNewContactPerson(e.target.value)}
                    placeholder="e.g. Vikram Singh (Facility Head)"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">City / Region</label>
                  <input
                    type="text"
                    value={newClientCity}
                    onChange={e => setNewClientCity(e.target.value)}
                    placeholder="e.g. Gurugram, NCR"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Official Email</label>
                  <input
                    type="email"
                    value={newClientEmail}
                    onChange={e => setNewClientEmail(e.target.value)}
                    placeholder="e.g. esg@apexbiotech.com"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={newClientPhone}
                    onChange={e => setNewClientPhone(e.target.value)}
                    placeholder="e.g. +91 9811002233"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Initial Scope & Audit Notes</label>
                <textarea
                  rows={2}
                  value={newClientNotes}
                  onChange={e => setNewClientNotes(e.target.value)}
                  placeholder="Notes on energy consumption, solar roof space, carbon footprint targets..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowAddClientModal(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-sm flex items-center space-x-1"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Register Permanent Account</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Enroll Client in Additional Project Master (Multi-Project Account Expansion) */}
      {expandingClientAccount && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleEnrollClientInProject} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">ACCOUNT EXPANSION ENGINE</span>
                <h3 className="text-base font-bold text-slate-900">Enroll Client in Additional Project</h3>
                <p className="text-xs text-slate-500">{expandingClientAccount.clientName} ({expandingClientAccount.id})</p>
              </div>
              <button
                type="button"
                onClick={() => setExpandingClientAccount(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>Client Account:</span>
                  <span>{expandingClientAccount.clientName}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Permanent Account Holder:</span>
                  <span className="font-bold text-emerald-800">{expandingClientAccount.owningConsultantName}</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Select Net Zero Project Master to Deploy:</label>
                <select
                  value={selectedExpansionProjectId}
                  onChange={e => setSelectedExpansionProjectId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 font-bold focus:ring-1 focus:ring-emerald-500"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>
                      [{p.id}] {p.title} (Req: {p.requiredGreenCreditsToUnlock || 0} GCR)
                    </option>
                  ))}
                </select>
              </div>

              {selectedExpansionProjectId && (() => {
                const selPrj = projects.find(p => p.id === selectedExpansionProjectId);
                const reqGcr = selPrj?.requiredGreenCreditsToUnlock || 0;
                const hasCredits = activeConsultant.greenCredits >= reqGcr;

                return (
                  <div className="space-y-2">
                    <div className="bg-emerald-50/80 p-3 rounded-lg border border-emerald-200 space-y-1.5">
                      <div className="flex justify-between text-slate-700">
                        <span>Project Budget / Billing:</span>
                        <strong className="font-mono text-slate-900">₹{(selPrj?.totalBudget || 0).toLocaleString()}</strong>
                      </div>
                      <div className="flex justify-between font-bold text-emerald-900">
                        <span>Your Consultant Commission:</span>
                        <strong className="font-mono text-emerald-800 text-sm">₹{(selPrj?.fixedPayoutAmount || (selPrj?.totalBudget || 0) * 0.15).toLocaleString()}</strong>
                      </div>
                      <div className="flex justify-between text-amber-700 font-semibold">
                        <span>Green Credits Award:</span>
                        <strong className="font-mono">+{selPrj?.greenCreditsReward || 150} GCR</strong>
                      </div>
                    </div>

                    {!hasCredits ? (
                      <div className="bg-rose-50 border border-rose-200 text-rose-800 p-2.5 rounded-lg text-[11px] font-semibold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                        <span>Permission Locked: Requires {reqGcr} GCR. You have {activeConsultant.greenCredits} GCR. Complete Learning Hub courses to unlock.</span>
                      </div>
                    ) : (
                      <div className="bg-emerald-100 border border-emerald-300 text-emerald-900 p-2.5 rounded-lg text-[11px] font-semibold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                        <span>Permission Unlocked: Your rank satisfies the {reqGcr} GCR requirement.</span>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setExpandingClientAccount(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold shadow-sm flex items-center space-x-1"
              >
                <FolderPlus className="w-4 h-4 text-amber-300" />
                <span>Enroll Client in Project</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Admin Upload Digital Kit Document */}
      {showUploadKitModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleUploadKitItem} className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">NET ZERO ADMINISTRATION PORTAL</span>
                <h3 className="text-lg font-bold text-slate-900">Upload Digital Kit Document</h3>
                <p className="text-xs text-slate-500">Publish E-Brochures, Newsletter Templates, or SOP documents for consultant enablement.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowUploadKitModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Document Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2026 Corporate GHG Scope 1-3 Audit E-Brochure"
                  value={uploadKitTitle}
                  onChange={e => setUploadKitTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Category *</label>
                  <select
                    value={uploadKitCategory}
                    onChange={e => setUploadKitCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-medium"
                  >
                    <option value="E-Brochure">E-Brochure</option>
                    <option value="Newsletter Template">Newsletter Template</option>
                    <option value="Project Documentation">Project Documentation</option>
                    <option value="Relationship Tool">Relationship Tool</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">File Format *</label>
                  <select
                    value={uploadKitFormat}
                    onChange={e => setUploadKitFormat(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-medium"
                  >
                    <option value="PDF">PDF Document</option>
                    <option value="PPTX">PPTX Deck</option>
                    <option value="DOCX">DOCX Agreement</option>
                    <option value="ZIP">ZIP Bundle</option>
                    <option value="XLSX">XLSX Audit Tool</option>
                    <option value="HTML">HTML Newsletter</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Estimated Size</label>
                  <input
                    type="text"
                    value={uploadKitFileSize}
                    onChange={e => setUploadKitFileSize(e.target.value)}
                    placeholder="e.g. 3.2 MB"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Target Project Master (Optional)</label>
                <select
                  value={uploadKitTargetProjectId}
                  onChange={e => setUploadKitTargetProjectId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-medium"
                >
                  <option value="">General Asset (Applicable across all Net Zero Projects)</option>
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.id}: {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Executive Summary / Description *</label>
                <textarea
                  rows={2}
                  required
                  value={uploadKitDescription}
                  onChange={e => setUploadKitDescription(e.target.value)}
                  placeholder="Outline key value proposition, target client persona, and how consultants should leverage this kit..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Document Content / Preview Text / Code Snippet</label>
                <textarea
                  rows={4}
                  value={uploadKitPreviewContent}
                  onChange={e => setUploadKitPreviewContent(e.target.value)}
                  placeholder="Paste table structure, newsletter template HTML/text, or executive brochure key bullet points..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Publisher Name / Designation</label>
                <input
                  type="text"
                  value={uploadKitUploadedBy}
                  onChange={e => setUploadKitUploadedBy(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowUploadKitModal(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-sm flex items-center space-x-1"
              >
                <Upload className="w-4 h-4 text-amber-300" />
                <span>Publish Document Asset</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Document Preview Modal */}
      {previewingKitItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase bg-emerald-100 px-2 py-0.5 rounded">
                    {previewingKitItem.category}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {previewingKitItem.format} • {previewingKitItem.fileSize}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{previewingKitItem.title}</h3>
                <p className="text-xs text-slate-500">ID: {previewingKitItem.id} • Published by {previewingKitItem.uploadedBy}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewingKitItem(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">Overview & Usage Instructions:</span>
                <p className="text-slate-700 leading-relaxed">{previewingKitItem.description}</p>
              </div>

              {previewingKitItem.targetProjectTitle && (
                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-emerald-900 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase block">TARGET PROJECT MASTER</span>
                    <strong className="text-xs">{previewingKitItem.targetProjectTitle}</strong>
                  </div>
                  <Briefcase className="w-5 h-5 text-emerald-700" />
                </div>
              )}

              {/* Document Content / Template Code Display */}
              <div className="space-y-1.5">
                <span className="font-bold text-slate-800 block text-xs flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-700" />
                  <span>Document Structure & Content Preview:</span>
                </span>
                <div className="bg-slate-900 text-emerald-300 p-4 rounded-xl border border-slate-800 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-72">
                  {previewingKitItem.previewContent || '[NO DIRECT PREVIEW CODE PROVIDED - FULL DOWNLOAD AVAILABLE BELOW]'}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 font-medium">
                {previewingKitItem.downloadsCount} consultants have downloaded this document
              </span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setPreviewingKitItem(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-semibold"
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleDownloadKitAsset(previewingKitItem);
                    setPreviewingKitItem(null);
                  }}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-sm flex items-center space-x-1.5"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>Download Document Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Digital Launch Kit Modal */}
      {projectForKitModal && (
        <ProjectKitModal
          project={projectForKitModal}
          onClose={() => setProjectForKitModal(null)}
        />
      )}
    </div>
  );
};
