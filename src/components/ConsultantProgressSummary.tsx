import React, { useState } from 'react';
import { Consultant } from '../types';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { Users, Award, CheckCircle2, Clock, TrendingUp, ShieldCheck, BarChart3, PieChart as PieIcon } from 'lucide-react';

interface ConsultantProgressSummaryProps {
  consultants: Consultant[];
}

export const ConsultantProgressSummary: React.FC<ConsultantProgressSummaryProps> = ({ consultants }) => {
  const [chartType, setChartType] = useState<'funnel' | 'learning' | 'cities'>('funnel');

  const total = consultants.length || 1;
  const pendingCount = consultants.filter(c => c.status === 'Pending').length;
  const acceptedCount = consultants.filter(c => c.status === 'Accepted').length;
  const learningInProgress = consultants.filter(c => c.learningStatus === 'In Progress').length;
  const certifiedCount = consultants.filter(c => c.learningStatus === 'Completed').length;
  const activeProjectCount = consultants.filter(c => c.projectCount > 0).length;

  const conversionRate = Math.round((acceptedCount / total) * 100);
  const certificationRate = Math.round((certifiedCount / total) * 100);

  // 1. Funnel Stages Data
  const funnelData = [
    { stage: '1. Registered / Invites', count: total, fill: '#64748b' },
    { stage: '2. Token Signed (Accepted)', count: acceptedCount, fill: '#059669' },
    { stage: '3. Training In Progress', count: learningInProgress, fill: '#0284c7' },
    { stage: '4. Certified Net-Zero Expert', count: certifiedCount, fill: '#7c3aed' },
    { stage: '5. Assigned Active Projects', count: activeProjectCount, fill: '#d97706' }
  ];

  // 2. Learning Status Pie Data
  const learningData = [
    { name: 'Completed & Certified', value: certifiedCount, color: '#10b981' },
    { name: 'Training In Progress', value: learningInProgress, color: '#0284c7' },
    { name: 'Pending / Not Started', value: total - certifiedCount - learningInProgress, color: '#f59e0b' }
  ];

  // 3. City Breakdown Data
  const cityMap: Record<string, number> = {};
  consultants.forEach(c => {
    const city = c.city || 'Other Region';
    cityMap[city] = (cityMap[city] || 0) + 1;
  });
  const cityData = Object.entries(cityMap)
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
      {/* Widget Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Consultant Progress & Onboarding Funnel Summary
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time visual tracking of consultant engagement from initial registration to project deployment
          </p>
        </div>

        {/* View Switcher Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setChartType('funnel')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              chartType === 'funnel'
                ? 'bg-white text-emerald-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Onboarding Funnel</span>
          </button>

          <button
            type="button"
            onClick={() => setChartType('learning')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              chartType === 'learning'
                ? 'bg-white text-emerald-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5 text-emerald-600" />
            <span>Training Status</span>
          </button>

          <button
            type="button"
            onClick={() => setChartType('cities')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              chartType === 'cities'
                ? 'bg-white text-emerald-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-emerald-600" />
            <span>Regional Hubs</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-[11px] font-semibold">
            <span>Total Registered</span>
            <Users className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900">{total}</div>
          <div className="text-[10px] text-slate-500">Global Pool</div>
        </div>

        <div className="bg-emerald-50/60 border border-emerald-200/80 p-3 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-emerald-800 text-[11px] font-semibold">
            <span>Token Acceptance Rate</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="text-xl font-bold font-mono text-emerald-700">{conversionRate}%</div>
          <div className="text-[10px] text-emerald-800 font-semibold">{acceptedCount} Appointed</div>
        </div>

        <div className="bg-blue-50/60 border border-blue-200/80 p-3 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-blue-800 text-[11px] font-semibold">
            <span>Certified Net-Zero</span>
            <Award className="w-3.5 h-3.5 text-blue-600" />
          </div>
          <div className="text-xl font-bold font-mono text-blue-700">{certificationRate}%</div>
          <div className="text-[10px] text-blue-800 font-semibold">{certifiedCount} Certified</div>
        </div>

        <div className="bg-amber-50/60 border border-amber-200/80 p-3 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-amber-800 text-[11px] font-semibold">
            <span>Active Project Rate</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div className="text-xl font-bold font-mono text-amber-700">
            {Math.round((activeProjectCount / total) * 100)}%
          </div>
          <div className="text-[10px] text-amber-800 font-semibold">{activeProjectCount} Deployed</div>
        </div>
      </div>

      {/* Visual Recharts Visualization Container */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
        {chartType === 'funnel' && (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
              <span>Funnel Stage Breakdown (Consultants Count)</span>
              <span className="font-mono text-emerald-800 font-bold">{acceptedCount} Verified / {total} Total</span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="stage" type="category" tick={{ fontSize: 11, fill: '#334155' }} width={160} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                    formatter={(value: number) => [`${value} Consultants`, 'Count']}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={22}>
                    {funnelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {chartType === 'learning' && (
          <div className="flex flex-col md:flex-row items-center justify-around gap-4 py-2">
            <div className="h-56 w-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={learningData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {learningData.map((entry, index) => (
                      <Cell key={`pie-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend tick={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full md:w-1/2 space-y-3 bg-white p-4 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
                Training & Qualification Metrics
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>Completed Certification</span>
                  </span>
                  <span className="font-mono font-bold text-emerald-700">{certifiedCount} ({certificationRate}%)</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                    <span>Modules In Progress</span>
                  </span>
                  <span className="font-mono font-bold text-sky-700">{learningInProgress}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span>Awaiting Module Start</span>
                  </span>
                  <span className="font-mono font-bold text-amber-700">
                    {total - certifiedCount - learningInProgress}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {chartType === 'cities' && (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
              <span>Top Consultant Regional Concentrations</span>
              <span className="font-mono text-emerald-800 font-bold">{cityData.length} Key Hubs</span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cityData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                  <XAxis dataKey="city" tick={{ fontSize: 11, fill: '#334155' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#334155' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                  />
                  <Bar dataKey="count" fill="#047857" radius={[6, 6, 0, 0]} barSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
