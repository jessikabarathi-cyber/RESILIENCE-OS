import React, { useState, useEffect } from 'react';
import { Bell, Search, User, Check, AlertTriangle, Info } from 'lucide-react';

const MOCK_NOTIFICATIONS = [
    { id: 1, type: 'alert', message: 'Supply chain disruption detected in Node B', time: '2m ago' },
    { id: 2, type: 'info', message: 'New efficiency report available', time: '1h ago' },
    { id: 3, type: 'success', message: 'System maintenance completed', time: '3h ago' },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
    const [permission, setPermission] = useState(Notification.permission);

    useEffect(() => {
        // Update local permission state if it changes externally
        if (Notification.permission !== permission) {
            setPermission(Notification.permission);
        }
    }, []);

    const requestPermission = async () => {
        const result = await Notification.requestPermission();
        setPermission(result);
        if (result === 'granted') {
            new Notification("Notifications Enabled", {
                body: "You will now receive alerts from ResilienceOS",
                icon: "/vite.svg"
            });
        }
    };

    const clearNotifications = () => {
        setNotifications([]);
        setIsOpen(false);
    };

    return (
        <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card/50 backdrop-blur z-20 relative">
            <div className="w-96 relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                    type="text"
                    placeholder="Search scenarios, nodes, or alerts..."
                    className="w-full bg-background border border-input rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
            </div>

            <div className="flex items-center space-x-4">
                {/* Notification Bell */}
                <div className="relative">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 relative rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    >
                        <Bell className="w-5 h-5" />
                        {notifications.length > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card" />
                        )}
                    </button>

                    {/* Notification Dropdown */}
                    {isOpen && (
                        <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                            <div className="p-3 border-b border-border flex justify-between items-center bg-muted/30">
                                <h3 className="font-semibold text-sm">Notifications</h3>
                                {notifications.length > 0 && (
                                    <button onClick={clearNotifications} className="text-xs text-primary hover:underline">
                                        Clear all
                                    </button>
                                )}
                            </div>

                            <div className="max-h-80 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-8 text-center text-muted-foreground text-sm">
                                        No new notifications
                                    </div>
                                ) : (
                                    notifications.map((notif) => (
                                        <div key={notif.id} className="p-3 border-b border-border last:border-0 hover:bg-muted/50 transition-colors flex items-start space-x-3">
                                            <div className={`mt-0.5 p-1 rounded-full ${notif.type === 'alert' ? 'bg-red-500/10 text-red-500' :
                                                    notif.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'
                                                }`}>
                                                {notif.type === 'alert' ? <AlertTriangle className="w-3 h-3" /> :
                                                    notif.type === 'success' ? <Check className="w-3 h-3" /> : <Info className="w-3 h-3" />}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium leading-tight mb-1">{notif.message}</p>
                                                <p className="text-xs text-muted-foreground">{notif.time}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Permission Request Footer */}
                            {permission !== 'granted' && (
                                <div className="p-3 bg-muted/30 border-t border-border">
                                    <button
                                        onClick={requestPermission}
                                        className="w-full py-1.5 px-3 bg-primary text-primary-foreground text-xs rounded-lg hover:bg-primary/90 transition-colors font-medium"
                                    >
                                        Enable Browser Notifications
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <button className="flex items-center space-x-2 text-sm font-medium hover:bg-muted p-1.5 rounded-full pr-3 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                        <User className="w-4 h-4" />
                    </div>
                    <span>Admin Operator</span>
                </button>
            </div>
        </header>
    );
}
