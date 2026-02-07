import React, { useState } from 'react';
import { Calendar, UserCheck, Plus, Clock, Briefcase, Trash2 } from 'lucide-react';

const initialShifts = [
    { id: 1, employee: 'Alice Smith', date: '2023-10-27', startTime: '09:00', endTime: '17:00', task: 'Assembly Line A', status: 'Assigned' },
    { id: 2, employee: 'Bob Jones', date: '2023-10-27', startTime: '13:00', endTime: '21:00', task: 'Quality Control', status: 'Assigned' },
];

export default function WorkSchedule() {
    const [shifts, setShifts] = useState(initialShifts);
    const [isManagerMode, setIsManagerMode] = useState(false);
    const [formData, setFormData] = useState({
        employee: '',
        date: '',
        startTime: '',
        endTime: '',
        task: ''
    });

    const handleAssign = (e) => {
        e.preventDefault();
        const newShift = {
            id: shifts.length + 1,
            ...formData,
            status: 'Assigned'
        };
        setShifts([...shifts, newShift]); // Add to top or bottom? Let's add to bottom.
        setFormData({ employee: '', date: '', startTime: '', endTime: '', task: '' });
    };

    const handleDelete = (id) => {
        setShifts(shifts.filter(s => s.id !== id));
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Work Scheduling</h1>
                    <p className="text-muted-foreground">Manage and view assigned work slots</p>
                </div>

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
                {/* Assignment Form (Only visible in Manager Mode) */}
                {isManagerMode && (
                    <div className="lg:col-span-1 bg-card p-6 rounded-xl border border-border h-fit">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Plus className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-semibold">Assign New Slot</h2>
                        </div>

                        <form onSubmit={handleAssign} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Employee Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                    placeholder="e.g. John Doe"
                                    value={formData.employee}
                                    onChange={(e) => setFormData({ ...formData, employee: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Date</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Start Time</label>
                                    <input
                                        type="time"
                                        required
                                        className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                        value={formData.startTime}
                                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">End Time</label>
                                    <input
                                        type="time"
                                        required
                                        className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                        value={formData.endTime}
                                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Task / Role</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                                    placeholder="e.g. Assembly Line"
                                    value={formData.task}
                                    onChange={(e) => setFormData({ ...formData, task: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                            >
                                Assign Slot
                            </button>
                        </form>
                    </div>
                )}

                {/* Schedule List */}
                <div className={`${isManagerMode ? 'lg:col-span-2' : 'lg:col-span-3'} bg-card p-6 rounded-xl border border-border`}>
                    <h2 className="text-lg font-semibold mb-6 flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        Upcoming Schedule
                    </h2>

                    <div className="space-y-4">
                        {shifts.length === 0 && (
                            <p className="text-muted-foreground text-center py-8">No work slots scheduled.</p>
                        )}

                        {shifts.map((shift) => (
                            <div key={shift.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors">
                                <div className="space-y-2 mb-4 md:mb-0">
                                    <div className="flex items-center space-x-3">
                                        <div className="font-semibold text-lg">{shift.employee}</div>
                                        <span className="text-xs px-2 py-1 bg-blue-500/10 text-blue-500 rounded-full border border-blue-500/20">
                                            {shift.status}
                                        </span>
                                    </div>

                                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                        <div className="flex items-center">
                                            <Calendar className="w-4 h-4 mr-1.5" />
                                            {shift.date}
                                        </div>
                                        <div className="flex items-center">
                                            <Clock className="w-4 h-4 mr-1.5" />
                                            {shift.startTime} - {shift.endTime}
                                        </div>
                                    </div>

                                    <div className="flex items-center text-sm font-medium text-foreground/80">
                                        <Briefcase className="w-4 h-4 mr-1.5" />
                                        {shift.task}
                                    </div>
                                </div>

                                {isManagerMode && (
                                    <button
                                        onClick={() => handleDelete(shift.id)}
                                        className="self-end md:self-center p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                        title="Remove Slot"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
