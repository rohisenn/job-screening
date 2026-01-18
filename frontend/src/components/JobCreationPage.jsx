import React, { useState } from "react";
import { Plus, X, Save, Eye } from "lucide-react";
import { jobsAPI } from "../services/api";

export default function JobCreationPage() {
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    department: "",
    location: "",
    employment_type: "full-time",
    experience_required: "",
    description: "",
    responsibilities: [""],
    required_skills: [],
    preferred_skills: []
  });

  const [skillInput, setSkillInput] = useState("");
  const [preferredSkillInput, setPreferredSkillInput] = useState("");

  const departments = ["Engineering", "Product", "Design", "Marketing", "Sales"];
  const locations = ["Remote", "New York", "San Francisco", "Hybrid"];

  /* -------------------- RESPONSIBILITIES -------------------- */
  const addResponsibility = () =>
    setFormData({ ...formData, responsibilities: [...formData.responsibilities, ""] });

  const updateResponsibility = (i, v) => {
    const arr = [...formData.responsibilities];
    arr[i] = v;
    setFormData({ ...formData, responsibilities: arr });
  };

  const removeResponsibility = (i) =>
    setFormData({
      ...formData,
      responsibilities: formData.responsibilities.filter((_, idx) => idx !== i)
    });

  /* -------------------- SKILLS -------------------- */
  const addSkill = (type) => {
    const value = type === "required" ? skillInput : preferredSkillInput;
    if (!value.trim()) return;

    const key = type === "required" ? "required_skills" : "preferred_skills";
    setFormData({ ...formData, [key]: [...formData[key], value.trim()] });

    type === "required" ? setSkillInput("") : setPreferredSkillInput("");
  };

  const removeSkill = (type, index) => {
    const key = type === "required" ? "required_skills" : "preferred_skills";
    setFormData({
      ...formData,
      [key]: formData[key].filter((_, i) => i !== index)
    });
  };

  /* -------------------- SUBMIT -------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.required_skills.length) {
      alert("At least one required skill is mandatory.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        experience_required: Number(formData.experience_required),
        responsibilities: formData.responsibilities.filter(r => r.trim())
      };

      await jobsAPI.create(payload);
      alert("Job created successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to create job");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Create Job Posting</h1>
          <button 
            onClick={() => setShowPreview(!showPreview)} 
            className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200"
          >
            <Eye className="w-4 h-4" /> {showPreview ? "Edit" : "Preview"}
          </button>
        </div>

        {!showPreview ? (
          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                placeholder="Job Title *"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                required
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <select
                value={formData.department}
                onChange={e => setFormData({ ...formData, department: e.target.value })}
                required
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select Department *</option>
                {departments.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <select
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                required
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select Location *</option>
                {locations.map(l => <option key={l}>{l}</option>)}
              </select>

              <select
                value={formData.employment_type}
                onChange={e => setFormData({ ...formData, employment_type: e.target.value })}
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
              </select>
            </div>

            <input
              type="number"
              placeholder="Years of Experience Required"
              value={formData.experience_required}
              onChange={e => setFormData({ ...formData, experience_required: e.target.value })}
              className="w-full border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
              placeholder="Job Description *"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              required
              rows={5}
              className="w-full border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {/* RESPONSIBILITIES */}
            <div>
              <label className="block font-semibold mb-2">Responsibilities</label>
              {formData.responsibilities.map((resp, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input
                    value={resp}
                    onChange={e => updateResponsibility(i, e.target.value)}
                    placeholder={`Responsibility ${i + 1}`}
                    className="flex-1 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeResponsibility(i)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addResponsibility}
                className="flex items-center gap-2 px-4 py-2 text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50"
              >
                <Plus className="w-4 h-4" /> Add Responsibility
              </button>
            </div>

            {/* REQUIRED SKILLS */}
            <div>
              <label className="block font-semibold mb-2">Required Skills *</label>
              <div className="flex gap-2 mb-3">
                <input
                  value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill("required"))}
                  placeholder="Add a skill..."
                  className="flex-1 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => addSkill("required")}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.required_skills.map((s, i) => (
                  <span key={i} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    {s}
                    <button type="button" onClick={() => removeSkill("required", i)} className="hover:text-red-600">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* PREFERRED SKILLS */}
            <div>
              <label className="block font-semibold mb-2">Preferred Skills</label>
              <div className="flex gap-2 mb-3">
                <input
                  value={preferredSkillInput}
                  onChange={e => setPreferredSkillInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill("preferred"))}
                  placeholder="Add a skill..."
                  className="flex-1 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => addSkill("preferred")}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.preferred_skills.map((s, i) => (
                  <span key={i} className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    {s}
                    <button type="button" onClick={() => removeSkill("preferred", i)} className="hover:text-red-600">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" /> {isSubmitting ? "Creating..." : "Create Job"}
              </button>
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="px-6 py-3 bg-slate-200 text-slate-800 rounded-lg font-bold hover:bg-slate-300"
              >
                Preview
              </button>
            </div>
          </form>
        ) : (
          <JobPreview formData={formData} />
        )}
      </main>
    </div>
  );
}

/* -------------------- PREVIEW -------------------- */
function JobPreview({ formData }) {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200">
      <h2 className="text-3xl font-bold mb-4">{formData.title || "Job Title"}</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-50 p-4 rounded-lg">
          <div className="text-xs text-slate-600">Department</div>
          <div className="font-semibold">{formData.department || "—"}</div>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
          <div className="text-xs text-slate-600">Location</div>
          <div className="font-semibold">{formData.location || "—"}</div>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
          <div className="text-xs text-slate-600">Type</div>
          <div className="font-semibold">{formData.employment_type || "—"}</div>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
          <div className="text-xs text-slate-600">Experience</div>
          <div className="font-semibold">{formData.experience_required || 0} years</div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Description</h3>
        <p className="text-slate-700 whitespace-pre-wrap">{formData.description || "No description provided"}</p>
      </div>

      {formData.responsibilities.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Responsibilities</h3>
          <ul className="list-disc list-inside space-y-1 text-slate-700">
            {formData.responsibilities.filter(r => r.trim()).map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Required Skills</h3>
        <div className="flex flex-wrap gap-2">
          {formData.required_skills.map((s, i) => (
            <span key={i} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
              {s}
            </span>
          ))}
        </div>
      </div>

      {formData.preferred_skills.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-2">Preferred Skills</h3>
          <div className="flex flex-wrap gap-2">
            {formData.preferred_skills.map((s, i) => (
              <span key={i} className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm">
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
