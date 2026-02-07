import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Simulation from './pages/Simulation';
import Industry from './pages/Industry';
import Settings from './pages/Settings';
import LeaveRequest from './pages/LeaveRequest';
import WorkSchedule from './pages/WorkSchedule';
import AssistantPage from './pages/Assistant';

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/simulation" element={<Simulation />} />
                <Route path="/industry" element={<Industry />} />
                <Route path="/leave" element={<LeaveRequest />} />
                <Route path="/schedule" element={<WorkSchedule />} />
                <Route path="/assistant" element={<AssistantPage />} />
                <Route path="/settings" element={<Settings />} />
            </Routes>
        </Layout>
    );
}

export default App;
