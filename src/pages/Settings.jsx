import React, { useState, useEffect } from 'react';
import { Bell, Monitor, Moon, Save, CheckCircle2 } from 'lucide-react';

export default function Settings() {
    const [darkMode, setDarkMode] = useState(false);
    const [supplyChainAlerts, setSupplyChainAlerts] = useState(true);
    const [operatorWellness, setOperatorWellness] = useState(true);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        // Apply dark mode to document
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const Toggle = ({ checked, onChange }) => (
        <button
            onClick={() => onChange(!checked)}
            className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${checked ? 'bg-primary' : 'bg-muted'}`}
        >
            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${checked ? 'right-1' : 'left-1'}`} />
        </button>
    );

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Platform Settings</h1>

            <div className="space-y-6">
                <div className="bg-card p-6 rounded-xl border border-border">
                    <h2 className="text-lg font-semibold mb-4 flex items-center">
                        <Monitor className="w-5 h-5 mr-2" /> Appearance
                    </h2>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">Dark Mode</p>
                            <p className="text-sm text-muted-foreground">Enable dark theme for the interface</p>
                        </div>
                        <Toggle checked={darkMode} onChange={setDarkMode} />
                    </div>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                    <h2 className="text-lg font-semibold mb-4 flex items-center">
                        <Bell className="w-5 h-5 mr-2" /> Notifications
                    </h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Supply Chain Alerts</p>
                                <p className="text-sm text-muted-foreground">Notify on disruption probability &gt; 50%</p>
                            </div>
                            <Toggle checked={supplyChainAlerts} onChange={setSupplyChainAlerts} />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Operator Wellness</p>
                                <p className="text-sm text-muted-foreground">Notify when fatigue metrics exceed threshold</p>
                            </div>
                            <Toggle checked={operatorWellness} onChange={setOperatorWellness} />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={handleSave}
                        className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                    >
                        {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                        <span>{saved ? 'Saved!' : 'Save Preferences'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
