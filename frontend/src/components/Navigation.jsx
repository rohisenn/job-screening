import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Users, Briefcase, TrendingUp, Search, Plus, FileText, Star, Clock, ChevronRight } from 'lucide-react';
import { jobsAPI, candidatesAPI } from '../services/api';

export default function RecruiterDashboard() {
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalCandidates: 0,
    screenedToday: 0,
    avgMatchScore: 0
  });

  const [recentJobs, setRecentJobs] = useState([]);
  const [topCandidates, setTopCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsResponse, candidatesResponse] = await Promise.all([
          jobsAPI.list(),
          candidatesAPI.list()
        ]);
        
        const jobs = jobsResponse.data;
        const candidates = candidatesResponse.data;
        
        setRecentJobs(jobs.slice(0, 4));
        setTopCandidates(candidates.slice(0, 3));
        
        setStats({
          activeJobs: jobs.length,
          totalCandidates: candidates.length,
          screenedToday: candidates.filter(c => {
            const today = new Date().toDateString();
            return new Date(c.created_at).toDateString() === today;
          }).length,
          avgMatchScore: candidates.length > 0 
            ? Math.round(candidates.reduce((sum, c) => sum + (c.score || 0), 0) / candidates.length)
            : 0
        });
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, Alex 👋</h2>
          <p className="text-slate-600">Here's what's happening with your recruitment pipeline today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Briefcase className="w-6 h-6" />}
            label="Active Jobs"
            value={stats.activeJobs}
            change="+2 this week"
            color="indigo"
          />
          <StatCard
            icon={<Users className="w-6 h-6" />}
            label="Total Candidates"
            value={stats.totalCandidates}
            change="+34 today"
            color="purple"
          />
          <StatCard
            icon={<FileText className="w-6 h-6" />}
            label="Screened Today"
            value={stats.screenedToday}
            change="12 pending"
            color="blue"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="Avg Match Score"
            value={`${stats.avgMatchScore}%`}
            change="+5% vs last week"
            color="emerald"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Jobs */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">Recent Job Postings</h3>
                <Link
                  to="/job-creation"
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all hover:shadow-lg hover:shadow-indigo-200"
                >
                  <Plus className="w-4 h-4" />
                  New Job
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentJobs.map((job, index) => (
                  <div
                    key={job.id}
                    className="p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors mb-1">
                          {job.title}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {job.candidates} candidates
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {job.createdAt}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                          <span>Screening Progress</span>
                          <span>{Math.round((job.screened / job.candidates) * 100)}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                            style={{ width: `${(job.screened / job.candidates) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500 mb-1">Top Match</div>
                        <div className="text-lg font-bold text-indigo-600">{job.topMatch}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Candidates Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 border border-slate-200">
              <div className="flex items-center gap-2 mb-6">
                <Star className="w-5 h-5 text-amber-500" />
                <h3 className="text-xl font-bold text-slate-900">Top Matches Today</h3>
              </div>
              
              <div className="space-y-4">
                {topCandidates.map((candidate, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">{candidate.name}</h4>
                        <p className="text-xs text-slate-600">{candidate.job}</p>
                      </div>
                      <div className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-bold rounded-full">
                        {candidate.score}%
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-white text-xs text-slate-700 rounded-md border border-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <Link
                to="/candidate-insights"
                className="w-full mt-4 px-4 py-3 border-2 border-indigo-200 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-all text-center block"
              >
                View All Candidates
              </Link>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}

function StatCard({ icon, label, value, change, color }) {
  const colorClasses = {
    indigo: 'from-indigo-500 to-indigo-600',
    purple: 'from-purple-500 to-purple-600',
    blue: 'from-blue-500 to-blue-600',
    emerald: 'from-emerald-500 to-emerald-600'
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-xl flex items-center justify-center text-white shadow-lg`}>
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-sm text-slate-500 mb-1">{label}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
      <p className="text-xs text-slate-600">{change}</p>
    </div>
  );
}