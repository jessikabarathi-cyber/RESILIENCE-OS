import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Settings, Activity, Shield, CalendarCheck, Clock, Bot } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
    { icon: Bot, label: 'Smart Assistant', to: '/assistant' },
    { icon: Activity, label: 'Simulation', to: '/simulation' },
    { icon: Users, label: 'Industry 5.0', to: '/industry' },
    { icon: CalendarCheck, label: 'Leave', to: '/leave' },
    { icon: Clock, label: 'Schedule', to: '/schedule' },
    { icon: Settings, label: 'Settings', to: '/settings' },
];

export function Sidebar() {
    return (
        <aside className="w-64 bg-card border-r border-border flex flex-col">
            <div className="h-16 flex items-center px-6 border-b border-border">
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    ResilienceOS
                </h1>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors group",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-border">
                <div className="bg-primary/5 p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Operator Status</p>
                    <div className="flex items-center mt-2 space-x-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm font-medium">Online (Secure)</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
