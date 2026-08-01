import React, { useState } from 'react';
import { Consultant, NetZeroProject, RealTimeTask } from '../types';
import {
  Briefcase,
  FileText,
  DollarSign,
  UserCheck,
  CheckCircle2,
  Users,
  Send,
  PlusCircle,
  Filter,
  Calendar,
  Layers,
  Award
} from 'lucide-react';

interface TaskManagementProps {
  consultants: Consultant[];
  adminProjects: NetZeroProject[];
  adminTasks: RealTimeTask[];
  onRefresh: () => void;
}

export const TaskManagement: React.FC<TaskManagementProps> = ({
  consultants,
  adminProjects,
  adminTasks,
  onRefresh
}) => {
  // Target Selection Mode: 'individual' or 'group'
  const [targetType, setTargetType] = useState<'individual' | 'group'>('group');

  // Selected Individual Consultant
  const [selectedConsultantId, setSelectedConsultantId] = useState<string>(
    consultants.length > 0 ? consultants[0].id : ''
  );

  // Group Filter State
  const [filterProfession, setFilterProfession] = useState('All Professions');
  const [filterStatus, setFilterStatus] = useState('All Statuses');
  const [filterCity, setFilterCity] = useState('All Cities');

  // Reward Structure State
  const [rewardType, setRewardType] = useState<'fixed' | 'percentage'>('percentage');
  const [rewardFixed, setRewardFixed] = useState('25000');
  const [rewardPercent, setRewardPercent] = useState('15');
  const [projectBudget, setProjectBudget] = useState('150000');
  const [greenCredits, setGreenCredits] = useState('350');

  // Project Definition Details
  const [taskTitle, setTaskTitle] = useState('Scope 1 & 2 Decarbonization Field Audit');
  const [clientName, setClientName] = useState('CyberPark Energy Solutions');
  const [category, setCategory] = useState<
    'GHG Audit' | 'Energy Efficiency' | 'Solar Rooftop' | 'Waste to Energy' | 'Carbon Credit Verification'
  >('GHG Audit');
  const [deadline, setDeadline] = useState('2026-10-15');

  // Set of SOP Procedures
  const [procedure1, setProcedure1] = useState(
    'Step 1: Energy & Fuel Data Matrix Audit (Deliverable: Utility Baseline Sheet)'
  );
  const [procedure2, setProcedure2] = useState(
    'Step 2: On-site Scope 1 & 2 Field Scan (Deliverable: Emissions Verification Report)'
  );
  const [procedure3, setProcedure3] = useState(
    'Step 3: Net Zero Reduction Roadmap (Deliverable: Carbon Mitigation Blueprint)'
  );

  // Status & Feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Filter matching group consultants
  const matchingGroupConsultants = consultants.filter(c => {
    const matchProf = filterProfession === 'All Professions' || c.profession === filterProfession;
    const matchStatus = filterStatus === 'All Statuses' || c.status === filterStatus;
    const matchCity = filterCity === 'All Cities' || c.city.toLowerCase().includes(filterCity.toLowerCase());
    return matchProf && matchStatus && matchCity;
  });

  // Calculate payout amount per consultant
  const calculatedPayout =
    rewardType === 'percentage'
      ? Math.round((Number(projectBudget) * Number(rewardPercent)) / 100)
      : Number(rewardFixed);

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    let targetList: { id: string; name: string }[] = [];

    if (targetType === 'individual') {
      const selected = consultants.find(c => c.id === selectedConsultantId);
      if (!selected) {
        setErrorMsg('Please select a valid consultant.');
        return;
      }
      targetList = [{ id: selected.id, name: selected.name }];
    } else {
      targetList = matchingGroupConsultants.map(c => ({ id: c.id, name: c.name }));
    }

    if (targetList.length === 0) {
      setErrorMsg('No consultants match your selected filters. Please adjust your target filter.');
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Post to create the project
      const projectRes = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: taskTitle,
          clientName: clientName,
          category: category,
          location: 'Regional Field Site',
          description: `SOP Procedures attached:\n1. ${procedure1}\n2. ${procedure2}\n3. ${procedure3}`,
          payoutType: rewardType === 'percentage' ? 'Percentage Commission' : 'Fixed Amount',
          totalBudget: Number(projectBudget),
          fixedPayoutAmount: rewardType === 'fixed' ? Number(rewardFixed) : undefined,
          commissionPercent: rewardType === 'percentage' ? Number(rewardPercent) : undefined,
          greenCreditsReward: Number(greenCredits),
          procedures: [
            { stepNumber: 1, title: 'Step 1 SOP Procedure', description: procedure1, requiredDeliverable: 'Utility Baseline Sheet' },
            { stepNumber: 2, title: 'Step 2 SOP Procedure', description: procedure2, requiredDeliverable: 'Field Scan Report' },
            { stepNumber: 3, title: 'Step 3 SOP Procedure', description: procedure3, requiredDeliverable: 'Mitigation Roadmap' }
          ],
          deadline: deadline
        })
      });

      const projectData = await projectRes.json();
      const createdProjectId = projectData.project ? projectData.project.id : 'PRJ-2026-101';

      // 2. Dispatch/link task to targeted consultants
      const procedureText = `1. ${procedure1}\n2. ${procedure2}\n3. ${procedure3}`;
      const taskRes = await fetch('/api/tasks/bulk-assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: createdProjectId,
          title: taskTitle,
          category: category,
          payoutAmount: calculatedPayout,
          payoutType: rewardType === 'percentage' ? 'Percentage-Based Reward' : 'Fixed Amount',
          rewardPercentage: rewardType === 'percentage' ? Number(rewardPercent) : undefined,
          greenCredits: Number(greenCredits),
          procedureSummary: procedureText,
          consultantsList: targetList
        })
      });

      const taskData = await taskRes.json();

      if (taskData.success) {
        setSuccessMsg(
          `Project & Task "${taskTitle}" successfully created and assigned to ${taskData.count} consultant(s) with ₹${calculatedPayout.toLocaleString()} reward (${
            rewardType === 'percentage' ? `${rewardPercent}% of ₹${Number(projectBudget).toLocaleString()}` : 'Fixed Reward'
          }) and ${greenCredits} GCR!`
        );
        onRefresh();
        setTimeout(() => setSuccessMsg(''), 10000);
      } else {
        setErrorMsg(taskData.error || 'Failed to dispatch tasks.');
      }
    } catch (err: any) {
      console.error('Error in TaskManagement submit:', err);
      setErrorMsg('Network or server error while creating project and assigning tasks.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-emerald-800/40 space-y-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-bold">
              Sub-Component: TaskManagement
            </span>
            <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-400" />
              <span>Project & Task Management Engine</span>
            </h3>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Define project names, sets of SOP procedures, and reward structures (fixed amount or percentage commission), and use filtering controls to link and assign tasks directly to specific consultants.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur border border-white/10 px-4 py-2.5 rounded-xl self-start md:self-auto">
            <div className="text-right">
              <div className="text-xs text-slate-300">Active Projects</div>
              <div className="text-lg font-mono font-bold text-emerald-300">{adminProjects.length} Defined</div>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-right">
              <div className="text-xs text-slate-300">Assigned Tasks</div>
              <div className="text-lg font-mono font-bold text-amber-300">{adminTasks.length} Active</div>
            </div>
          </div>
        </div>
      </div>

      {/* Success / Error Feedback Alerts */}
      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 p-4 rounded-xl text-xs font-semibold flex items-center gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-300 text-rose-950 p-4 rounded-xl text-xs font-semibold flex items-center gap-3 shadow-sm">
          <FileText className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Task Management Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        
        {/* SECTION 1: PROJECT NAME & CATEGORY */}
        <div className="border-b border-slate-100 pb-5 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-700" />
              <span>1. Define Project Name & Category Details</span>
            </h4>
            <span className="text-[11px] font-mono text-slate-400">Step 1 of 3</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Project / Task Name *</label>
              <input
                type="text"
                required
                value={taskTitle}
                onChange={e => setTaskTitle(e.target.value)}
                placeholder="e.g. Scope 1 & 2 Emissions Measurement & Thermal Audit"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Client Entity Name *</label>
              <input
                type="text"
                required
                value={clientName}
                onChange={e => setClientName(e.target.value)}
                placeholder="e.g. CyberPark Energy Solutions"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Project Category *</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              >
                <option value="GHG Audit">GHG Audit & Carbon Accounting</option>
                <option value="Energy Efficiency">Energy Efficiency & Thermal Audit</option>
                <option value="Solar Rooftop">Solar Rooftop & RE Feasibility</option>
                <option value="Waste to Energy">Waste to Energy & Circularity</option>
                <option value="Carbon Credit Verification">Carbon Credit Verification (VCS/Gold Std)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Completion Deadline *</label>
              <input
                type="date"
                required
                value={deadline}
                onChange={e => setDeadline(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Total Client Contract Budget (₹) *</label>
              <input
                type="number"
                required
                value={projectBudget}
                onChange={e => setProjectBudget(e.target.value)}
                placeholder="150000"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Sets of Procedures */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 mt-3">
            <label className="block text-xs font-bold text-slate-800 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-emerald-700" />
                <span>Define Sets of SOP Procedures & Deliverable Milestones</span>
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold">Standard Operating Procedures</span>
            </label>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">1</span>
                <input
                  type="text"
                  required
                  value={procedure1}
                  onChange={e => setProcedure1(e.target.value)}
                  placeholder="Step 1 SOP procedure & required deliverable..."
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">2</span>
                <input
                  type="text"
                  required
                  value={procedure2}
                  onChange={e => setProcedure2(e.target.value)}
                  placeholder="Step 2 SOP procedure & required deliverable..."
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">3</span>
                <input
                  type="text"
                  required
                  value={procedure3}
                  onChange={e => setProcedure3(e.target.value)}
                  placeholder="Step 3 SOP procedure & required deliverable..."
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: REWARD STRUCTURE (FIXED OR PERCENTAGE) */}
        <div className="border-b border-slate-100 pb-5 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-700" />
              <span>2. Define Reward Structure (Fixed Amount vs Percentage Commission)</span>
            </h4>
            <span className="text-[11px] font-mono text-slate-400">Step 2 of 3</span>
          </div>

          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-4">
            <div>
              <label className="block text-xs font-bold text-emerald-950 mb-2">Completion Reward Model:</label>
              <div className="grid grid-cols-2 gap-3 max-w-md">
                <button
                  type="button"
                  onClick={() => setRewardType('percentage')}
                  className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                    rewardType === 'percentage'
                      ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-100/50'
                  }`}
                >
                  <span>Percentage-Based (%)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRewardType('fixed')}
                  className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                    rewardType === 'fixed'
                      ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-100/50'
                  }`}
                >
                  <span>Fixed Reward Amount (₹)</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {rewardType === 'percentage' ? (
                <div>
                  <label className="block text-xs font-bold text-emerald-950 mb-1">Reward Percentage (%):</label>
                  <input
                    type="number"
                    required
                    value={rewardPercent}
                    onChange={e => setRewardPercent(e.target.value)}
                    className="w-full bg-white border border-emerald-300 rounded-lg p-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="flex gap-1.5 mt-2">
                    {['10', '12.5', '15', '20', '25'].map(val => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setRewardPercent(val)}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          rewardPercent === val ? 'bg-emerald-800 text-white' : 'bg-white text-emerald-900 border border-emerald-200'
                        }`}
                      >
                        {val}%
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-emerald-950 mb-1">Fixed Reward Amount (₹):</label>
                  <input
                    type="number"
                    required
                    value={rewardFixed}
                    onChange={e => setRewardFixed(e.target.value)}
                    className="w-full bg-white border border-emerald-300 rounded-lg p-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="flex gap-1.5 mt-2">
                    {['10000', '18000', '25000', '50000'].map(val => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setRewardFixed(val)}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          rewardFixed === val ? 'bg-emerald-800 text-white' : 'bg-white text-emerald-900 border border-emerald-200'
                        }`}
                      >
                        ₹{Number(val).toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-emerald-950 mb-1">Green Credits Reward (GCR):</label>
                <input
                  type="number"
                  required
                  value={greenCredits}
                  onChange={e => setGreenCredits(e.target.value)}
                  className="w-full bg-white border border-emerald-300 rounded-lg p-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Reward Calculation Output Box */}
              <div className="bg-white border border-emerald-300 rounded-xl p-3.5 flex flex-col justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Calculated Payout per Consultant</span>
                <div className="text-xl font-extrabold text-emerald-700 font-mono">
                  ₹{calculatedPayout.toLocaleString()}
                  <span className="text-xs text-amber-600 ml-1 font-bold">+{greenCredits} GCR</span>
                </div>
                <span className="text-[10px] text-slate-500">
                  {rewardType === 'percentage'
                    ? `${rewardPercent}% of Contract Budget (₹${Number(projectBudget).toLocaleString()})`
                    : 'Guaranteed Fixed Completion Reward'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: SELECT & FILTER CONSULTANTS FOR ASSIGNMENT */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-700" />
              <span>3. Filter & Assign Project to Specific Consultants</span>
            </h4>
            <span className="text-[11px] font-mono text-slate-400">Step 3 of 3</span>
          </div>

          {/* Target Type Selector */}
          <div className="flex items-center space-x-4 bg-slate-50 p-2 rounded-xl border border-slate-200 max-w-md">
            <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="radio"
                name="targetType"
                checked={targetType === 'group'}
                onChange={() => setTargetType('group')}
                className="text-emerald-600 focus:ring-emerald-500"
              />
              <span>Filtered Group of Consultants</span>
            </label>

            <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="radio"
                name="targetType"
                checked={targetType === 'individual'}
                onChange={() => setTargetType('individual')}
                className="text-emerald-600 focus:ring-emerald-500"
              />
              <span>Individual Consultant Select</span>
            </label>
          </div>

          {/* INDIVIDUAL CONSULTANT SELECT */}
          {targetType === 'individual' ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <label className="block text-xs font-semibold text-slate-700">Select Individual Target Consultant:</label>
              <select
                value={selectedConsultantId}
                onChange={e => setSelectedConsultantId(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500"
              >
                {consultants.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.id}) — {c.profession} [{c.city}, {c.country}] ({c.status})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            /* FILTERED GROUP SELECTION */
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Filter by Profession / Specialization:</label>
                  <select
                    value={filterProfession}
                    onChange={e => setFilterProfession(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900 font-medium"
                  >
                    <option value="All Professions">All Professions</option>
                    <option value="GHG Auditor & Carbon Consultant">GHG Auditor & Carbon Consultant</option>
                    <option value="Energy Manager & Thermal Auditor">Energy Manager & Thermal Auditor</option>
                    <option value="Solar Rooftop Engineer">Solar Rooftop Engineer</option>
                    <option value="Sustainability Director">Sustainability Director</option>
                    <option value="ESG Compliance Officer">ESG Compliance Officer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Filter by Onboarding Status:</label>
                  <select
                    value={filterStatus}
                    onChange={e => setFilterStatus(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900 font-medium"
                  >
                    <option value="All Statuses">All Statuses</option>
                    <option value="Accepted">Appointed / Verified</option>
                    <option value="Pending">Pending Token Signature</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Filter by City / Region:</label>
                  <select
                    value={filterCity}
                    onChange={e => setFilterCity(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900 font-medium"
                  >
                    <option value="All Cities">All Cities</option>
                    <option value="New Delhi">New Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Pune">Pune</option>
                  </select>
                </div>
              </div>

              {/* Matching Consultants List Preview */}
              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-emerald-700" />
                    <span>Matching Consultants in Selected Filter Group:</span>
                  </span>
                  <span className="font-mono font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                    {matchingGroupConsultants.length} Consultant(s) Target List
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {matchingGroupConsultants.length === 0 ? (
                    <span className="text-xs text-slate-400 italic">No consultants match these filters.</span>
                  ) : (
                    matchingGroupConsultants.map(c => (
                      <div key={c.id} className="bg-slate-100 border border-slate-200 rounded-md px-2.5 py-1 text-[11px] flex items-center space-x-1.5">
                        <span className="font-bold text-slate-800">{c.name}</span>
                        <span className="text-[9px] text-slate-500">({c.profession})</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-md transition-all flex items-center space-x-2 text-xs disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>
              {isSubmitting
                ? 'Dispatching Project & Tasks...'
                : 'Create Project & Assign to Specific Consultant(s)'}
            </span>
          </button>
        </div>
      </form>

      {/* DEFINED PROJECTS & ASSIGNED TASKS DIRECTORY TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h4 className="text-sm font-bold text-slate-900 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-emerald-700" />
            <span>Defined Projects & Assigned Tasks Directory</span>
          </span>
          <span className="text-xs font-normal text-slate-500">Total Active Tasks: {adminTasks.length}</span>
        </h4>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Task ID</th>
                <th className="py-3 px-4">Project Title & Category</th>
                <th className="py-3 px-4">Assigned Consultant</th>
                <th className="py-3 px-4">Completion Reward</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {adminTasks.map(t => (
                <tr key={t.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-4 font-mono font-bold text-emerald-800">{t.id}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{t.title}</div>
                    <div className="text-[10px] text-slate-500">{t.category}</div>
                  </td>
                  <td className="py-3 px-4">
                    {t.consultantName ? (
                      <div>
                        <span className="font-bold text-slate-800">{t.consultantName}</span>
                        <span className="block text-[10px] text-slate-400 font-mono">{t.consultantId}</span>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Open Marketplace</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-700">
                    ₹{t.payoutAmount.toLocaleString()}
                    <span className="block text-[10px] text-amber-600 font-normal">+{t.greenCredits} GCR</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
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
  );
};
