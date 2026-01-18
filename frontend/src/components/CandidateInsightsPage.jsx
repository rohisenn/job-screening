import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, TrendingUp, Award, Target, Zap } from "lucide-react";
import { candidatesAPI } from "../services/api";

export default function CandidateInsightsPage() {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        if (candidateId) {
          const response = await candidatesAPI.get(candidateId);
          setCandidate(response.data);
        } else {
          const response = await candidatesAPI.list();
          setCandidates(response.data || []);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [candidateId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-b-2 border-teal-600 rounded-full" />
      </div>
    );
  }

  // Show all candidates if no specific ID
  if (!candidateId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <main className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-8">All Candidates</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidates.map(c => (
              <div
                key={c.id}
                onClick={() => navigate(`/candidate-insights/${c.id}`)}
                className="bg-white rounded-xl p-6 border border-teal-100 hover:shadow-lg cursor-pointer transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold">
                    {c.name ? c.name.split(' ').map(n => n[0]).join('') : '?'}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{c.name}</h3>
                    <p className="text-sm text-slate-500">{c.email}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Match Score</span>
                  <span className="text-2xl font-bold text-teal-600">{c.score || 0}%</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // Show specific candidate
  if (!candidate) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Candidate Not Found</h2>
          <button
            onClick={() => navigate('/candidate-insights')}
            className="px-4 py-2 bg-teal-600 text-white rounded-lg"
          >
            Back to All Candidates
          </button>
        </div>
      </div>
    );
  }

  const initials = candidate.name
    ? candidate.name.split(' ').map(n => n[0]).join('')
    : '?';

  const score = candidate.score || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <main className="max-w-6xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate('/candidate-insights')}
          className="flex items-center gap-2 px-4 py-2 text-teal-600 hover:bg-teal-100 rounded-lg mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Candidates
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-teal-100">
          <div className="flex justify-between items-start mb-6">
            <div className="flex gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
                {initials}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-900">
                  {candidate.name}
                </h2>
                <p className="text-slate-600 flex items-center gap-2">
                  <Mail className="w-4 h-4" /> {candidate.email}
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Job ID: {candidate.job_id}
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white">
                <div>
                  <div className="text-3xl font-bold">{score}%</div>
                  <div className="text-xs">Match</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScoreCard
              icon={<Target className="w-6 h-6" />}
              label="Skill Match"
              value={Math.round(score * 0.5)}
              color="blue"
            />
            <ScoreCard
              icon={<Award className="w-6 h-6" />}
              label="Experience"
              value={Math.round(score * 0.3)}
              color="emerald"
            />
            <ScoreCard
              icon={<Zap className="w-6 h-6" />}
              label="Keywords"
              value={Math.round(score * 0.2)}
              color="purple"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-teal-100">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="text-teal-600" /> Resume Summary
          </h3>
          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-slate-700 leading-relaxed">
              {candidate.resume_text || 'Resume text will be processed and displayed here.'}
            </p>
          </div>
          
          {candidate.resume_path && (
            <div className="mt-4">
              <p className="text-sm text-slate-500">
                Resume file: {candidate.resume_path}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function ScoreCard({ icon, label, value, color }) {
  const colors = {
    blue: 'text-blue-600',
    emerald: 'text-emerald-600',
    purple: 'text-purple-600'
  };

  return (
    <div className="bg-slate-50 rounded-xl p-6 text-center">
      <div className={`w-12 h-12 mx-auto mb-3 ${colors[color]} flex items-center justify-center`}>
        {icon}
      </div>
      <div className={`text-3xl font-bold ${colors[color]}`}>
        {value}%
      </div>
      <div className="text-sm text-slate-600">{label}</div>
    </div>
  );
}
