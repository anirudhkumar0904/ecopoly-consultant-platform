import React, { useState, useEffect } from 'react';
import { Consultant, NotificationLog, NetZeroProject, RealTimeTask, EcoMallProduct } from '../types';
import { TaskManagement } from './TaskManagement';
import { ConsultantProgressSummary } from './ConsultantProgressSummary';
import { LayoutDashboard, Users, Clock, CheckCircle2, XCircle, Search, Download, Filter, RefreshCw, Mail, MessageSquare, ExternalLink, ShieldAlert, PlusCircle, Briefcase, ShoppingBag, Award, Check, Send, UserCheck, DollarSign, Calendar, FileText, Building } from 'lucide-react';

interface AdminDashboardProps {
  consultants: Consultant[];
  onConsultantsUpdate: (updatedList: Consultant[]) => void;
  goToAcceptance: (token: string) => void;
  mode?: 'crm' | 'admin';
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  consultants,
  onConsultantsUpdate,
  goToAcceptance,
  mode = 'admin'
}) => {
  const [activeAdminTab, setActiveAdminTab] = useState<'crm' | 'project_task_mgmt' | 'assign_task' | 'create_project' | 'audit_tasks' | 'ecomall_admin'>(
    mode === 'crm' ? 'crm' : 'create_project'
  );

  useEffect(() => {
    if (mode === 'crm') {
      setActiveAdminTab('crm');
    } else if (mode === 'admin') {
      setActiveAdminTab('create_project');
    }
  }, [mode]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [notifications, setNotifications] = useState<NotificationLog[]>([]);
  const [loadingNotifs, setLoadingNotifs] = useState(false);

  // Real-time tasks & projects state in Admin
  const [adminTasks, setAdminTasks] = useState<RealTimeTask[]>([]);
  const [adminProjects, setAdminProjects] = useState<NetZeroProject[]>([]);
  const [adminMallProducts, setAdminMallProducts] = useState<EcoMallProduct[]>([]);

  // Project / Task Management State
  const [mgmtTargetType, setMgmtTargetType] = useState<'individual' | 'group'>('group');
  const [mgmtRewardType, setMgmtRewardType] = useState<'fixed' | 'percentage'>('percentage');
  const [mgmtRewardFixed, setMgmtRewardFixed] = useState('25000');
  const [mgmtRewardPercent, setMgmtRewardPercent] = useState('15');
  const [mgmtProjectBudget, setMgmtProjectBudget] = useState('150000');
  const [mgmtGreenCredits, setMgmtGreenCredits] = useState('350');

  // Filter Group State
  const [mgmtFilterProfession, setMgmtFilterProfession] = useState('All Professions');
  const [mgmtFilterStatus, setMgmtFilterStatus] = useState('All Statuses');
  const [mgmtFilterCity, setMgmtFilterCity] = useState('All Cities');

  // SOP Procedure Steps & Details
  const [mgmtTaskTitle, setMgmtTaskTitle] = useState('Scope 1 & 2 Decarbonization Field Audit');
  const [mgmtClientName, setMgmtClientName] = useState('CyberPark Energy Solutions');
  const [mgmtCategory, setMgmtCategory] = useState<'GHG Audit' | 'Energy Efficiency' | 'Solar Rooftop' | 'Waste to Energy' | 'Carbon Credit Verification'>('GHG Audit');
  const [mgmtProcedure1, setMgmtProcedure1] = useState('Step 1: Energy & Fuel Data Matrix Audit (Deliverable: Utility Baseline Sheet)');
  const [mgmtProcedure2, setMgmtProcedure2] = useState('Step 2: On-site Scope 1 & 2 Field Scan (Deliverable: Emissions Verification Report)');
  const [mgmtProcedure3, setMgmtProcedure3] = useState('Step 3: Net Zero Reduction Roadmap (Deliverable: Carbon Mitigation Blueprint)');
  const [mgmtDeadline, setMgmtDeadline] = useState('2026-10-15');
  const [mgmtSuccessMsg, setMgmtSuccessMsg] = useState('');

  // Task Assignment Form State
  const [selectedConsultantId, setSelectedConsultantId] = useState<string>('');
  const [taskProjectSelection, setTaskProjectSelection] = useState<string>('PRJ-2026-101');
  const [assignTaskTitle, setAssignTaskTitle] = useState('Scope 1 Direct GHG Emissions Field Verification');
  const [assignTaskCategory, setAssignTaskCategory] = useState<'GHG Audit' | 'Energy Efficiency' | 'Solar Rooftop' | 'Waste to Energy' | 'Carbon Credit Verification'>('GHG Audit');
  const [assignPayoutAmount, setAssignPayoutAmount] = useState('18000');
  const [assignGreenCredits, setAssignGreenCredits] = useState('250');
  const [assignProcedureSummary, setAssignProcedureSummary] = useState('Conduct on-site facility energy measurement, extract fuel logs, and map Scope 1 direct CO2e emissions using Ecopoly standard guidelines.');
  const [assignDeadline, setAssignDeadline] = useState('2026-09-30');
  const [assignSuccessMsg, setAssignSuccessMsg] = useState('');

  // Auto-set selected consultant ID on load
  useEffect(() => {
    if (consultants.length > 0 && !selectedConsultantId) {
      setSelectedConsultantId(consultants[0].id);
    }
  }, [consultants]);

  // Project Creation Form State
  const [prjTitle, setPrjTitle] = useState('');
  const [prjClient, setPrjClient] = useState('');
  const [prjCategory, setPrjCategory] = useState<'GHG Audit' | 'Energy Efficiency' | 'Solar Rooftop' | 'Waste to Energy' | 'Carbon Credit Verification'>('GHG Audit');
  const [prjLocation, setPrjLocation] = useState('New Delhi, India');
  const [prjDescription, setPrjDescription] = useState('');
  const [prjPayoutType, setPrjPayoutType] = useState<'Fixed Amount' | 'Milestone Levels' | 'Percentage Commission' | 'Per Task'>('Fixed Amount');
  const [prjBudget, setPrjBudget] = useState('35000');
  const [prjGreenCredits, setPrjGreenCredits] = useState('400');
  const [prjProcedure1, setPrjProcedure1] = useState('Scope 1 & 2 Energy Baseline Audit');
  const [prjProcedure2, setPrjProcedure2] = useState('On-site Field Scan & Mitigation Blueprint');
  const [prjSuccessMsg, setPrjSuccessMsg] = useState('');

  // Multi-Client Portfolio State for Launching Projects
  const [prjClientsList, setPrjClientsList] = useState<{ id: string; clientName: string; industry: string; location: string; revenueAllocated: number; status: 'Active' | 'Pending' | 'Completed'; tasksAssignedCount: number }[]>([
    { id: 'CLI-101', clientName: 'CyberCity Tower A (IT Hub)', industry: 'Commercial IT Park', location: 'Bengaluru Tech Corridor', revenueAllocated: 15000, status: 'Active', tasksAssignedCount: 2 },
    { id: 'CLI-102', clientName: 'AeroSpace Logistics Park', industry: 'Logistics & Warehousing', location: 'Hyderabad Airport Zone', revenueAllocated: 12000, status: 'Active', tasksAssignedCount: 1 },
    { id: 'CLI-103', clientName: 'Vertex Pharma R&D Facility', industry: 'Pharmaceutical R&D', location: 'Pune Sector 4', revenueAllocated: 8000, status: 'Active', tasksAssignedCount: 1 }
  ]);

  const [newClientName, setNewClientName] = useState('');
  const [newClientIndustry, setNewClientIndustry] = useState('');
  const [newClientLocation, setNewClientLocation] = useState('');
  const [newClientRevenue, setNewClientRevenue] = useState('10000');

  const handleAddClientToProject = () => {
    if (!newClientName) return;
    setPrjClientsList(prev => [
      ...prev,
      {
        id: `CLI-${Date.now()}`,
        clientName: newClientName,
        industry: newClientIndustry || 'General Enterprise',
        location: newClientLocation || prjLocation || 'India Hub',
        revenueAllocated: Number(newClientRevenue) || 10000,
        status: 'Active',
        tasksAssignedCount: 1
      }
    ]);
    setNewClientName('');
    setNewClientIndustry('');
    setNewClientLocation('');
    setNewClientRevenue('10000');
  };

  const handleRemoveClientFromProject = (id: string) => {
    setPrjClientsList(prev => prev.filter(c => c.id !== id));
  };

  // Eco Mall Product Creation Form State
  const [mallTitle, setMallTitle] = useState('');
  const [mallCategory, setMallCategory] = useState<'Audit Hardware' | 'SaaS Software' | 'Solar Solutions' | 'Carbon Offset Kits' | 'IoT Energy Nodes'>('Audit Hardware');
  const [mallPrice, setMallPrice] = useState('30000');
  const [mallIncome, setMallIncome] = useState('4500'); // 15% consultant income prescribed by admin
  const [mallCredits, setMallCredits] = useState('200');
  const [mallDesc, setMallDesc] = useState('');
  const [mallSuccessMsg, setMallSuccessMsg] = useState('');

  // Fetch admin tasks & projects
  const fetchAdminTasks = async () => {
    try {
      const [tRes, pRes, mRes] = await Promise.all([
        fetch('/api/tasks'),
        fetch('/api/projects'),
        fetch('/api/eco-mall/products')
      ]);
      const tData = await tRes.json();
      const pData = await pRes.json();
      const mData = await mRes.json();
      if (tData.tasks) setAdminTasks(tData.tasks);
      if (pData.projects) setAdminProjects(pData.projects);
      if (mData.products) setAdminMallProducts(mData.products);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    fetchAdminTasks();
  }, []);

  // Handle Admin Project Launch
  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: prjTitle,
          clientName: prjClient || (prjClientsList[0] ? prjClientsList[0].clientName : 'Enterprise Group'),
          clients: prjClientsList,
          category: prjCategory,
          location: prjLocation,
          description: prjDescription,
          payoutType: prjPayoutType,
          totalBudget: Number(prjBudget),
          greenCreditsReward: Number(prjGreenCredits),
          procedures: [
            { stepNumber: 1, title: prjProcedure1, description: 'Follow Ecopoly Net Zero Standard Procedure Step 1', requiredDeliverable: 'Data Matrix' },
            { stepNumber: 2, title: prjProcedure2, description: 'Follow Ecopoly Net Zero Standard Procedure Step 2', requiredDeliverable: 'Verification Report' }
          ]
        })
      });

      const data = await res.json();
      if (data.success) {
        setPrjSuccessMsg(`Project "${prjTitle}" successfully launched to consultant marketplace!`);
        setPrjTitle('');
        setPrjClient('');
        setPrjDescription('');
        fetchAdminTasks();
        setTimeout(() => setPrjSuccessMsg(''), 6000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Admin Task Performance Approval
  const handleApproveTask = async (taskId: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminFeedback: 'Verified and approved by Ecopoly Admin Desk.'
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchAdminTasks();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Admin Eco Mall Product Creation
  const handleCreateMallProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/eco-mall/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: mallTitle,
          category: mallCategory,
          price: Number(mallPrice),
          consultantIncome: Number(mallIncome),
          greenCredits: Number(mallCredits),
          description: mallDesc
        })
      });
      const data = await res.json();
      if (data.success) {
        setMallSuccessMsg(`Eco Mall product "${mallTitle}" launched with ₹${Number(mallIncome).toLocaleString()} consultant referral payout!`);
        setMallTitle('');
        setMallDesc('');
        fetchAdminTasks();
        setTimeout(() => setMallSuccessMsg(''), 6000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Direct Task Assignment to Selected Consultant
  const handleAssignTaskToConsultant = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetConsultant = consultants.find(c => c.id === selectedConsultantId);
    if (!targetConsultant) return;

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: taskProjectSelection,
          title: assignTaskTitle,
          category: assignTaskCategory,
          payoutAmount: Number(assignPayoutAmount),
          greenCredits: Number(assignGreenCredits),
          procedureSummary: assignProcedureSummary,
          consultantId: targetConsultant.id,
          consultantName: targetConsultant.name
        })
      });

      const data = await res.json();
      if (data.success) {
        setAssignSuccessMsg(`Task "${assignTaskTitle}" successfully assigned to ${targetConsultant.name} (${targetConsultant.id}) with ₹${Number(assignPayoutAmount).toLocaleString()} monetary payout! Notification dispatched to consultant.`);
        fetchAdminTasks();
        setTimeout(() => setAssignSuccessMsg(''), 8000);
      }
    } catch (err) {
      console.error('Error assigning task:', err);
    }
  };


  // Filter matching group consultants for project/task assignment
  const matchingGroupConsultants = consultants.filter(c => {
    const matchProf = mgmtFilterProfession === 'All Professions' || c.profession === mgmtFilterProfession;
    const matchStatus = mgmtFilterStatus === 'All Statuses' || c.status === mgmtFilterStatus;
    const matchCity = mgmtFilterCity === 'All Cities' || c.city.toLowerCase().includes(mgmtFilterCity.toLowerCase());
    return matchProf && matchStatus && matchCity;
  });

  // Calculate monetary reward amount (Fixed vs Percentage-based)
  const calculatedPayoutAmount = mgmtRewardType === 'percentage'
    ? Math.round((Number(mgmtProjectBudget) * Number(mgmtRewardPercent)) / 100)
    : Number(mgmtRewardFixed);

  // Handle Dispatch Project & Task to Target Consultant / Filtered Group
  const handleDispatchProjectTask = async (e: React.FormEvent) => {
    e.preventDefault();

    let targetList: { id: string; name: string }[] = [];

    if (mgmtTargetType === 'individual') {
      const selected = consultants.find(c => c.id === selectedConsultantId);
      if (!selected) return;
      targetList = [{ id: selected.id, name: selected.name }];
    } else {
      targetList = matchingGroupConsultants.map(c => ({ id: c.id, name: c.name }));
    }

    if (targetList.length === 0) {
      alert('No consultants match your selected filters. Please adjust your target filter.');
      return;
    }

    try {
      // 1. Create client project entry
      const projectRes = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: mgmtTaskTitle,
          clientName: mgmtClientName,
          category: mgmtCategory,
          location: 'Regional Field Site',
          description: `SOP Procedures attached:\n1. ${mgmtProcedure1}\n2. ${mgmtProcedure2}\n3. ${mgmtProcedure3}`,
          payoutType: mgmtRewardType === 'percentage' ? 'Percentage Commission' : 'Fixed Amount',
          totalBudget: Number(mgmtProjectBudget),
          fixedPayoutAmount: mgmtRewardType === 'fixed' ? Number(mgmtRewardFixed) : undefined,
          commissionPercent: mgmtRewardType === 'percentage' ? Number(mgmtRewardPercent) : undefined,
          greenCreditsReward: Number(mgmtGreenCredits),
          procedures: [
            { stepNumber: 1, title: 'Step 1 SOP Procedure', description: mgmtProcedure1, requiredDeliverable: 'Utility Baseline Sheet' },
            { stepNumber: 2, title: 'Step 2 SOP Procedure', description: mgmtProcedure2, requiredDeliverable: 'Field Scan Report' },
            { stepNumber: 3, title: 'Step 3 SOP Procedure', description: mgmtProcedure3, requiredDeliverable: 'Mitigation Roadmap' }
          ],
          deadline: mgmtDeadline
        })
      });

      const projectData = await projectRes.json();
      const createdProjectId = projectData.project ? projectData.project.id : 'PRJ-2026-101';

      // 2. Dispatch tasks to target consultant(s)
      const procedureText = `1. ${mgmtProcedure1}\n2. ${mgmtProcedure2}\n3. ${mgmtProcedure3}`;
      const taskRes = await fetch('/api/tasks/bulk-assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: createdProjectId,
          title: mgmtTaskTitle,
          category: mgmtCategory,
          payoutAmount: calculatedPayoutAmount,
          payoutType: mgmtRewardType === 'percentage' ? 'Percentage-Based Reward' : 'Fixed Amount',
          rewardPercentage: mgmtRewardType === 'percentage' ? Number(mgmtRewardPercent) : undefined,
          greenCredits: Number(mgmtGreenCredits),
          procedureSummary: procedureText,
          consultantsList: targetList
        })
      });

      const taskData = await taskRes.json();
      if (taskData.success) {
        setMgmtSuccessMsg(
          `Project & Task "${mgmtTaskTitle}" successfully created and dispatched to ${taskData.count} consultant(s) with ₹${calculatedPayoutAmount.toLocaleString()} reward (${mgmtRewardType === 'percentage' ? `${mgmtRewardPercent}% of ₹${Number(mgmtProjectBudget).toLocaleString()}` : 'Fixed Reward'}) and ${mgmtGreenCredits} GCR!`
        );
        fetchAdminTasks();
        setTimeout(() => setMgmtSuccessMsg(''), 9000);
      }
    } catch (err) {
      console.error('Error dispatching project task:', err);
    }
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    setLoadingNotifs(true);
    try {
      const res = await fetch('/api/notifications');
      const data = await res.json();
      if (data.notifications) {
        setNotifications(data.notifications);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingNotifs(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Filter consultants
  const filteredConsultants = consultants.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.profession.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate metrics
  const totalRegistered = consultants.length;
  const pendingCount = consultants.filter(c => c.status === 'Pending').length;
  const acceptedCount = consultants.filter(c => c.status === 'Accepted').length;
  const rejectedCount = consultants.filter(c => c.status === 'Rejected').length;
  const totalCredits = consultants.reduce((acc, c) => acc + (c.greenCredits || 0), 0);
  const totalProjects = consultants.reduce((acc, c) => acc + (c.projectCount || 0), 0);

  // CSV Export handler
  const handleExportCSV = () => {
    const headers = [
      'Consultant ID', 'Appointment ID', 'Kit Number', 'Name', 'Email', 'Mobile',
      'City', 'State', 'Profession', 'Status', 'Issue Date', 'Expiry Date',
      'Green Credits', 'Client Count', 'Project Count'
    ];

    const rows = consultants.map(c => [
      c.id, c.appointmentId, c.kitNumber || 'N/A', `"${c.name}"`, c.email, c.mobile,
      c.city, c.state, `"${c.profession}"`, c.status, c.issueDate, c.expiryDate,
      c.greenCredits, c.clientCount, c.projectCount
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Ecopoly_Consultants_CRM_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="admin-dashboard-section" className="space-y-8">
      {/* Banner */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
              {mode === 'crm' ? <Users className="w-4 h-4 text-emerald-400" /> : <LayoutDashboard className="w-4 h-4 text-emerald-400" />}
              {mode === 'crm' ? 'Step 11: Google Sheets CRM Sync & Consultant Relationship Management' : 'Step 15: Administrator Project Launch & Operations Command Center'}
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
              {mode === 'crm' ? 'Consultant CRM Portal & Onboarding Pipeline' : 'Admin Operations & Net Zero Project Launch Engine'}
            </h2>
            <p className="text-emerald-100/90 text-sm mt-1 max-w-2xl leading-relaxed">
              {mode === 'crm'
                ? 'Real-time monitoring of all Net Zero Consultant registrations, appointment letters, token sign status, KYC verification, and notification logs.'
                : 'Manage multi-client project portfolios, program SOP procedures, dispatch tasks & financial rewards, audit performance submissions, and administer the Eco Mall.'}
            </p>

            {/* Official Admin Endorsement Bar */}
            <div className="mt-4 pt-3 border-t border-emerald-800/80 flex flex-wrap items-center gap-4 text-xs text-emerald-200">
              <span className="font-semibold text-white">Ecopoly Admin Helpdesk:</span>
              <a href="mailto:admin@ecopoly.org" className="flex items-center gap-1.5 hover:text-white bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-700/60">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono">admin@ecopoly.org</span>
              </a>
              <a href="https://wa.me/919344621432" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-700/60">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono font-semibold text-emerald-300">+91 9344621432</span>
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-start lg:self-center">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Export CRM to CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Consultants</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono">{totalRegistered}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">+100,000 Capacity Ready</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-sm space-y-1">
          <div className="flex justify-between items-center text-amber-600">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Acceptance</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-600 font-mono">{pendingCount}</div>
          <span className="text-[10px] text-amber-700 font-medium">Awaiting 30-day token sign</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-sm space-y-1">
          <div className="flex justify-between items-center text-emerald-600">
            <span className="text-xs font-semibold uppercase tracking-wider">Accepted & Active</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 font-mono">{acceptedCount}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">Digital Kits Released</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Green Credits Generated</span>
            <span className="text-xs font-bold text-amber-600 font-mono">GCR</span>
          </div>
          <div className="text-2xl font-extrabold text-amber-600 font-mono">{totalCredits}</div>
          <span className="text-[10px] text-slate-500">{totalProjects} Client Projects Active</span>
        </div>
      </div>

      {/* Consultant Progress Summary & Onboarding Funnel Widget */}
      <ConsultantProgressSummary consultants={consultants} />

      {/* Main Admin Workspace Layout: Left Navigation Sidebar + Right Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* LEFT COLUMN: SIDEBAR NAVIGATION TABS PANEL */}
        <div className="lg:col-span-1 space-y-4 order-1 lg:order-1 lg:sticky lg:top-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <LayoutDashboard className="w-4 h-4 text-emerald-600" />
                <span>Admin Navigation</span>
              </h4>
              <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                6 Modules
              </span>
            </div>

            <div className="space-y-2">
              {/* Module 1: Task Management */}
              <button
                type="button"
                onClick={() => setActiveAdminTab('project_task_mgmt')}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                  activeAdminTab === 'project_task_mgmt'
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Briefcase className={`w-4 h-4 shrink-0 ${activeAdminTab === 'project_task_mgmt' ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  <div>
                    <div className="font-bold">Task Management</div>
                    <div className={`text-[10px] ${activeAdminTab === 'project_task_mgmt' ? 'text-emerald-200' : 'text-slate-400'}`}>
                      Define SOPs & Rewards
                    </div>
                  </div>
                </div>
                {activeAdminTab === 'project_task_mgmt' ? (
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                ) : (
                  <span className="text-[10px] font-mono text-slate-400">Sub-Component</span>
                )}
              </button>

              {/* Module 2: Consultant CRM */}
              <button
                type="button"
                onClick={() => setActiveAdminTab('crm')}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                  activeAdminTab === 'crm'
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className={`w-4 h-4 shrink-0 ${activeAdminTab === 'crm' ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  <div>
                    <div className="font-bold">Consultant CRM</div>
                    <div className={`text-[10px] ${activeAdminTab === 'crm' ? 'text-emerald-200' : 'text-slate-400'}`}>
                      {filteredConsultants.length} Synced Records
                    </div>
                  </div>
                </div>
                {activeAdminTab === 'crm' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                )}
              </button>

              {/* Module 3: Assign Task */}
              <button
                type="button"
                onClick={() => setActiveAdminTab('assign_task')}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                  activeAdminTab === 'assign_task'
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Send className={`w-4 h-4 shrink-0 ${activeAdminTab === 'assign_task' ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  <div>
                    <div className="font-bold">Assign Task</div>
                    <div className={`text-[10px] ${activeAdminTab === 'assign_task' ? 'text-emerald-200' : 'text-slate-400'}`}>
                      Direct Consultant Link
                    </div>
                  </div>
                </div>
                {activeAdminTab === 'assign_task' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                )}
              </button>

              {/* Module 4: Launch Project */}
              <button
                type="button"
                onClick={() => setActiveAdminTab('create_project')}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                  activeAdminTab === 'create_project'
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <PlusCircle className={`w-4 h-4 shrink-0 ${activeAdminTab === 'create_project' ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  <div>
                    <div className="font-bold">Launch Project</div>
                    <div className={`text-[10px] ${activeAdminTab === 'create_project' ? 'text-emerald-200' : 'text-slate-400'}`}>
                      {adminProjects.length} Active Defined
                    </div>
                  </div>
                </div>
                {activeAdminTab === 'create_project' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                )}
              </button>

              {/* Module 5: Task Auditor */}
              <button
                type="button"
                onClick={() => setActiveAdminTab('audit_tasks')}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                  activeAdminTab === 'audit_tasks'
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${activeAdminTab === 'audit_tasks' ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  <div>
                    <div className="font-bold">Task Auditor</div>
                    <div className={`text-[10px] ${activeAdminTab === 'audit_tasks' ? 'text-emerald-200' : 'text-slate-400'}`}>
                      Review Submissions
                    </div>
                  </div>
                </div>
                {adminTasks.filter(t => t.status === 'Submitted').length > 0 && (
                  <span className="bg-amber-400 text-slate-950 font-extrabold px-2 py-0.5 rounded-full text-[10px] font-mono">
                    {adminTasks.filter(t => t.status === 'Submitted').length}
                  </span>
                )}
              </button>

              {/* Module 6: Eco Mall Income Manager */}
              <button
                type="button"
                onClick={() => setActiveAdminTab('ecomall_admin')}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                  activeAdminTab === 'ecomall_admin'
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className={`w-4 h-4 shrink-0 ${activeAdminTab === 'ecomall_admin' ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  <div>
                    <div className="font-bold">Eco Mall Income</div>
                    <div className={`text-[10px] ${activeAdminTab === 'ecomall_admin' ? 'text-emerald-200' : 'text-slate-400'}`}>
                      Revenue & Product Catalog
                    </div>
                  </div>
                </div>
                {activeAdminTab === 'ecomall_admin' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                )}
              </button>
            </div>

            {/* Quick Helper Box */}
            <div className="bg-slate-900 text-slate-300 rounded-xl p-3 border border-slate-800 space-y-1 text-[11px] mt-2">
              <div className="flex items-center justify-between font-bold text-white">
                <span>Navigation Assistant</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-slate-400 leading-relaxed text-[10.5px]">
                Click any module tab on this left sidebar to switch admin workspace views.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ACTIVE MODULE CONTENT WORKSPACE */}
        <div className="lg:col-span-3 space-y-6 order-2 lg:order-2">
          {/* ADMIN SUB TAB: PROJECT & TASK MANAGEMENT SUB-COMPONENT */}
          {activeAdminTab === 'project_task_mgmt' && (
            <TaskManagement
              consultants={consultants}
              adminProjects={adminProjects}
              adminTasks={adminTasks}
              onRefresh={fetchAdminTasks}
            />
          )}

      {/* ADMIN SUB TAB 1: CRM DATABASE */}
      {activeAdminTab === 'crm' && (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-4 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Google Sheet CRM Records</h3>
            <p className="text-xs text-slate-500">Synced directly with Google Sheets database schema.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search name, ID, city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 w-44 sm:w-60 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            {/* Filter Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 text-slate-700 bg-white focus:ring-1 focus:ring-emerald-500"
            >
              <option value="All">All Statuses</option>
              <option value="Accepted">Accepted</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider font-semibold border-y border-slate-200">
              <tr>
                <th className="py-3 px-4">Consultant ID</th>
                <th className="py-3 px-4">Name & Email</th>
                <th className="py-3 px-4">City / Profession</th>
                <th className="py-3 px-4">Kit #</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Issue Date</th>
                <th className="py-3 px-4">Green Credits</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredConsultants.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No consultant records match query.
                  </td>
                </tr>
              ) : (
                filteredConsultants.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-800">
                      {c.id}
                      <span className="block text-[10px] text-slate-400 font-normal">{c.appointmentId}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{c.name}</div>
                      <div className="text-slate-500 text-[11px]">{c.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800">{c.city}, {c.country}</div>
                      <div className="text-slate-500 text-[11px]">{c.profession}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-700">
                      {c.kitNumber ? `#${c.kitNumber}` : '—'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        c.status === 'Accepted'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : c.status === 'Pending'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-rose-100 text-rose-800 border border-rose-200'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{c.issueDate}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-amber-600">{c.greenCredits || 0} GCR</td>
                    <td className="py-3.5 px-4 text-right space-x-1">
                      <button
                        onClick={() => {
                          setSelectedConsultantId(c.id);
                          setActiveAdminTab('assign_task');
                        }}
                        title="Assign direct project task to this consultant"
                        className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-[10px] font-bold transition-all inline-flex items-center space-x-1 shadow-sm"
                      >
                        <Send className="w-3 h-3" />
                        <span>Assign Task</span>
                      </button>

                      {c.status === 'Pending' && (
                        <button
                          onClick={() => goToAcceptance(c.token)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-[10px] font-bold transition-all inline-flex items-center space-x-1"
                        >
                          <span>Sign</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* ADMIN SUB TAB: ASSIGN TASK TO CONSULTANT */}
      {activeAdminTab === 'assign_task' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Send className="w-5 h-5 text-emerald-700" />
                <span>Direct Task Assignment & Monetary Reward Dispatcher</span>
              </h3>
              <p className="text-xs text-slate-500">
                Push specific projects, procedures (SOPs), and guaranteed monetary payouts (₹) directly to selected net zero consultants.
              </p>
            </div>
            <span className="bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs px-3 py-1 rounded-full font-bold self-start sm:self-auto">
              Onboarded Consultants: {consultants.length}
            </span>
          </div>

          {assignSuccessMsg && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-xs font-semibold flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{assignSuccessMsg}</span>
            </div>
          )}

          <form onSubmit={handleAssignTaskToConsultant} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* STEP 1: TARGET CONSULTANT SELECTION */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-700" />
                  <span>1. Select Target Consultant</span>
                </label>

                <select
                  value={selectedConsultantId}
                  onChange={e => setSelectedConsultantId(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500"
                >
                  {consultants.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.id}) — {c.city}, {c.country} [{c.profession}]
                    </option>
                  ))}
                </select>

                {/* Selected Consultant Quick Details */}
                {(() => {
                  const curr = consultants.find(c => c.id === selectedConsultantId);
                  if (!curr) return null;
                  return (
                    <div className="bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">{curr.name}</span>
                        <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">{curr.status}</span>
                      </div>
                      <div className="text-slate-500 text-[11px] flex justify-between">
                        <span>Email: {curr.email}</span>
                        <span className="font-bold text-amber-600 font-mono">{curr.greenCredits || 0} GCR</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* STEP 2: LINKED PROJECT & CATEGORY */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-emerald-700" />
                  <span>2. Link to Client Project & Category</span>
                </label>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Client Project Context:</label>
                  <select
                    value={taskProjectSelection}
                    onChange={e => setTaskProjectSelection(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500"
                  >
                    {adminProjects.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.title} — {p.clientName} (Budget: ₹{p.totalBudget.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Task Category:</label>
                  <select
                    value={assignTaskCategory}
                    onChange={e => setAssignTaskCategory(e.target.value as any)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="GHG Audit">GHG Audit & Carbon Accounting</option>
                    <option value="Energy Efficiency">Energy Efficiency & Thermal Audit</option>
                    <option value="Solar Rooftop">Solar Rooftop & RE Feasibility</option>
                    <option value="Waste to Energy">Waste to Energy & Circularity</option>
                    <option value="Carbon Credit Verification">Carbon Credit Verification (VCS/Gold Std)</option>
                  </select>
                </div>
              </div>

              {/* STEP 3: TASK TITLE & PROCEDURE SUMMARY */}
              <div className="md:col-span-2 bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-700" />
                  <span>3. Task Title & Procedure SOP Instructions</span>
                </label>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Task Title:</label>
                    <input
                      type="text"
                      required
                      value={assignTaskTitle}
                      onChange={e => setAssignTaskTitle(e.target.value)}
                      placeholder="e.g. Scope 1 & 2 Emissions Measurement Scan"
                      className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Target Completion Deadline:</label>
                    <input
                      type="date"
                      required
                      value={assignDeadline}
                      onChange={e => setAssignDeadline(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Procedure SOP & Required Deliverable:</label>
                  <textarea
                    rows={2}
                    required
                    value={assignProcedureSummary}
                    onChange={e => setAssignProcedureSummary(e.target.value)}
                    placeholder="Provide step-by-step SOP procedures and required deliverable document format..."
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* STEP 4: MONETARY REWARD & GREEN CREDITS */}
              <div className="md:col-span-2 bg-emerald-50/60 border border-emerald-200 p-4 rounded-xl space-y-3">
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-emerald-700" />
                  <span>4. Defined Monetary Reward & Green Credits Allocation</span>
                </label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                      Monetary Reward (₹ INR):
                    </label>
                    <input
                      type="number"
                      required
                      value={assignPayoutAmount}
                      onChange={e => setAssignPayoutAmount(e.target.value)}
                      className="w-full bg-white border border-emerald-300 rounded-lg p-2.5 text-slate-900 font-mono font-bold text-sm focus:ring-2 focus:ring-emerald-500"
                    />

                    {/* Monetary Presets */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-[10px] text-slate-500 font-semibold self-center mr-1">Presets:</span>
                      {['5000', '12000', '18000', '25000', '50000'].map(val => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAssignPayoutAmount(val)}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors ${
                            assignPayoutAmount === val
                              ? 'bg-emerald-700 text-white'
                              : 'bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                          }`}
                        >
                          ₹{Number(val).toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                      Green Credits Reward (GCR):
                    </label>
                    <input
                      type="number"
                      required
                      value={assignGreenCredits}
                      onChange={e => setAssignGreenCredits(e.target.value)}
                      className="w-full bg-white border border-emerald-300 rounded-lg p-2.5 text-slate-900 font-mono font-bold text-sm focus:ring-2 focus:ring-emerald-500"
                    />

                    {/* Credits Presets */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-[10px] text-slate-500 font-semibold self-center mr-1">Presets:</span>
                      {['100', '250', '500', '1000'].map(val => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAssignGreenCredits(val)}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors ${
                            assignGreenCredits === val
                              ? 'bg-amber-600 text-white'
                              : 'bg-white border border-amber-200 text-amber-800 hover:bg-amber-50'
                          }`}
                        >
                          {val} GCR
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* ACTION DISPATCH BUTTON */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-md transition-all flex items-center space-x-2 text-xs"
              >
                <Send className="w-4 h-4" />
                <span>Push Task & Dispatch Notification to Consultant</span>
              </button>
            </div>
          </form>

          {/* RECENTLY ASSIGNED TASKS FEED */}
          <div className="pt-6 border-t border-slate-100 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Assigned Tasks Directory ({adminTasks.length})</span>
            </h4>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Task ID</th>
                    <th className="py-2.5 px-3">Title & Category</th>
                    <th className="py-2.5 px-3">Assigned Consultant</th>
                    <th className="py-2.5 px-3">Monetary Reward</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {adminTasks.map(t => (
                    <tr key={t.id} className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-3 font-mono font-bold text-emerald-800">{t.id}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{t.title}</div>
                        <div className="text-[10px] text-slate-500">{t.category}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        {t.consultantName ? (
                          <div>
                            <span className="font-bold text-slate-800">{t.consultantName}</span>
                            <span className="block text-[10px] text-slate-400 font-mono">{t.consultantId}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Open Marketplace</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-bold text-emerald-700">
                        ₹{t.payoutAmount.toLocaleString()}
                        <span className="block text-[10px] text-amber-600 font-normal">+{t.greenCredits} GCR</span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.status === 'Approved & Paid' ? 'bg-emerald-100 text-emerald-800' :
                          t.status === 'Submitted' ? 'bg-amber-100 text-amber-800' :
                          t.status === 'Accepted' || t.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN SUB TAB 2: LAUNCH PROJECT & SOPS */}
      {activeAdminTab === 'create_project' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Admin Net Zero Project Dispatcher</h3>
              <p className="text-xs text-slate-500">Program client project details, step-by-step SOP procedures, payout structures, and launch to onboarded consultants.</p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-xs px-3 py-1 rounded-full font-bold">
              Admin Control Panel
            </span>
          </div>

          {prjSuccessMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{prjSuccessMsg}</span>
            </div>
          )}

          <form onSubmit={handleCreateProject} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Project Title:</label>
              <input
                type="text"
                required
                value={prjTitle}
                onChange={e => setPrjTitle(e.target.value)}
                placeholder="e.g. Scope 1 & 2 Industrial Energy & Carbon Audit"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Client Business Entity:</label>
              <input
                type="text"
                required
                value={prjClient}
                onChange={e => setPrjClient(e.target.value)}
                placeholder="e.g. CyberPark Infra Solutions Ltd"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Project Category:</label>
              <select
                value={prjCategory}
                onChange={e => setPrjCategory(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="GHG Audit">GHG Audit</option>
                <option value="Energy Efficiency">Energy Efficiency</option>
                <option value="Solar Rooftop">Solar Rooftop</option>
                <option value="Waste to Energy">Waste to Energy</option>
                <option value="Carbon Credit Verification">Carbon Credit Verification</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Payout Structure:</label>
              <select
                value={prjPayoutType}
                onChange={e => setPrjPayoutType(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="Fixed Amount">Fixed Completion Payout (e.g. ₹35,000)</option>
                <option value="Milestone Levels">Milestone Stage Payments (e.g. Stage 1, 2, 3)</option>
                <option value="Percentage Commission">Percentage Commission (e.g. 15% Contract Value)</option>
                <option value="Per Task">Fixed Per Task Level Payment</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Total Payout Budget (₹):</label>
              <input
                type="number"
                required
                value={prjBudget}
                onChange={e => setPrjBudget(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 font-mono focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Green Credits Awarded (GCR):</label>
              <input
                type="number"
                required
                value={prjGreenCredits}
                onChange={e => setPrjGreenCredits(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 font-mono focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            {/* Multi-Client Engagements Listing Builder */}
            <div className="md:col-span-2 space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-emerald-600" />
                    Multi-Client Project Portfolio Listing (Consultant Can Manage Multiple Clients)
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Add individual client facilities served under this project. Each client will be listed with revenue allocated for consultant tracking.
                  </p>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                  {prjClientsList.length} Listed Clients
                </span>
              </div>

              {/* Add Client Sub-Form */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                <input
                  type="text"
                  placeholder="Client Facility Name"
                  value={newClientName}
                  onChange={e => setNewClientName(e.target.value)}
                  className="bg-white border border-slate-300 rounded-lg p-2 text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Industry Type"
                  value={newClientIndustry}
                  onChange={e => setNewClientIndustry(e.target.value)}
                  className="bg-white border border-slate-300 rounded-lg p-2 text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Location Hub"
                  value={newClientLocation}
                  onChange={e => setNewClientLocation(e.target.value)}
                  className="bg-white border border-slate-300 rounded-lg p-2 text-slate-900"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Revenue (₹)"
                    value={newClientRevenue}
                    onChange={e => setNewClientRevenue(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={handleAddClientToProject}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-2 rounded-lg text-xs shrink-0"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* Current Listed Clients Cards */}
              <div className="space-y-2 pt-2">
                {prjClientsList.map(cli => (
                  <div key={cli.id} className="bg-white p-2.5 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-900">{cli.clientName}</span>
                      <span className="text-slate-500 text-[11px] ml-2">({cli.industry} | {cli.location})</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="font-mono font-bold text-emerald-700">₹{cli.revenueAllocated.toLocaleString()}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveClientFromProject(cli.id)}
                        className="text-red-500 hover:text-red-700 font-bold px-1"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 space-y-2 pt-2 border-t border-slate-100">
              <label className="block text-slate-700 font-bold mb-1">Programmed SOP Procedures (Steps for Consultant):</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={prjProcedure1}
                  onChange={e => setPrjProcedure1(e.target.value)}
                  placeholder="SOP Step 1 title..."
                  className="bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900"
                />
                <input
                  type="text"
                  value={prjProcedure2}
                  onChange={e => setPrjProcedure2(e.target.value)}
                  placeholder="SOP Step 2 title..."
                  className="bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900"
                />
              </div>
            </div>

            <div className="md:col-span-2 pt-2">
              <label className="block text-slate-700 font-semibold mb-1">Project Brief / Scope Description:</label>
              <textarea
                rows={2}
                value={prjDescription}
                onChange={e => setPrjDescription(e.target.value)}
                placeholder="Enter scope details for consultants..."
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Launch Project & Publish to Marketplace</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADMIN SUB TAB 3: TASK PERFORMANCE AUDITOR */}
      {activeAdminTab === 'audit_tasks' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Task Performance Auditor & Wallet Approval</h3>
              <p className="text-xs text-slate-500">Review consultant audit proofs and performance metrics. Approving instantly credits their financial wallet & Green Credits.</p>
            </div>
            <span className="bg-amber-100 text-amber-800 text-xs px-3 py-1 rounded-full font-bold">
              {adminTasks.filter(t => t.status === 'Submitted').length} Pending Verifications
            </span>
          </div>

          <div className="space-y-4">
            {adminTasks.filter(t => t.status === 'Submitted').length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs bg-slate-50 rounded-xl border border-slate-200">
                All submitted consultant task performances are fully audited and approved!
              </div>
            ) : (
              adminTasks.filter(t => t.status === 'Submitted').map(t => (
                <div key={t.id} className="bg-amber-50/50 border border-amber-200 p-5 rounded-xl space-y-3 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded">{t.id}</span>
                      <h4 className="font-bold text-slate-900 text-sm mt-1">{t.title}</h4>
                      <p className="text-xs text-slate-600">Consultant: <strong>{t.consultantName}</strong> ({t.consultantId})</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <span className="text-sm font-bold font-mono text-emerald-800 block">₹{t.payoutAmount.toLocaleString()}</span>
                        <span className="text-[10px] text-amber-700 font-bold">+{t.greenCredits} GCR</span>
                      </div>

                      <button
                        onClick={() => handleApproveTask(t.id)}
                        className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors flex items-center space-x-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve & Credit Wallet</span>
                      </button>
                    </div>
                  </div>

                  {t.submissionNotes && (
                    <div className="bg-white p-3 rounded-lg border border-amber-200 text-xs space-y-1">
                      <div className="font-semibold text-slate-800">Submitted Proof Summary:</div>
                      <p className="text-slate-600">{t.submissionNotes}</p>
                      {t.proofDocumentUrl && (
                        <a href={t.proofDocumentUrl} target="_blank" rel="noreferrer" className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-1 text-[11px] pt-1">
                          <ExternalLink className="w-3 h-3" /> View Submitted Document
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ADMIN SUB TAB 4: ECO MALL PRESCRIBED INCOME MANAGER */}
      {activeAdminTab === 'ecomall_admin' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Eco Mall Prescribed Income Launcher</h3>
              <p className="text-xs text-slate-500">Define hardware and software products. Prescribe the exact consultant income payout per sale upon project launch.</p>
            </div>
            <span className="bg-emerald-800 text-white text-xs px-3 py-1 rounded-full font-bold">
              Admin Commission Manager
            </span>
          </div>

          {mallSuccessMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{mallSuccessMsg}</span>
            </div>
          )}

          <form onSubmit={handleCreateMallProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Product/Service Title:</label>
              <input
                type="text"
                required
                value={mallTitle}
                onChange={e => setMallTitle(e.target.value)}
                placeholder="e.g. Smart Flue Gas CO2 Analyzer Kit"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Category:</label>
              <select
                value={mallCategory}
                onChange={e => setMallCategory(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="Audit Hardware">Audit Hardware</option>
                <option value="SaaS Software">SaaS Software</option>
                <option value="Solar Solutions">Solar Solutions</option>
                <option value="Carbon Offset Kits">Carbon Offset Kits</option>
                <option value="IoT Energy Nodes">IoT Energy Nodes</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Retail Price (₹):</label>
              <input
                type="number"
                required
                value={mallPrice}
                onChange={e => setMallPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 font-mono focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-emerald-800 font-bold mb-1">Prescribed Consultant Income (₹):</label>
              <input
                type="number"
                required
                value={mallIncome}
                onChange={e => setMallIncome(e.target.value)}
                className="w-full bg-emerald-50 border border-emerald-300 rounded-lg p-2.5 text-emerald-900 font-mono font-bold focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Green Credits Reward (GCR):</label>
              <input
                type="number"
                required
                value={mallCredits}
                onChange={e => setMallCredits(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 font-mono focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-700 font-semibold mb-1">Product Description:</label>
              <textarea
                rows={2}
                value={mallDesc}
                onChange={e => setMallDesc(e.target.value)}
                placeholder="Product capabilities & technical details..."
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Launch Product to Eco Mall Catalog</span>
              </button>
            </div>
          </form>
        </div>
      )}
        </div> {/* End Right Content Column */}
      </div> {/* End Main Grid */}


      {/* Automated Notifications Dispatch Log */}
      <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 border border-slate-800 space-y-4 shadow-md">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              Automated Notification Dispatch Feed
            </h3>
            <p className="text-xs text-slate-400">Gmail API and WhatsApp Business API logs.</p>
          </div>

          <button
            onClick={fetchNotifications}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg text-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingNotifs ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
          {notifications.map((n) => (
            <div key={n.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    n.type === 'Email' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  }`}>
                    {n.type} ({n.channel})
                  </span>
                  <span className="font-semibold text-slate-200">{n.recipient}</span>
                </div>
                <p className="text-slate-300 font-medium">{n.subjectOrHeader}</p>
                <p className="text-slate-500 text-[10px] font-mono truncate">{n.messagePreview}</p>
              </div>

              <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded font-mono border border-emerald-800 whitespace-nowrap">
                {n.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
