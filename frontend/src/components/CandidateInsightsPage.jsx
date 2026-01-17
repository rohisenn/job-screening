import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Download,
  Mail,
  TrendingUp,
  Award,
  Target,
  Zap
} from "lucide-react";

const API_BASE = "http://127.0.0.1:8000";

export default function CandidateInsightsPage() {
  const { candidateId } = useParams();
  const navigate = useNavigate();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* =======================
     FETCH CANDIDATE
     ======================= */
  useEffect(() => {
    fetch(`${API_BASE}/candidates/${candidateId}`)
      .then(res => {
        if (!res.ok) throw new Error("Candidate not found");
        return res.json();
      })
      .then(data => {
        setCandidate(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [candidateId]);

  if (loading) {
    return (
      <div className="p-12 text-center text-lg font-semibold">
        Loading candidate insights…
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-12 text-center text-red-600 font-semibold">
        {error}
      </div>
    );
  }

  /* =======================
     DERIVED DATA
     ======================= */
  const initials = candidate.name
    .split(" ")
    .map(n => n[0])
    .join("");

  const scoreBreakdown = {
    skillMatch: Math.round(candidate.score * 0.5),
    experienceMatch: Math.round(candidate.score * 0.3),
    keywordMatch: Math.round(candidate.score * 0.2)
  };

  /* =======================
     UI
     ======================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-teal-700" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Candidate Insights</h1>
              <p className="text-xs text-slate-500">
                Screening analysis
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg">
            <Mail className="w-4 h-4" />
            Contact
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Candidate Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex justify-between items-start">
            <div className="flex gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
                {initials}
              </div>
              <div>
                <h2 className="text-3xl font-bold">{candidate.name}</h2>
                <p className="text-slate-600">{candidate.email}</p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white">
                <div>
                  <div className="text-4xl font-bold">{candidate.score}%</div>
                  <div className="text-sm">Match</div>
                </div>
              </div>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-3 gap-6 mt-8">
            <ScoreCard
              icon={<Target />}
              label="Skill Match"
              value={scoreBreakdown.skillMatch}
              color="blue"
            />
            <ScoreCard
              icon={<Award />}
              label="Experience"
              value={scoreBreakdown.experienceMatch}
              color="emerald"
            />
            <ScoreCard
              icon={<Zap />}
              label="Keywords"
              value={scoreBreakdown.keywordMatch}
              color="purple"
            />
          </div>
        </div>

        {/* Resume Text Preview */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp /> Resume Summary
          </h3>
          <p className="text-slate-700 leading-relaxed whitespace-pre-line">
            {candidate.resume_text?.slice(0, 1200)}…
          </p>
        </div>

        {/* Recommendation */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-3">AI Recommendation</h3>
          <p className="text-lg mb-6">
            {candidate.score >= 75
              ? "Strongly recommended for interview based on profile match."
              : "May require further review before proceeding."}
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-white text-emerald-600 rounded-xl font-bold">
              Schedule Interview
            </button>
            <button className="px-6 py-3 border-2 border-white rounded-xl font-bold">
              Shortlist
            </button>
          </div>
        </div>
      </main>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap");
        * {
          font-family: "Outfit", sans-serif;
        }
      `}</style>
    </div>
  );
}

/* =======================
   SMALL COMPONENTS
   ======================= */

function ScoreCard({ icon, label, value, color }) {
  const colors = {
    blue: "text-blue-600",
    emerald: "text-emerald-600",
    purple: "text-purple-600"
  };

  return (
    <div className="bg-slate-50 rounded-xl p-6 text-center">
      <div className={`w-12 h-12 mx-auto mb-3 flex items-center justify-center ${colors[color]}`}>
        {icon}
      </div>
      <div className={`text-3xl font-bold ${colors[color]}`}>{value}%</div>
      <div className="text-sm text-slate-600">{label}</div>
    </div>
  );
}
