import React, { useState } from 'react';
import { Calendar, CheckCircle2, XCircle, Clock, UserCheck, FileText } from 'lucide-react';

const initialRequests = [
    { id: 1, name: 'Alice Smith', type: 'Sick Leave', startDate: '2023-10-25', endDate: '2023-10-26', reason: 'Flu', status: 'Approved' },
    { id: 2, name: 'Bob Jones', type: 'Vacation', startDate: '2023-11-01', endDate: '2023-11-05', reason: 'Family trip', status: 'Pending' },
];

export default function LeaveRequest() {
    const [requests, setRequests] = useState(initialRequests);
    const [isManagerMode, setIsManagerMode] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        type: 'Sick Leave',
        startDate: '',
        endDate: '',
        reason: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const newRequest = {
            id: requests.length + 1,
            ...formData,
            status: 'Pending'
        };
        setRequests([newRequest, ...requests]);
        // Reset form
        setFormData({ ...formData, startDate: '', endDate: '', reason: '' });
    };

    const handleApproval = (id, status) => {
        setRequests(requests.map(req =>
            req.id === id ? { ...req, status } : req
        ));
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Leave Management</h1>
                    <p className="text-muted-foreground">Submit and track leave requests</p>
                </div>

                {/* Manager Mode Toggle for Demo */}
                <button
                    onClick={() => setIsManagerMode(!isManagerMode)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${isManagerMode
                        ? 'bg-purple-500/10 border-purple-500 text-purple-500'
                        : 'bg-card border-border text-muted-foreground hover:text-foreground'
                        }`}
                >
                    <UserCheck className="w-4 h-4" />
                    <span>{isManagerMode ? 'Manager Mode: ON' : 'Manager Mode: OFF'}</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Leave Request Form */}
                <div className="lg:col-span-1 bg-card p-6 rounded-xl border border-border">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <FileText className="w-5 h-5" />
                        </div>
                        <h2 className="text-lg font-semibold">New Request</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Employee Name</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Leave Type</label>
                            <select
                                className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option>Sick Leave</option>
                                <option>Vacation</option>
                                <option>Personal Care</option>
                                <option>Bereavement</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Start Date</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                    value={formData.startDate}
                                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">End Date</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                    value={formData.endDate}
                                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Reason</label>
                            <textarea
                                className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none h-24 resize-none"
                                placeholder="Briefly describe the reason..."
                                value={formData.reason}
                                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                        >
                            Submit Request
                        </button>
                    </form>
                </div>

                {/* Requests List */}
                <div className="lg:col-span-2 bg-card p-6 rounded-xl border border-border">
                    <h2 className="text-lg font-semibold mb-6 flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        {isManagerMode ? 'Pending Approvals' : 'My Requests'}
                    </h2>

                    <div className="space-y-4">
                        {requests.length === 0 && (
                            <p className="text-muted-foreground text-center py-8">No requests found.</p>
                        )}

                        {requests.map((req) => (
                            <div key={req.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors">
                                <div className="space-y-1 mb-4 md:mb-0">
                                    <div className="flex items-center space-x-2">
                                        <span className="font-semibold">{req.type}</span>
                                        <span className={`text-xs px-2 py-1 rounded-full border ${req.status === 'Approved' ? 'bg-green-500/10 border-green-500/20 text-green-500' :
                                            req.status === 'Rejected' ? 'bg-red-500/10 border-red-500/20 text-red-500' :
                                                'bg-yellow-500/10 border-yellow-500/20 text-yellow-500'
                                            }`}>
                                            {req.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {req.startDate} to {req.endDate} • {req.reason}
                                    </p>
                                    {isManagerMode && <p className="text-xs font-mono text-muted-foreground">Employee: {req.name}</p>}
                                </div>

                                {isManagerMode && req.status === 'Pending' ? (
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => handleApproval(req.id, 'Approved')}
                                            className="flex items-center px-3 py-1.5 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500/20 transition-colors text-sm font-medium"
                                        >
                                            <CheckCircle2 className="w-4 h-4 mr-1.5" /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleApproval(req.id, 'Rejected')}
                                            className="flex items-center px-3 py-1.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors text-sm font-medium"
                                        >
                                            <XCircle className="w-4 h-4 mr-1.5" /> Reject
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center text-muted-foreground text-sm">
                                        {req.status === 'Pending' && <Clock className="w-4 h-4 mr-2" />}
                                        <span>
                                            {req.status === 'Pending' ? 'Awaiting Approval' :
                                                req.status === 'Approved' ? 'Request Approved' : 'Request Rejected'}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
