import React, { useState } from 'react';
import { Play, Shield, AlertCircle, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { runSimulation } from '../lib/simulation';

export default function Simulation() {
    const [epsilon, setEpsilon] = useState(1.0);
    const [scenario, setScenario] = useState('supply_disruption');
    const [results, setResults] = useState(null);
    const [financialResults, setFinancialResults] = useState(null);

    const handleRun = () => {
        const data = runSimulation(scenario, epsilon);
        setResults([
            {
                name: 'Efficiency (%)',
                'Raw Data': Math.round(data.raw.efficiency),
                'Privacy-Preserved': Math.round(data.privateData.efficiency)
            },
            {
                name: 'Delivery Time (h)',
                'Raw Data': Math.round(data.raw.deliveryTime),
                'Privacy-Preserved': Math.round(data.privateData.deliveryTime)
            }
        ]);

        // Mock financial data generation
        const baseProfit = scenario === 'demand_spike' ? 45000 :
            scenario === 'supply_disruption' ? 15000 : 25000;

        const baseLoss = scenario === 'demand_spike' ? 5000 :
            scenario === 'supply_disruption' ? 20000 : 12000;

        // Simple Laplace noise mock for financials
        const noise = (Math.random() - 0.5) * 5000 * (1 / epsilon);

        setFinancialResults([
            {
                name: 'Projected Revenue ($)',
                'Raw Data': baseProfit,
                'Privacy-Preserved': Math.round(baseProfit + noise)
            },
            {
                name: 'Est. Loss Risk ($)',
                'Raw Data': baseLoss,
                'Privacy-Preserved': Math.round(baseLoss + noise)
            }
        ]);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Configuration Panel */}
            <div className="bg-card p-6 rounded-xl border border-border space-y-6">
                <div>
                    <h2 className="text-xl font-bold mb-2">Scenario Setup</h2>
                    <p className="text-sm text-muted-foreground">Configure the stress test parameters for the supply chain.</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Disruption Event</label>
                        <select
                            value={scenario}
                            onChange={(e) => setScenario(e.target.value)}
                            className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <option value="supply_disruption">Supplier Failure</option>
                            <option value="demand_spike">Sudden Demand Spike (20%)</option>
                            <option value="transport_strike">Logistics/Transport Strike</option>
                        </select>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-sm font-medium">Privacy Budget (ε)</label>
                            <span className="text-xs px-2 py-1 bg-primary/10 rounded text-primary font-mono">{epsilon}</span>
                        </div>
                        <input
                            type="range"
                            min="0.1"
                            max="5.0"
                            step="0.1"
                            value={epsilon}
                            onChange={(e) => setEpsilon(parseFloat(e.target.value))}
                            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                            Lower ε (Epsilon) provides stronger privacy but less accuracy. Higher ε provides accuracy but risks data leakage.
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleRun}
                    className="w-full flex items-center justify-center space-x-2 bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                    <Play className="w-4 h-4" />
                    <span>Run Simulation</span>
                </button>

                {results && (
                    <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
                        <div className="text-sm">
                            <p className="font-medium text-blue-100">Differential Privacy Active</p>
                            <p className="text-blue-300/80">
                                Results are perturbed using the Laplace mechanism to protect sensitive node capacity data.
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Results View */}
            <div className="lg:col-span-2 space-y-6">

                {/* Operational Metrics */}
                <div className="bg-card p-6 rounded-xl border border-border">
                    <h2 className="text-xl font-bold mb-6">Operational Impact</h2>
                    {results ? (
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={results} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                                    <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} />
                                    <YAxis stroke="#6b7280" tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#1f2937', opacity: 0.4 }}
                                        contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="Raw Data" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="Privacy-Preserved" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="h-[300px] flex flex-col items-center justify-center text-muted-foreground space-y-4">
                            <AlertCircle className="w-12 h-12 opacity-20" />
                            <p>Run a simulation to view operational metrics</p>
                        </div>
                    )}
                </div>

                {/* Financial Metrics */}
                <div className="bg-card p-6 rounded-xl border border-border">
                    <h2 className="text-xl font-bold mb-6 flex items-center">
                        <DollarSign className="w-5 h-5 mr-2 text-green-500" />
                        Financial Impact (Profit & Loss)
                    </h2>
                    {financialResults ? (
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={financialResults} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                                    <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} />
                                    <YAxis stroke="#6b7280" tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#1f2937', opacity: 0.4 }}
                                        contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }}
                                        formatter={(value) => [`$${value.toLocaleString()}`, '']}
                                    />
                                    <Legend />
                                    <Bar dataKey="Raw Data" fill="#10b981" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="Privacy-Preserved" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="h-[300px] flex flex-col items-center justify-center text-muted-foreground space-y-4">
                            <DollarSign className="w-12 h-12 opacity-20" />
                            <p>Run a simulation to view financial projections</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
