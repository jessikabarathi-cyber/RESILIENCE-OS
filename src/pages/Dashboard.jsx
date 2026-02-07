import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, Box, Truck, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
    { name: '08:00', efficiency: 92, risk: 12 },
    { name: '09:00', efficiency: 94, risk: 10 },
    { name: '10:00', efficiency: 88, risk: 25 },
    { name: '11:00', efficiency: 95, risk: 8 },
    { name: '12:00', efficiency: 91, risk: 15 },
    { name: '13:00', efficiency: 96, risk: 5 },
    { name: '14:00', efficiency: 97, risk: 4 },
    { name: '15:00', efficiency: 93, risk: 9 },
    { name: '16:00', efficiency: 89, risk: 18 },
    { name: '17:00', efficiency: 98, risk: 3 },
];

const nodes = [
    { id: 1, name: "Supplier Alpha", location: "Berlin, DE", status: "Operational", type: "Supplier", health: 98 },
    { id: 2, name: "Transit Hub B", location: "Paris, FR", status: "Delayed", type: "Logistics", health: 75 },
    { id: 3, name: "Factory Prime", location: "London, UK", status: "Operational", type: "Factory", health: 95 },
    { id: 4, name: "Warehouse East", location: "Warsaw, PL", status: "Critical", type: "Storage", health: 45 },
    { id: 5, name: "Distributor West", location: "Lisbon, PT", status: "Operational", type: "Logistics", health: 92 },
    { id: 6, name: "Supplier Beta", location: "Munich, DE", status: "Operational", type: "Supplier", health: 99 },
];

function StatCard({ title, value, change, icon: Icon, trend }) {
    return (
        <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">{title}</p>
                    <h3 className="text-2xl font-bold mt-2">{value}</h3>
                </div>
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Icon className="w-5 h-5" />
                </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
                <span className={trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                    {change}
                </span>
                <span className="text-muted-foreground ml-2">vs last hour</span>
            </div>
        </div>
    );
}

export default function Dashboard() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Overall Resilience"
                    value="94.2%"
                    change="+1.2%"
                    trend="up"
                    icon={Activity}
                />
                <StatCard
                    title="Active Disruptions"
                    value="2"
                    change="+1"
                    trend="down"
                    icon={AlertTriangle}
                />
                <StatCard
                    title="Active Nodes"
                    value="14/15"
                    change="-1"
                    trend="down"
                    icon={Box}
                />
                <StatCard
                    title="Logistics Flow"
                    value="850 t/h"
                    change="+5%"
                    trend="up"
                    icon={Truck}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-card p-6 rounded-xl border border-border">
                    <h3 className="text-lg font-semibold mb-6">Resilience & Risk Trends</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockData}>
                                <defs>
                                    <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                                <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} />
                                <YAxis stroke="#6b7280" tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }}
                                    itemStyle={{ color: '#e5e7eb' }}
                                />
                                <Area type="monotone" dataKey="efficiency" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorEff)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                    <h3 className="text-lg font-semibold mb-6">Network Health</h3>
                    <div className="space-y-4">
                        {nodes.map((node) => (
                            <div key={node.id} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-2 h-2 rounded-full ${node.status === 'Operational' ? 'bg-green-500' :
                                        node.status === 'Delayed' ? 'bg-yellow-500' : 'bg-red-500'
                                        }`} />
                                    <div>
                                        <p className="font-medium text-sm">{node.name}</p>
                                        <p className="text-xs text-muted-foreground">{node.type} • {node.location}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`text-sm font-bold ${node.health > 90 ? 'text-green-500' :
                                        node.health > 70 ? 'text-yellow-500' : 'text-red-500'
                                        }`}>
                                        {node.health}%
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        View Full Topology
                    </button>
                </div>
            </div>
        </div>
    );
}
