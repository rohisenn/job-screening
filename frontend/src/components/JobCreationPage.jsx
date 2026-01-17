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
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold">Create Job</h1>
          <button onClick={() => setShowPreview(!showPreview)} className="flex gap-2">
            <Eye /> {showPreview ? "Edit" : "Preview"}
          </button>
        </div>

        {!showPreview ? (
          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl">
            <input
              placeholder="Job Title"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full border p-3 rounded"
            />

            <select
              value={formData.department}
              onChange={e => setFormData({ ...formData, department: e.target.value })}
              required
              className="w-full border p-3 rounded"
            >
              <option value="">Department</option>
              {departments.map(d => <option key={d}>{d}</option>)}
            </select>

            <select
              value={formData.location}
              onChange={e => setFormData({ ...formData, location: e.target.value })}
              required
              className="w-full border p-3 rounded"
            >
              <option value="">Location</option>
              {locations.map(l => <option key={l}>{l}</option>)}
            </select>

            <textarea
              placeholder="Job Description"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              required
              className="w-full border p-3 rounded"
            />

            {/* REQUIRED SKILLS */}
            <div>
              <input
                placeholder="Add required skill"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill("required"))}
                className="border p-2 rounded w-full"
              />
              <div className="flex gap-2 mt-2 flex-wrap">
                {formData.required_skills.map((s, i) => (
                  <span key={i} className="bg-purple-100 px-3 py-1 rounded">
                    {s}
                    <X onClick={() => removeSkill("required", i)} className="inline ml-2 cursor-pointer" />
                  </span>
                ))}
              </div>
            </div>

            <button disabled={isSubmitting} className="bg-purple-600 text-white px-6 py-3 rounded flex gap-2">
              <Save /> {isSubmitting ? "Creating..." : "Create Job"}
            </button>
          </form>
        ) : (
          <JobPreview formData={formData} />
        )}
      </div>
    </div>
  );
}

/* -------------------- PREVIEW -------------------- */
function JobPreview({ formData }) {
  return (
    <div className="bg-white p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-2">{formData.title || "Job Title"}</h2>
      <p>{formData.description || "No description"}</p>

      <h3 className="mt-4 font-semibold">Required Skills</h3>
      <ul>
        {formData.required_skills.map((s, i) => <li key={i}>• {s}</li>)}
      </ul>
    </div>
  );
}
