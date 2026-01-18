import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Briefcase,
  TrendingUp,
  FileText,
  Star,
  Clock,
  ChevronRight,
  Plus
} from "lucide-react";
import { jobsAPI, candidatesAPI } from "../services/api";

export default function RecruiterDashboard() {
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalCandidates: 0,
    screenedToday: 0,
    avgMatchScore: 0
  });

  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [jobsRes, candRes] = await Promise.all([
          jobsAPI.list(),
          candidatesAPI.list()
        ]);

        const jobs = jobsRes.data || [];
        const candidates = candRes.data || [];

        setJobs(jobs);
        setCandidates(candidates);

        const today = new Date().toDateString();

        const screened = candidates.filter(
          c => c.score !== null && new Date(c.created_at).toDateString() === today
        );

        const scored = candidates.filter(c => c.score !== null);

        setStats({
          activeJobs: jobs.length,
          totalCandidates: candidates.length,
          screenedToday: screened.length,
          avgMatchScore:
            scored.length > 0
              ? Math.round(scored.reduce((s, c) => s + c.score, 0) / scored.length)
              : 0
        });
      } catch (e) {
        console.error("Dashboard load failed", e);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-b-2 border-indigo-600 rounded-full" />
      </div>
    );
  }

  const candidatesByJob = jobId =>
    (candidates || []).filter(c => c.job_id === jobId);

  const topCandidates = [...(candidates || [])]
    .filter(c => c.score !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold mb-2">Recruiter Dashboard</h2>
        <p className="text-slate-600 mb-8">
          Live overview of your hiring pipeline
        </p>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Stat icon={<Briefcase />} label="Active Jobs" value={stats.activeJobs} />
          <Stat icon={<Users />} label="Candidates" value={stats.totalCandidates} />
          <Stat icon={<FileText />} label="Screened Today" value={stats.screenedToday} />
          <Stat icon={<TrendingUp />} label="Avg Match" value={`${stats.avgMatchScore}%`} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* JOBS */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border">
            <div className="flex justify-between mb-4">
              <h3 className="text-xl font-bold">Recent Jobs</h3>
              <Link
                to="/job-creation"
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg"
              >
                <Plus size={16} /> New Job
              </Link>
            </div>

            {(jobs || []).slice(0, 4).map(job => {
              const jobCandidates = candidatesByJob(job.id);
              const screened = jobCandidates.filter(c => c.score !== null);

              const progress =
                jobCandidates.length === 0
                  ? 0
                  : Math.round((screened.length / jobCandidates.length) * 100);

              return (
                <div
                  key={job.id}
                  className="border rounded-lg p-4 mb-4 hover:shadow"
                >
                  <div className="flex justify-between">
                    <div>
                      <h4 className="font-semibold">{job.title}</h4>
                      <p className="text-sm text-slate-500">
                        {jobCandidates.length} candidates
                      </p>
                    </div>
                    <ChevronRight />
                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Screening Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded">
                      <div
                        className="h-2 bg-indigo-500 rounded"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TOP CANDIDATES */}
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Star className="text-amber-500" /> Top Matches
            </h3>

            {(topCandidates || []).map(c => (
              <Link
                key={c.id}
                to={`/candidate-insights/${c.id}`}
                className="block border rounded-lg p-4 mb-3 hover:shadow"
              >
                <div className="flex justify-between mb-1">
                  <h4 className="font-semibold">{c.name}</h4>
                  <span className="bg-emerald-500 text-white px-2 rounded text-sm">
                    {c.score}%
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Job ID: {c.job_id}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="bg-white border rounded-xl p-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="text-indigo-600">{icon}</div>
        <span className="text-sm text-slate-600">{label}</span>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
