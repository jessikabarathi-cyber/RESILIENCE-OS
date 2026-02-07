import React from 'react';
import { Heart, Activity, Database, Check, Clock, Users } from 'lucide-react';

const mockTransactions = [
    { id: 'TXN-001', type: 'Shipment', from: 'Supplier Alpha', to: 'Factory Prime', status: 'Verified', timestamp: '10:05 AM', hash: '0x7f...3a9' },
    { id: 'TXN-002', type: 'Quality Check', from: 'Auto-Inspector', to: 'Ledger', status: 'Verified', timestamp: '10:12 AM', hash: '0x8b...2c1' },
    { id: 'TXN-003', type: 'Work Order', from: 'Operator System', to: 'Floor', status: 'Pending', timestamp: '10:15 AM', hash: '0x9c...1d4' },
    { id: 'TXN-004', type: 'Transport', from: 'Factory Prime', to: 'Hub B', status: 'Verified', timestamp: '10:30 AM', hash: '0x1a...5b2' },
    { id: 'TXN-005', type: 'Maintenance', from: 'Robot Arm 4', to: 'Log', status: 'Verified', timestamp: '10:45 AM', hash: '0x3d...8e9' },
    { id: 'TXN-006', type: 'Safety Alert', from: 'Sensor Net', to: 'Supervisor', status: 'Verified', timestamp: '10:48 AM', hash: '0x4f...1a0' },
];

const operatorMetrics = [
    { name: 'Shift Fatigue', value: 12, max: 100, unit: '%', status: 'Good' },
    { name: 'Cognitive Load', value: 45, max: 100, unit: '%', status: 'Normal' },
    { name: 'Environment Safety', value: 99, max: 100, unit: '%', status: 'Excellent' },
    { name: 'Stress Level', value: 28, max: 100, unit: '%', status: 'Good' },
];

const mockEmployees = [
    { id: 'EMP-001', name: 'Sarah Connor', role: 'Assembly Lead', status: 'Active', heartRate: 72, wellness: '98%' },
    { id: 'EMP-002', name: 'John Doe', role: 'Logistics', status: 'Break', heartRate: 68, wellness: '95%' },
    { id: 'EMP-003', name: 'Mike Ross', role: 'Quality Control', status: 'Active', heartRate: 75, wellness: '92%' },
    { id: 'EMP-004', name: 'Rachel Zane', role: 'Procurement', status: 'Offline', heartRate: '-', wellness: '-' },
    { id: 'EMP-005', name: 'Harvey Specter', role: 'Supervisor', status: 'Active', heartRate: 70, wellness: '99%' },
];

export default function Industry() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Human-Centric Metrics */}
                <div className="bg-card p-6 rounded-xl border border-border">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="p-2 bg-pink-500/10 rounded-lg text-pink-500">
                            <Heart className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Human-Centric Monitoring</h2>
                            <p className="text-sm text-muted-foreground">Real-time operator wellbeing & safety</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {operatorMetrics.map((metric) => (
                            <div key={metric.name}>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm font-medium">{metric.name}</span>
                                    <span className={`text-sm font-bold ${metric.status === 'Good' || metric.status === 'Excellent' ? 'text-green-500' : 'text-yellow-500'
                                        }`}>
                                        {metric.value}{metric.unit}
                                    </span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${metric.value < 30 ? 'bg-green-500' :
                                            metric.value < 70 ? 'bg-blue-500' : 'bg-red-500'
                                            }`}
                                        style={{ width: `${metric.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
                        <h4 className="font-semibold text-sm mb-2">AI Recommendation</h4>
                        <p className="text-sm text-muted-foreground">
                            Operator fatigue levels are optimal. Recommend scheduling standard break in 45 minutes to maintain cognitive performance peak.
                        </p>
                    </div>
                </div>

                {/* Transaction Ledger */}
                <div className="bg-card p-6 rounded-xl border border-border">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                            <Database className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Immutable Ledger</h2>
                            <p className="text-sm text-muted-foreground">Supply chain transaction history</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {mockTransactions.map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                                <div className="flex items-center space-x-3">
                                    <div className={`p-1.5 rounded-full ${tx.status === 'Verified' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                                        }`}>
                                        {tx.status === 'Verified' ? <Check className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">{tx.type}</p>
                                        <p className="text-xs text-muted-foreground font-mono">{tx.id}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-muted-foreground">{tx.timestamp}</p>
                                    <p className="text-[10px] text-muted-foreground font-mono">{tx.hash}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                        View All Transactions
                    </button>
                </div>
            </div>

            {/* Employee Real-time Status */}
            <div className="bg-card p-6 rounded-xl border border-border">
                <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">Employee Real-time Status</h2>
                        <p className="text-sm text-muted-foreground">Live biometrics and connectivity</p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border">
                                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Employee</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Role</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Heart Rate</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Wellness Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockEmployees.map((emp) => (
                                <tr key={emp.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                                    <td className="py-3 px-4">
                                        <div className="font-medium">{emp.name}</div>
                                        <div className="text-xs text-muted-foreground">{emp.id}</div>
                                    </td>
                                    <td className="py-3 px-4 text-sm">{emp.role}</td>
                                    <td className="py-3 px-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${emp.status === 'Active' ? 'bg-green-500/10 text-green-500' :
                                            emp.status === 'Break' ? 'bg-yellow-500/10 text-yellow-500' :
                                                'bg-gray-500/10 text-gray-500'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${emp.status === 'Active' ? 'bg-green-500 animate-pulse' :
                                                emp.status === 'Break' ? 'bg-yellow-500' :
                                                    'bg-gray-500'
                                                }`} />
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm font-mono">
                                        {emp.heartRate !== '-' ? (
                                            <span className="flex items-center text-red-400">
                                                <Activity className="w-3 h-3 mr-1" /> {emp.heartRate} bpm
                                            </span>
                                        ) : (
                                            <span className="text-muted-foreground">-</span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4 text-sm font-mono text-green-500 font-bold">
                                        {emp.wellness}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
