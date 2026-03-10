import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Layout from '../components/Layout';

const API = 'http://localhost:3001';

function Metric({ label, value, color, highlight }) {
  return (
    <div className="text-center">
      <div className={`font-bold text-lg ${color}`}>{value} {highlight && <span className="text-xs">{highlight}</span>}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}

export default function Competitors({ user, setUser }) {
  const { profileId } = useParams();
  const [competitors, setCompetitors] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/api/profiles/${profileId}`, { withCredentials: true }),
      axios.get(`${API}/api/competitors/${profileId}`, { withCredentials: true })
    ]).then(([p, c]) => { setProfile(p.data); setCompetitors(c.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [profileId]);

  return (
    <Layout user={user} setUser={setUser}>
      <div className="p-8">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Back
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Competitor Analysis</h1>
            {profile && <p className="text-gray-400 text-sm mt-0.5">Nearby competitors for {profile.name}</p>}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="space-y-3 max-w-3xl">
            {/* Your business */}
            {profile && (
              <div className="bg-blue-950/50 rounded-2xl border border-blue-500/40 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-medium">YOU</span>
                      <h3 className="font-bold text-white">{profile.name}</h3>
                    </div>
                    <p className="text-gray-400 text-xs">{profile.type}</p>
                  </div>
                  <div className="flex gap-8">
                    <Metric label="Rating" value={`${profile.rating}★`} color="text-yellow-400" />
                    <Metric label="Reviews" value={profile.reviewCount} color="text-blue-400" />
                    <Metric label="Posts/wk" value={profile.postFrequency} color="text-green-400" />
                  </div>
                </div>
              </div>
            )}

            {/* Competitors */}
            {competitors.map((c, i) => {
              const ratingBetter = c.rating > (profile?.rating || 0);
              const reviewsBetter = c.reviewCount > (profile?.reviewCount || 0);
              return (
                <div key={i} className="bg-gray-900 rounded-2xl border border-gray-800 p-5 hover:border-gray-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white">{c.name}</h3>
                      <p className="text-gray-500 text-xs mt-0.5">{c.distance} away</p>
                    </div>
                    <div className="flex gap-8">
                      <Metric
                        label="Rating"
                        value={`${c.rating}★`}
                        color={ratingBetter ? 'text-red-400' : 'text-green-400'}
                        highlight={ratingBetter ? '↑' : '↓'}
                      />
                      <Metric
                        label="Reviews"
                        value={c.reviewCount}
                        color={reviewsBetter ? 'text-red-400' : 'text-green-400'}
                        highlight={reviewsBetter ? '↑' : '↓'}
                      />
                      <Metric label="Posts/wk" value={c.postFrequency} color="text-gray-300" />
                    </div>
                  </div>
                </div>
              );
            })}

            <p className="text-xs text-gray-600 pt-2">↑ = competitor is ahead &nbsp; ↓ = you are ahead</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
