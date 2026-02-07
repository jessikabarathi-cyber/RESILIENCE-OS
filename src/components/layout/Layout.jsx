import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import SmartAssistant from '../SmartAssistant';

export function Layout({ children }) {
    return (
        <div className="flex h-screen bg-background overflow-hidden text-foreground">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-auto p-6 relative">
                    {children}
                    <SmartAssistant />
                </main>
            </div>
        </div>
    );
}
