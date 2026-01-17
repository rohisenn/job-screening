import React, { useState, useEffect, useCallback } from "react";
import { Upload, FileText, Check, X, Loader, Trash2 } from "lucide-react";
import { candidatesAPI, jobsAPI } from "../services/api";

export default function ResumeUploadPage() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    jobsAPI.list().then(res => setJobs(res.data));
  }, []);

  const handleFiles = async incomingFiles => {
    if (!selectedJob) {
      alert("Select a job first");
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
      form.append("file", item.file);
      form.append("job_id", selectedJob);

      try {
        await candidatesAPI.upload(form);
        setFiles(prev =>
          prev.map(f =>
            f.id === item.id ? { ...f, status: "uploaded" } : f
          )
        );
      } catch {
        setFiles(prev =>
          prev.map(f =>
            f.id === item.id ? { ...f, status: "error" } : f
          )
        );
      }
    }
  };

  const onDrop = useCallback(e => {
    e.preventDefault();
    setDragging(false);
    handleFiles([...e.dataTransfer.files]);
  }, [selectedJob]);

  const statusIcon = status => {
    if (status === "uploading") return <Loader className="animate-spin w-4 h-4" />;
    if (status === "uploaded") return <Check className="text-emerald-500 w-4 h-4" />;
    if (status === "error") return <X className="text-red-500 w-4 h-4" />;
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-5xl mx-auto px-6 py-8">

        {/* JOB SELECT */}
        <div className="bg-white p-6 rounded-xl border mb-6">
          <label className="font-semibold block mb-2">Select Job *</label>
          <select
            value={selectedJob}
            onChange={e => setSelectedJob(e.target.value)}
            className="w-full border p-3 rounded-lg"
          >
            <option value="">Choose a job</option>
            {jobs.map(j => (
              <option key={j.id} value={j.id}>{j.title}</option>
            ))}
          </select>
        </div>

        {/* DROP ZONE */}
        <div
          onDragOver={e => e.preventDefault()}
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`border-2 border-dashed rounded-xl p-10 text-center mb-6 ${
            dragging ? "border-blue-500 bg-blue-50" : "border-slate-300"
          }`}
        >
          <Upload className="mx-auto mb-4 text-blue-600" size={48} />
          <p className="font-semibold mb-2">Drop resumes here</p>

          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx"
            className="hidden"
            id="resume-input"
            onChange={e => handleFiles([...e.target.files])}
            disabled={!selectedJob}
          />
          <label
            htmlFor="resume-input"
            className={`inline-block mt-3 px-6 py-3 rounded-lg font-semibold cursor-pointer ${
              selectedJob
                ? "bg-blue-600 text-white"
                : "bg-slate-300 text-slate-500 cursor-not-allowed"
            }`}
          >
            Browse Files
          </label>
        </div>

        {/* FILE LIST */}
        {files.length > 0 && (
          <div className="bg-white rounded-xl border divide-y">
            {files.map(f => (
              <div key={f.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{f.name}</p>
                  <p className="text-xs text-slate-500">{f.size}</p>
                </div>
                <div className="flex items-center gap-3">
                  {statusIcon(f.status)}
                  <button
                    onClick={() => setFiles(files.filter(x => x.id !== f.id))}
                    className="text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
