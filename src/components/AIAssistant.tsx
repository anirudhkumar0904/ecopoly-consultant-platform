import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, BookOpen, Lightbulb, Shield, FileText } from 'lucide-react';

export const AIAssistant: React.FC = () => {
  const [promptInput, setPromptInput] = useState('');
  const [professionInput, setProfessionInput] = useState('Environmental Engineer');
  const [cityInput, setCityInput] = useState('New Delhi');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (customPrompt?: string) => {
    const textToSubmit = customPrompt || promptInput || `Provide 3 actionable carbon auditing pitch strategies for a new Ecopoly Net Zero Consultant in ${cityInput} specializing as ${professionInput}.`;
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/ai/consultant-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profession: professionInput,
          city: cityInput,
          prompt: textToSubmit
        })
      });

      const data = await res.json();
      if (data.text) {
        setResponse(data.text);
      } else if (data.error) {
        setResponse(`[Error]: ${data.error}`);
      }
    } catch (err: any) {
      setResponse(`[Network Error]: ${err.message || 'Unable to connect to Gemini API endpoint.'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-assistant-section" className="space-y-8">
      {/* Banner */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="flex items-center space-x-3 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-4 h-4 text-emerald-300" />
          Powered by Gemini 3.6 Flash Server-Side API
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
          AI Net Zero Onboarding & Pitch Co-Pilot
        </h2>
        <p className="text-emerald-100/90 text-sm mt-1 max-w-2xl leading-relaxed">
          Generates personalized carbon auditing pitch decks, client proposal scripts, and region-specific Net Zero advice customized to each Consultant's professional background.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Customize Consultant Persona
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Consultant Profession
              </label>
              <input
                type="text"
                value={professionInput}
                onChange={(e) => setProfessionInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. Energy Auditor, Civil Engineer"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Target City / Territory
              </label>
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. Mumbai, Bengaluru"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Ask Gemini Assistant
              </label>
              <textarea
                rows={3}
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 text-xs"
                placeholder="How do I pitch Green Credits and Scope 1 & 2 carbon audits to commercial manufacturing clients in my city?"
              />
            </div>

            <button
              id="generate-ai-pitch-btn"
              onClick={() => handleGenerate()}
              disabled={loading}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Querying Gemini 3.6 Flash...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-200" />
                  <span>Generate AI Onboarding Strategy</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Prompts */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Quick AI Presets:</span>
            <div className="space-y-1.5 text-xs">
              <button
                onClick={() => handleGenerate('Generate a 2-minute elevator pitch script for presenting Ecopoly Net Zero services to a factory owner.')}
                className="w-full text-left p-2.5 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-emerald-900 transition-all text-xs font-medium flex items-center justify-between"
              >
                <span>🏭 Factory Owner Elevator Pitch</span>
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              </button>

              <button
                onClick={() => handleGenerate('List the top 5 energy audit quick-wins for commercial office buildings in India.')}
                className="w-full text-left p-2.5 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-emerald-900 transition-all text-xs font-medium flex items-center justify-between"
              >
                <span>🏢 Commercial Energy Quick-Wins</span>
                <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              </button>
            </div>
          </div>
        </div>

        {/* AI Output Area */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5 text-emerald-600" />
              <h3 className="text-lg font-bold text-slate-900">Ecopoly AI Strategy Response</h3>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-semibold border border-emerald-200">
              Gemini 3.6 Flash
            </span>
          </div>

          {loading ? (
            <div className="p-12 text-center space-y-3">
              <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-xs font-semibold text-slate-600">Analyzing domain profile and synthesizing Net Zero advice...</p>
            </div>
          ) : response ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-line">
              {response}
            </div>
          ) : (
            <div className="p-12 text-center space-y-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Select a quick preset or type a question above to receive instant, tailored advice powered by Gemini 3.6 Flash.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
