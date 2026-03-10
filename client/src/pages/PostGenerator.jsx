import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import Layout from '../components/Layout';

const API = 'http://localhost:3001';

function ResultCard({ title, content }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-white">{title}</h3>
        <button onClick={handleCopy} className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors">
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
    </div>
  );
}

export default function PostGenerator({ user, setUser }) {
  const location = useLocation();
  const prefill = location.state?.profile;

  const [form, setForm] = useState({
    businessType: prefill?.type || '',
    location: prefill?.location || '',
    keywords: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleGenerate = async () => {
    if (!form.businessType || !form.location || !form.keywords) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/ai/generate-post`, form, { withCredentials: true });
      setResult(res.data);
    } catch {
      setError('Failed to generate. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors";

  return (
    <Layout user={user} setUser={setUser}>
      <div className="p-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">AI Post Generator</h1>
          <p className="text-gray-400 mt-1 text-sm">Generate optimized Google Business posts in seconds</p>
        </div>

        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Business Type</label>
              <input value={form.businessType} onChange={set('businessType')} placeholder="e.g. Coffee Shop, Dental Clinic" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
              <input value={form.location} onChange={set('location')} placeholder="e.g. Downtown Toronto, ON" className={inputClass} />
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-300 mb-2">Target Keywords</label>
            <input value={form.keywords} onChange={set('keywords')} placeholder="e.g. best coffee, specialty brew, local cafe" className={inputClass} />
          </div>

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

          <button onClick={handleGenerate} disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
            {loading ? (
              <><div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>Generating...</>
            ) : '✨ Generate Post'}
          </button>
        </div>

        {result && (
          <div className="space-y-4">
            <ResultCard title="Google Business Post" content={result.post} />
            {result.caption && <ResultCard title="Caption" content={result.caption} />}
            {result.hashtags && <ResultCard title="Hashtags" content={result.hashtags} />}
          </div>
        )}
      </div>
    </Layout>
  );
}
