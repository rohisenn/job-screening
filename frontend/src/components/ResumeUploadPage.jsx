import React, { useState, useEffect, useCallback } from "react";
import { Upload, Check, X, Loader, Trash2 } from "lucide-react";
import { candidatesAPI, jobsAPI } from "../services/api";

export default function ResumeUploadPage() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    jobsAPI.list().then(res => setJobs(res.data));
  }, []);

  const handleFiles = async (incomingFiles) => {
    if (!selectedJob || !name || !email) {
      alert("Name, Email, and Job are required");
      return;
    }

    const newFiles = incomingFiles.map(file => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: Math.round(file.size / 1024) + " KB",
      status: "uploading",
      file
    }));

    setFiles(prev => [...newFiles, ...prev]);

    for (const item of newFiles) {
      const form = new FormData();
      form.append("name", name);
      form.append("email", email);
      form.append("job_id", Number(selectedJob));
      form.append("file", item.file);

      try {
        await candidatesAPI.upload(form);
        setFiles(prev =>
          prev.map(f =>
            f.id === item.id ? { ...f, status: "uploaded" } : f
          )
        );
      } catch (err) {
        console.error(err.response?.data || err);
        setFiles(prev =>
          prev.map(f =>
            f.id === item.id ? { ...f, status: "error" } : f
          )
        );
      }
    }
  };

  const onDrop = useCallback(
    e => {
      e.preventDefault();
      setDragging(false);
      handleFiles([...e.dataTransfer.files]);
    },
    [name, email, selectedJob]
  );

  const statusIcon = status => {
    if (status === "uploading") return <Loader className="animate-spin w-4 h-4" />;
    if (status === "uploaded") return <Check className="text-green-500 w-4 h-4" />;
    if (status === "error") return <X className="text-red-500 w-4 h-4" />;
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Upload Candidate Resumes</h1>
          <p className="text-slate-600">Upload resumes for screening and candidate assessment</p>
        </div>

        {/* CANDIDATE DETAILS */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
          <h2 className="text-xl font-bold mb-4">Candidate Information</h2>
          
          <div>
            <label className="block font-semibold mb-2">Candidate Name *</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Email *</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Select Job *</label>
            <select
              value={selectedJob}
              onChange={e => setSelectedJob(e.target.value)}
              className="w-full border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose a job opening</option>
              {jobs.map(j => (
                <option key={j.id} value={j.id}>{j.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* DROP ZONE */}
        <div
          onDragOver={e => e.preventDefault()}
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
            dragging ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-slate-50"
          }`}
        >
          <Upload className="mx-auto mb-4 text-blue-600 w-12 h-12" />
          <p className="font-semibold text-slate-900 mb-2">Drop resume here or click to browse</p>
          <p className="text-sm text-slate-600 mb-4">Supported formats: PDF, DOC, DOCX</p>

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            id="resume-input"
            multiple
            onChange={e => handleFiles([...e.target.files])}
          />

          <label
            htmlFor="resume-input"
            className="inline-block px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold cursor-pointer hover:bg-blue-700 transition-colors"
          >
            Browse Files
          </label>
        </div>

        {/* FILE LIST */}
        {files.length > 0 && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b">
              <h3 className="font-semibold">Uploaded Files ({files.length})</h3>
            </div>
            <div className="divide-y">
              {files.map(f => (
                <div key={f.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{f.name}</p>
                    <p className="text-xs text-slate-500">{f.size}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {f.status === "uploading" && (
                      <Loader className="animate-spin w-5 h-5 text-blue-600" />
                    )}
                    {f.status === "uploaded" && (
                      <Check className="text-green-500 w-5 h-5" />
                    )}
                    {f.status === "error" && (
                      <X className="text-red-500 w-5 h-5" />
                    )}
                    <button
                      onClick={() => setFiles(files.filter(x => x.id !== f.id))}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
