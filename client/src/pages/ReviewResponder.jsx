import { useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

const API = 'http://localhost:3001';

export default function ReviewResponder({ user, setUser }) {
  const [form, setForm] = useState({ reviewText: '', rating: 5, businessName: '' });
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleGenerate = async () => {
    if (!form.reviewText.trim()) { setError('Please paste a review first'); return; }
    setError('');
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/ai/respond-review`, form, { withCredentials: true });
      setResponse(res.data.response);
    } catch {
      setError('Failed to generate response. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass = "w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors";

  return (
    <Layout user={user} setUser={setUser}>
      <div className="p-8 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Review Response Generator</h1>
          <p className="text-gray-400 mt-1 text-sm">Generate professional responses to customer reviews</p>
        </div>

        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">Business Name <span className="text-gray-600">(optional)</span></label>
            <input value={form.businessName} onChange={set('businessName')} placeholder="e.g. The Coffee Corner" className={inputClass} />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">Review Rating</label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map(s => (
                <button key={s} onClick={() => setForm(f => ({ ...f, rating: s }))}
                  className={`text-2xl transition-transform hover:scale-110 ${s <= form.rating ? 'text-yellow-400' : 'text-gray-700'}`}>
                  ★
                </button>
              ))}
              <span className="text-gray-400 text-sm ml-2">{form.rating}/5 stars</span>
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-300 mb-2">Customer Review</label>
            <textarea value={form.reviewText} onChange={set('reviewText')}
              placeholder="Paste the customer review here..." rows={5}
              className={`${inputClass} resize-none`} />
          </div>

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

          <button onClick={handleGenerate} disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
            {loading ? (
              <><div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>Generating...</>
            ) : '✨ Generate Response'}
          </button>
        </div>

        {response && (
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Generated Response</h3>
              <button onClick={handleCopy} className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors">
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">{response}</p>
            <p className="text-xs text-gray-600 mt-4 pt-4 border-t border-gray-800">Review and edit before posting to maintain authenticity</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
