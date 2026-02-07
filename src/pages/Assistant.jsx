import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Server, Shield, Users, Calendar, Activity, Database, Lock } from 'lucide-react';

const INITIAL_MESSAGES = [
    { id: 1, sender: 'bot', text: 'Authentication Verified. I have full read/write access to all factory modules.' },
    { id: 2, sender: 'bot', text: 'I am ready to assist with Supply Chain, HR, Privacy, and Simulations. command me.' }
];

const KNOWLEDGE_BASE = {
    'status': 'System resilience is currently at 94.2%. 14 out of 16 supply chain nodes are fully operational.',
    'alert': 'There are 2 active disruption alerts. Transit Hub B is experiencing delays.',
    'leave': 'Accessing HR Database... You typically have 12 days of sick leave remaining. Would you like to draft a request?',
    'schedule': 'Querying Scheduler... Your next shift is Tomorrow at 09:00 AM (Assembly Line A).',
    'simulation': 'Simulation Engine is standby. Last run showed $45,000 projected profit with current privacy budget.',
    'privacy': 'Differential Privacy is Active (Epsilon 1.0). Data leakage risk is minimal.',
    'hello': 'Systems Online. How can I facilitate your operations today?',
    'hi': 'Greetings, Admin. All systems are reporting green.',
    'help': 'I have access to: Status, Alerts, HR (Leave/Schedule), Simulation Data, and Privacy Controls.',
};

export default function AssistantPage() {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        setTimeout(() => {
            const lowerInput = userMsg.text.toLowerCase();
            let responseText = "Command not recognized. Please specify a module: Status, HR, Simulation, or Privacy.";

            for (const [key, value] of Object.entries(KNOWLEDGE_BASE)) {
                if (lowerInput.includes(key)) {
                    responseText = value;
                    break;
                }
            }

            const botMsg = { id: Date.now() + 1, sender: 'bot', text: responseText };
            setMessages(prev => [...prev, botMsg]);
        }, 800);
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6">
            {/* Main Chat Interface */}
            <div className="flex-1 flex flex-col bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <Bot className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="font-bold">Core AI Assistant</h2>
                            <p className="text-xs text-muted-foreground flex items-center">
                                <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                                Online • Full System Access Granted
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 p-6 overflow-y-auto space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'bot' && (
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-2 mt-1">
                                    <Bot className="w-4 h-4 text-primary" />
                                </div>
                            )}
                            <div
                                className={`max-w-[70%] px-5 py-3 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user'
                                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                                        : 'bg-muted text-foreground rounded-tl-none'
                                    }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSend} className="p-4 border-t border-border bg-muted/10">
                    <div className="flex items-center space-x-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Execute command or query system..."
                            className="flex-1 bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            autoFocus
                        />
                        <button
                            type="submit"
                            className="p-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/20"
                            disabled={!input.trim()}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </div>

            {/* System Status Sidebar (Visuals only) */}
            <div className="w-72 hidden xl:flex flex-col space-y-4">
                <div className="bg-card p-4 rounded-xl border border-border">
                    <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Connected Modules</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500">
                            <div className="flex items-center space-x-2">
                                <Database className="w-4 h-4" />
                                <span className="text-sm font-medium">Supply Chain</span>
                            </div>
                            <span className="text-xs">Live</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500">
                            <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4" />
                                <span className="text-sm font-medium">HR / People</span>
                            </div>
                            <span className="text-xs">Live</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500">
                            <div className="flex items-center space-x-2">
                                <Activity className="w-4 h-4" />
                                <span className="text-sm font-medium">Simulations</span>
                            </div>
                            <span className="text-xs">Live</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500">
                            <div className="flex items-center space-x-2">
                                <Lock className="w-4 h-4" />
                                <span className="text-sm font-medium">Privacy Core</span>
                            </div>
                            <span className="text-xs">Live</span>
                        </div>
                    </div>
                </div>

                <div className="bg-card p-4 rounded-xl border border-border flex-1">
                    <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">System Log</h3>
                    <div className="space-y-4 font-mono text-xs text-muted-foreground">
                        <div className="flex space-x-2">
                            <span className="text-blue-500">[10:42:01]</span>
                            <span>Syncing node status...</span>
                        </div>
                        <div className="flex space-x-2">
                            <span className="text-blue-500">[10:42:05]</span>
                            <span>Privacy budget checked.</span>
                        </div>
                        <div className="flex space-x-2">
                            <span className="text-blue-500">[10:43:12]</span>
                            <span>HR database updated.</span>
                        </div>
                        <div className="flex space-x-2">
                            <span className="text-green-500">[10:44:00]</span>
                            <span>AI neural link active.</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
