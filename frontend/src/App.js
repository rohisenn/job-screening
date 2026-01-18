import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import DashboardIndex from './components/DashboardIndex';
import RecruiterDashboard from './components/RecruiterDashboard';
import JobCreationPage from './components/JobCreationPage';
import ResumeUploadPage from './components/ResumeUploadPage';
import ScreeningResultsPage from './components/ScreeningResultsPage';
import CandidateInsightsPage from './components/CandidateInsightsPage';
import AdminSettingsPage from './components/AdminSettingsPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<DashboardIndex />} />
          <Route path="/dashboard" element={<><Navigation /><RecruiterDashboard /></>} />
          <Route path="/job-creation" element={<><Navigation /><JobCreationPage /></>} />
          <Route path="/resume-upload" element={<><Navigation /><ResumeUploadPage /></>} />
          <Route path="/screening-results" element={<><Navigation /><ScreeningResultsPage /></>} />
          <Route path="/candidate-insights" element={<><Navigation /><CandidateInsightsPage /></>} />
          <Route path="/candidate-insights/:candidateId" element={<><Navigation /><CandidateInsightsPage /></>} />
          <Route path="/candidates/:candidateId" element={<CandidateInsightsPage />} />
          <Route path="/admin-settings" element={<><Navigation /><AdminSettingsPage /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;