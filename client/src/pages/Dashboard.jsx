import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Layout from '../components/Layout';

const API = 'http://localhost:3001';

function ScoreRing({ score }) {
  const color = score >= 80 ? '#3b82f6' : score >= 60 ? '#22c55e' : score >= 40 ? '#eab308' : '#ef4444';
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Poor';
  const r = 28, circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="flex flex-col items-center">
      <svg width="70" height="70" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r={r} fill="none" stroke="#1f2937" strokeWidth="6" />
        <circle cx="35" cy="35" r={r} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 35 35)" />
        <text x="35" y="39" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{score}</text>
      </svg>
      <span className="text-xs mt-1" style={{ color }}>{label}</span>
    </div>
  );
}

function StatBadge({ label, value }) {
  return (
    <div className="bg-gray-800 rounded-lg p-2 text-center">
      <div className="text-white font-semibold text-sm">{value}</div>
      <div className="text-gray-500 text-xs">{label}</div>
    </div>
  );
}

function ProfileCard({ profile }) {
  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-all hover:shadow-lg hover:shadow-blue-900/10">
      <div className="h-40 bg-gray-800 relative overflow-hidden">
        {profile.coverPhoto && (
          <img src={profile.coverPhoto} alt={profile.name} className="w-full h-full object-cover opacity-60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
        <div className="absolute top-3 right-3 bg-gray-900/90 backdrop-blur rounded-xl p-2 border border-gray-700">
          <ScoreRing score={profile.visibilityScore} />
        </div>
        <div className="absolute bottom-3 left-4">
          <span className="text-xs bg-blue-600/80 text-white px-2 py-0.5 rounded-full">{profile.type}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-white text-lg">{profile.name}</h3>
        <p className="text-gray-400 text-xs mt-1 flex items-center gap-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
          {profile.location}
        </p>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <StatBadge label="Rating" value={`${profile.rating}★`} />
          <StatBadge label="Reviews" value={profile.reviewCount} />
          <StatBadge label="Photos" value={profile.photoCount} />
        </div>

        <div className="flex gap-2 mt-4">
          <Link to={`/competitors/${profile.id}`}
            className="flex-1 text-center text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 py-2 rounded-lg transition-colors">
            View Competitors
          </Link>
          <Link to="/generate" state={{ profile }}
            className="flex-1 text-center text-xs bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors">
            Generate Post
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard({ user, setUser }) {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/api/profiles`, { withCredentials: true })
      .then(res => setProfiles(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const avgScore = profiles.length ? Math.round(profiles.reduce((s, p) => s + p.visibilityScore, 0) / profiles.length) : 0;

  return (
    <Layout user={user} setUser={setUser}>
      <div className="p-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Business Profiles</h1>
            <p className="text-gray-400 mt-1 text-sm">Manage and optimize your business locations</p>
          </div>
          {profiles.length > 0 && (
            <div className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 text-center">
              <div className="text-2xl font-bold text-blue-400">{avgScore}</div>
              <div className="text-xs text-gray-500">Avg Score</div>
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {profiles.map(profile => <ProfileCard key={profile.id} profile={profile} />)}
          </div>
        )}
      </div>
    </Layout>
  );
}
