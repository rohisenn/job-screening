import React, { useEffect, useState } from "react";
import { Trophy, Download } from "lucide-react";
import { candidatesAPI, jobsAPI } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function ScreeningResultsPage() {
  const [candidates, setCandidates] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [candRes, jobRes] = await Promise.all([
          candidatesAPI.list(),
          jobsAPI.list()
        ]);

        const sorted = [...candRes.data].sort(
          (a, b) => (b.score || 0) - (a.score || 0)
        );

        setCandidates(sorted);
        setJob(jobRes.data[0] || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600">Loading screening results…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Screening Results</h1>
            <p className="text-slate-600">
              {job ? `Job: ${job.title}` : "All Jobs"} • {candidates.length} candidates
            </p>
          </div>
          <button className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {/* SUMMARY */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <SummaryCard label="Applicants" value={candidates.length} />
          <SummaryCard
            label="Average Score"
            value={
              candidates.length
                ? Math.round(
                    candidates.reduce((s, c) => s + (c.score || 0), 0) /
                      candidates.length
                  ) + "%"
                : "0%"
            }
          />
          <SummaryCard
            label="Top Score"
            value={candidates[0]?.score ? candidates[0].score + "%" : "—"}
          />
          <SummaryCard
            label="Qualified (≥70%)"
            value={candidates.filter(c => (c.score || 0) >= 70).length}
          />
        </div>

        {/* LIST */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {candidates.length === 0 ? (
            <div className="p-12 text-center text-slate-600">
              No candidates found
            </div>
          ) : (
            <div className="divide-y">
              {candidates.map((c, index) => (
                <div
                  key={c.id}
                  className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900">
                      #{index + 1}. {c.name}
                    </div>
                    <div className="text-sm text-slate-500">{c.email}</div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-xs text-slate-500 mb-1">Match Score</div>
                      <div className={`text-2xl font-bold ${
                        (c.score || 0) >= 70 ? 'text-green-600' : (c.score || 0) >= 50 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {c.score ?? "—"}%
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(`/candidate-insights/${c.id}`)}
                      className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-medium text-sm whitespace-nowrap"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SummaryCard({ label, value }) {
  return (
    <div className="bg-white rounded-xl border p-5 text-center">
      <div className="text-sm text-slate-500 mb-1">{label}</div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
    </div>
  );
}
