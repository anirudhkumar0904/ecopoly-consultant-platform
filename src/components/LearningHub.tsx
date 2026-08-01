import React, { useState } from 'react';
import { Consultant, LearningCourse, NetZeroProject } from '../types';
import { LEARNING_COURSES, DIGITAL_ASSETS, INITIAL_PROJECTS } from '../data/mockData';
import { ProjectKitModal } from './ProjectKitModal';
import { GraduationCap, Download, Award, CheckCircle2, BookOpen, Layers, Zap, TrendingUp, Sparkles, FileText, ArrowUpRight, Building } from 'lucide-react';

interface LearningHubProps {
  currentConsultant: Consultant | null;
}

export const LearningHub: React.FC<LearningHubProps> = ({ currentConsultant }) => {
  const [courses, setCourses] = useState<LearningCourse[]>(LEARNING_COURSES);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [greenCredits, setGreenCredits] = useState<number>(currentConsultant?.greenCredits || 340);
  const [selectedProjectKit, setSelectedProjectKit] = useState<NetZeroProject | null>(null);

  // Complete a module in a course
  const handleProgressModule = async (courseId: string) => {
    setCourses(prevCourses =>
      prevCourses.map(course => {
        if (course.id === courseId) {
          const nextCompleted = Math.min(course.modules, course.completedModules + 1);
          if (nextCompleted === course.modules && course.completedModules < course.modules) {
            setGreenCredits(c => c + course.creditsAwarded);
          }
          return { ...course, completedModules: nextCompleted };
        }
        return course;
      })
    );

    // Sync with backend API
    if (currentConsultant) {
      const course = courses.find(c => c.id === courseId);
      if (course) {
        const nextCompleted = Math.min(course.modules, course.completedModules + 1);
        const progressPct = Math.round((nextCompleted / course.modules) * 100);
        await fetch('/api/learning/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            consultantId: currentConsultant.id,
            progress: progressPct,
            creditsToAdd: nextCompleted === course.modules ? course.creditsAwarded : 0
          })
        });
      }
    }
  };

  const categories = ['All', 'ESG', 'Carbon', 'Energy', 'Sales', 'Green Credits'];

  const filteredCourses = activeCategory === 'All'
    ? courses
    : courses.filter(c => c.category === activeCategory);

  const totalModules = courses.reduce((acc, c) => acc + c.modules, 0);
  const completedModulesCount = courses.reduce((acc, c) => acc + c.completedModules, 0);
  const totalProgress = Math.round((completedModulesCount / totalModules) * 100);

  return (
    <div id="learning-hub-section" className="space-y-8">
      {/* Banner */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-emerald-300" />
              Steps 12 & 13: Digital Asset Kit Release & Net Zero Learning Hub
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
              Consultant Knowledge Base & Enablement
            </h2>
            <p className="text-emerald-100/90 text-sm max-w-2xl leading-relaxed">
              Upon appointment acceptance, Consultants receive an automated Digital Asset Kit Number and gain full access to Ecopoly's Net Zero Course Modules, GHG auditing standards, and Green Credits Exchange.
            </p>
          </div>

          {/* Consultant Kit Status Badge */}
          <div className="bg-emerald-950/80 border border-emerald-700/60 p-4 rounded-xl text-center space-y-1 min-w-[220px]">
            <span className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider block">
              Digital Kit Released
            </span>
            <div className="text-xl font-extrabold font-mono text-emerald-400">
              KIT #{currentConsultant?.kitNumber || '000001'}
            </div>
            <div className="flex items-center justify-center space-x-1.5 text-xs text-amber-300 font-bold pt-1">
              <Zap className="w-3.5 h-3.5" />
              <span>{greenCredits} Green Credits</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Dashboard Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Overall Learning Progress</span>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-bold text-slate-900 font-mono">{totalProgress}%</span>
            <span className="text-xs text-emerald-600 font-semibold">{completedModulesCount} / {totalModules} Modules</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${totalProgress}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Green Credits Earned</span>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-bold text-amber-600 font-mono">{greenCredits} GCR</span>
            <span className="text-xs text-slate-500">Tier 1 Certified</span>
          </div>
          <p className="text-[11px] text-slate-500">Redeemable against client project registrations.</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Credentials</span>
          <div className="flex items-center space-x-2 pt-1">
            <Award className="w-7 h-7 text-emerald-600" />
            <div>
              <h4 className="text-sm font-bold text-slate-900">Ecopoly Net Zero Auditor</h4>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                ACTIVE LICENSE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Step 12: Digital Asset Kit Downloads */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-sm">
              12
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Digital Asset Kit</h3>
              <p className="text-xs text-slate-500">Downloaded automatically via automated onboarding dispatch.</p>
            </div>
          </div>

          <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-semibold border border-emerald-200">
            Kit #{currentConsultant?.kitNumber || '000001'} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DIGITAL_ASSETS.map((asset) => (
            <div key={asset.id} className="p-4 rounded-xl border border-slate-200 hover:border-teal-500 transition-all bg-slate-50/50 hover:bg-white space-y-3 group">
              <div className="flex justify-between items-start">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                  asset.type === 'PDF' ? 'bg-rose-100 text-rose-800' :
                  asset.type === 'PPTX' ? 'bg-amber-100 text-amber-800' :
                  asset.type === 'ZIP' ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {asset.type} • {asset.size}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">{asset.category}</span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                {asset.title}
              </h4>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                {asset.description}
              </p>

              <div className="pt-1">
                <a
                  href={asset.downloadUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Downloading official Ecopoly asset: ${asset.title}`);
                  }}
                  className="w-full py-2 bg-white hover:bg-teal-600 hover:text-white border border-slate-300 text-slate-700 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download File</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Project Specific Launch Kits Subsection */}
        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Project-Specific Digital Launch Kits (Available when Consultant performs a project)
              </h4>
              <p className="text-xs text-slate-500">
                Each assigned project includes appropriate audit intake forms, e-brochures, client newsletters, and relationship launch tools.
              </p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded">
              Auto-Assigned On Project Decision
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {INITIAL_PROJECTS.map(prj => {
              const kit = prj.digitalKit;
              const reqGcr = prj.requiredGreenCreditsToUnlock || 0;
              const isUnlocked = greenCredits >= reqGcr;

              return (
                <div key={prj.id} className={`p-4 rounded-xl border space-y-3 transition-all shadow-sm ${
                  isUnlocked ? 'bg-slate-50 border-slate-200 hover:border-emerald-500' : 'bg-slate-100/80 border-slate-300 opacity-90'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded text-emerald-800 border border-slate-200">
                      {prj.id}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      isUnlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {isUnlocked ? `⚡ Unlocked (${reqGcr} GCR)` : `🔒 Requires ${reqGcr} GCR`}
                    </span>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-900 text-xs line-clamp-1">{prj.title}</h5>
                    <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1 mt-0.5">
                      <Building className="w-3 h-3" />
                      {prj.clientName}
                    </p>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-100 space-y-1 text-[11px] text-slate-600">
                    <div className="flex justify-between">
                      <span>Data Intake Forms:</span>
                      <strong className="text-slate-900">{kit?.forms.length || 2} Forms</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>E-Brochures:</span>
                      <strong className="text-slate-900">{kit?.eBrochures.length || 1} PDFs</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Client Newsletters:</span>
                      <strong className="text-slate-900">{kit?.newsletters.length || 1} Issues</strong>
                    </div>
                  </div>

                  {isUnlocked ? (
                    <button
                      onClick={() => setSelectedProjectKit(prj)}
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Launch Project Digital Kit</span>
                    </button>
                  ) : (
                    <div className="bg-amber-50 border border-amber-200 p-2 rounded-lg text-[10.5px] text-amber-900 font-semibold text-center">
                      🔒 Complete Course Modules Below to Earn {reqGcr - greenCredits} More Green Credits & Unlock
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 13: Course Modules */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
              13
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Net Zero Consultant Learning Hub</h3>
              <p className="text-xs text-slate-500">Unlimited access to Net Zero, ESG, Carbon, and Energy Courses.</p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex space-x-1 overflow-x-auto pb-1 text-xs font-semibold">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((course) => {
            const isCompleted = course.completedModules === course.modules;
            const progressPct = Math.round((course.completedModules / course.modules) * 100);

            return (
              <div key={course.id} className="p-5 rounded-2xl border border-slate-200 hover:border-emerald-500 transition-all space-y-4 bg-white shadow-sm">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {course.category} • {course.duration}
                  </span>
                  <span className="text-xs text-amber-600 font-bold flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> +{course.creditsAwarded} GCR
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-900">{course.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{course.description}</p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-500">Module Progress</span>
                    <span className="text-emerald-700 font-bold">{course.completedModules} / {course.modules} ({progressPct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-emerald-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }}></div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  {isCompleted ? (
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Course Completed
                    </span>
                  ) : (
                    <button
                      onClick={() => handleProgressModule(course.id)}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center space-x-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Complete Next Module ({course.completedModules + 1}/{course.modules})</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Digital Launch Kit Modal */}
      {selectedProjectKit && (
        <ProjectKitModal
          project={selectedProjectKit}
          onClose={() => setSelectedProjectKit(null)}
        />
      )}
    </div>
  );
};
