'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function InvestorPresentationPage() {
  const [form, setForm] = useState({ companyName: '', stage: '', amount: '', metrics: '', team: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Generate an investor presentation deck outline:

**Company Name:** ${form.companyName}
**Funding Stage:** ${form.stage}
**Amount Raising:** ${form.amount}
**Key Metrics:** ${form.metrics}
**Team Info:** ${form.team}

Provide a complete investor deck structure with:
1. Slide-by-slide outline (10-15 slides)
2. Key talking points per slide
3. Suggested data visualizations per slide
4. Recommended slide order and flow
5. Typical investor questions to anticipate`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating presentation.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent mb-2">AI Investor Presentation Generator</h1>
        <p className="text-slate-400 mb-8">Generate investor deck outlines with slide structure and talking points</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Company Name</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., TechStart Inc." value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Funding Stage</label>
                <select className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" value={form.stage} onChange={e => setForm({ ...form, stage: e.target.value })} required>
                  <option value="">Select stage</option>
                  <option value="Pre-Seed">Pre-Seed</option>
                  <option value="Seed">Seed</option>
                  <option value="Series A">Series A</option>
                  <option value="Series B">Series B</option>
                  <option value="Series C+">Series C+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Amount Raising</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., $5M" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Key Metrics</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., $1.2M ARR, 120% net retention, 500 customers" value={form.metrics} onChange={e => setForm({ ...form, metrics: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Team Info</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., 2 founders ex-Google, 8-person team including 2 PhDs" value={form.team} onChange={e => setForm({ ...form, team: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all">
                {loading ? 'Generating Deck...' : 'Generate Investor Deck'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-violet-300">Investor Deck Outline</h2>
            <div className="h-[500px] overflow-y-auto">
              {output ? <div className="text-slate-200 leading-relaxed"><ReactMarkdown>{output}</ReactMarkdown></div> : <p className="text-slate-500 italic">Your investor deck will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
