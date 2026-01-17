import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Upload,
  Trophy,
  Eye,
  Settings,
  ArrowRight,
  Sparkles,
  AlertTriangle
} from "lucide-react";

const API_BASE = "http://127.0.0.1:8000";

export default function DashboardIndex() {
  const navigate = useNavigate();
  const [apiStatus, setApiStatus] = useState("checking");

  /* =========================
     BACKEND HEALTH CHECK
     ========================= */
  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => setApiStatus("up"))
      .catch(() => setApiStatus("down"));
  }, []);

  const dashboards = [
    {
      id: "dashboard",
      title: "Recruiter Dashboard",
      description: "Overview of jobs, candidates, and screening progress",
      icon: LayoutDashboard,
      gradient: "from-indigo-500 to-purple-500",
      bgGradient: "from-indigo-50 to-purple-50",
      route: "/dashboard"
    },
    {
      id: "job-creation",
      title: "Create Job Posting",
      description: "Define job requirements and ideal candidate profile",
      icon: Briefcase,
      gradient: "from-violet-500 to-fuchsia-500",
      bgGradient: "from-violet-50 to-fuchsia-50",
      route: "/job-creation"
    },
    {
      id: "resume-upload",
      title: "Upload Resumes",
      description: "Upload candidate resumes for AI screening",
      icon: Upload,
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50",
      route: "/resume-upload"
    },
    {
      id: "screening-results",
      title: "Screening Results",
      description: "Ranked candidates with match scores",
      icon: Trophy,
      gradient: "from-amber-500 to-orange-500",
      bgGradient: "from-amber-50 to-orange-50",
      route: "/screening-results"
    },
    {
      id: "candidate-insights",
      title: "Candidate Insights",
      description: "Explainable AI analysis per candidate",
      icon: Eye,
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50",
      route: "/candidate-insights/1"
    },
    {
      id: "admin-settings",
      title: "Admin Settings",
      description: "Configure AI scoring and system rules",
      icon: Settings,
      gradient: "from-slate-600 to-slate-800",
      bgGradient: "from-slate-50 to-zinc-50",
      route: "/admin-settings"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* ================= HERO ================= */}
      <div className="max-w-7xl mx-auto px-6 py-16 text-center">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 rounded-full text-white mb-6 border border-white/20">
          <Sparkles className="w-5 h-5" />
          <span className="font-semibold">TalentScreen AI</span>
        </div>

        <h1 className="text-6xl font-bold text-white mb-4">
          AI Candidate Screening
        </h1>

        <p className="text-xl text-purple-200 mb-8">
          First-level hiring automation with explainable insights
        </p>

        {/* API STATUS */}
        <div className="flex justify-center mb-10">
          {apiStatus === "checking" && (
            <span className="text-yellow-300 font-semibold">
              Checking backend…
            </span>
          )}
          {apiStatus === "up" && (
            <span className="text-emerald-400 font-semibold">
              Backend Connected ✓
            </span>
          )}
          {apiStatus === "down" && (
            <span className="flex items-center gap-2 text-red-400 font-semibold">
              <AlertTriangle className="w-4 h-4" />
              Backend Offline
            </span>
          )}
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/job-creation")}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-8 py-4 bg-white/10 text-white rounded-xl border border-white/20 font-bold"
          >
            View Dashboard
          </button>
        </div>
      </div>

      {/* ================= DASHBOARDS ================= */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dashboards.map((d, i) => {
            const Icon = d.icon;
            return (
              <div
                key={d.id}
                onClick={() => navigate(d.route)}
                className="group bg-white/10 rounded-2xl p-8 border border-white/20 hover:border-white/40 cursor-pointer hover:-translate-y-2 transition-all"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${d.gradient} rounded-2xl flex items-center justify-center mb-6`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">
                  {d.title}
                </h3>
                <p className="text-purple-200 mb-6">{d.description}</p>

                <div className="flex items-center gap-2 text-purple-300 font-semibold">
                  Open <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="text-center pb-8 text-purple-300 text-sm">
        Built for Hackathon • Job Screening System
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap");
        * {
          font-family: "Space Grotesk", sans-serif;
        }
      `}</style>
    </div>
  );
}
