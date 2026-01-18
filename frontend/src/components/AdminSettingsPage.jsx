import React, { useState, useEffect } from "react";
import {
  Settings,
  Users,
  BarChart3,
  Shield,
  Sliders,
  Save,
  RefreshCw,
  Database,
  Bell
} from "lucide-react";

const API_BASE = "http://127.0.0.1:8000";

export default function AdminSettingsPage() {
  const [scoringWeights, setScoringWeights] = useState({
    skillMatch: 50,
    experienceMatch: 30,
    keywordMatch: 20
  });

  const [systemSettings, setSystemSettings] = useState({
    autoScreening: true,
    emailNotifications: true,
    minMatchScore: 65,
    maxCandidatesPerJob: 100
  });

  const [skillTaxonomy] = useState([
    { id: 1, name: "React", category: "Frontend", weight: 10, aliases: ["ReactJS", "React.js"] },
    { id: 2, name: "TypeScript", category: "Language", weight: 9, aliases: ["TS"] },
    { id: 3, name: "Node.js", category: "Backend", weight: 8, aliases: ["NodeJS", "Node"] },
    { id: 4, name: "Python", category: "Language", weight: 8, aliases: ["Python3"] },
    { id: 5, name: "AWS", category: "Cloud", weight: 7, aliases: ["Amazon Web Services"] }
  ]);

  const [usageStats] = useState({
    totalJobs: 0,
    totalCandidates: 0,
    screenedThisMonth: 0,
    avgProcessingTime: "2.3s",
    systemUptime: "99.8%"
  });

  const totalWeight =
    scoringWeights.skillMatch +
    scoringWeights.experienceMatch +
    scoringWeights.keywordMatch;

  /* =======================
     LOAD SETTINGS FROM API
     ======================= */
  useEffect(() => {
    fetch(`${API_BASE}/admin/settings`)
      .then(res => res.json())
      .then(data => {
        if (!data) return;
        setScoringWeights({
          skillMatch: data.skill_weight,
          experienceMatch: data.experience_weight,
          keywordMatch: data.keyword_weight
        });
      })
      .catch(() => {
        console.warn("No admin settings found yet");
      });
  }, []);

  /* =======================
     HANDLERS
     ======================= */
  const handleWeightChange = (field, value) => {
    setScoringWeights({
      ...scoringWeights,
      [field]: parseInt(value, 10)
    });
  };

  const handleSaveWeights = async () => {
    if (totalWeight !== 100) {
      alert("Total weights must equal 100%");
      return;
    }

    const res = await fetch(`${API_BASE}/admin/settings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        skill_weight: scoringWeights.skillMatch,
        experience_weight: scoringWeights.experienceMatch,
        keyword_weight: scoringWeights.keywordMatch
      })
    });

    if (!res.ok) {
      alert("Failed to save settings");
      return;
    }

    alert("Scoring weights saved successfully");
  };

  const handleResetWeights = () => {
    setScoringWeights({
      skillMatch: 50,
      experienceMatch: 30,
      keywordMatch: 20
    });
  };

  /* =======================
     UI
     ======================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-zinc-50 to-neutral-50">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Settings</h1>
          <p className="text-slate-600">Configure AI scoring parameters and system settings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Stat icon={<BarChart3 className="w-5 h-5" />} label="Total Jobs" value={usageStats.totalJobs} />
          <Stat icon={<Users className="w-5 h-5" />} label="Candidates" value={usageStats.totalCandidates} />
          <Stat icon={<Shield className="w-5 h-5" />} label="Screened" value={usageStats.screenedThisMonth} />
          <Stat icon={<RefreshCw className="w-5 h-5" />} label="Avg Time" value={usageStats.avgProcessingTime} />
          <Stat icon={<Database className="w-5 h-5" />} label="Uptime" value={usageStats.systemUptime} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Scoring */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Sliders className="w-6 h-6" /> Scoring Weights
              </h2>
              <span
                className={`px-4 py-2 rounded-lg font-bold text-sm ${
                  totalWeight === 100
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                Total: {totalWeight}%
              </span>
            </div>

            <WeightSlider
              label="Skill Match"
              value={scoringWeights.skillMatch}
              onChange={v => handleWeightChange("skillMatch", v)}
            />
            <WeightSlider
              label="Experience Match"
              value={scoringWeights.experienceMatch}
              onChange={v => handleWeightChange("experienceMatch", v)}
            />
            <WeightSlider
              label="Keyword Match"
              value={scoringWeights.keywordMatch}
              onChange={v => handleWeightChange("keywordMatch", v)}
            />

            <div className="flex gap-4 mt-8">
              <button
                onClick={handleSaveWeights}
                disabled={totalWeight !== 100}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Weights
              </button>
              <button
                onClick={handleResetWeights}
                className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5" /> System Settings
            </h2>

            <div className="space-y-4">
              <Toggle
                label="Auto Screening"
                value={systemSettings.autoScreening}
                onChange={v => setSystemSettings({ ...systemSettings, autoScreening: v })}
              />
              <Toggle
                label="Email Notifications"
                value={systemSettings.emailNotifications}
                onChange={v =>
                  setSystemSettings({ ...systemSettings, emailNotifications: v })
                }
              />
              <div>
                <label className="block font-semibold mb-2">Min Match Score</label>
                <input
                  type="number"
                  value={systemSettings.minMatchScore}
                  onChange={e => setSystemSettings({ ...systemSettings, minMatchScore: Number(e.target.value) })}
                  className="w-full border border-slate-300 p-2 rounded-lg"
                  min="0"
                  max="100"
                />
              </div>
            </div>

            <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700">
              Save Settings
            </button>
          </div>
        </div>

        {/* Skill Taxonomy */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Users className="w-6 h-6" /> Skill Taxonomy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillTaxonomy.map(skill => (
              <div key={skill.id} className="p-4 border border-slate-200 rounded-lg hover:border-slate-300">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-slate-900">{skill.name}</h3>
                  <span className="px-2 py-1 bg-slate-100 text-xs rounded text-slate-700">{skill.category}</span>
                </div>
                <p className="text-xs text-slate-600 mb-2">Weight: {skill.weight}</p>
                {skill.aliases.length > 0 && (
                  <p className="text-xs text-slate-500">Aliases: {skill.aliases.join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

/* =======================
   SMALL COMPONENTS
   ======================= */

function Stat({ icon, label, value }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex items-center gap-3">
      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </div>
  );
}

function WeightSlider({ label, value, onChange }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="font-semibold">{label}</span>
        <span className="font-bold">{value}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full"
      />
    </div>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <span className="font-semibold">{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={e => onChange(e.target.checked)}
      />
    </div>
  );
}
