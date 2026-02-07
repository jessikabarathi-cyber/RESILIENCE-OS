import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

const INITIAL_MESSAGES = [
    { id: 1, sender: 'bot', text: 'Hello! I am your Factory Resilience Assistant. How can I help you today?' }
];

const KNOWLEDGE_BASE = {
    'status': 'System resilience is currently at 94.2%. 14 out of 16 supply chain nodes are fully operational.',
    'alert': 'There are 2 active disruption alerts. Transit Hub B is experiencing delays.',
    'leave': 'You can submit a new leave request in the "Leave" section. You typically have 12 days of sick leave remaining.',
    'schedule': 'Check the "Schedule" tab for your upcoming shifts. Next shift: Tomorrow at 09:00 AM.',
    'hello': 'Hi there! Ready to assist with factory operations.',
    'hi': 'Hello! How can I assist you?',
    'help': 'I can tell you about: status, alerts, leave, or schedule. Just ask!',
};

export default function SmartAssistant() {
    const [isOpen, setIsOpen] = useState(false);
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

        // Add user message
        const userMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate bot response delay
        setTimeout(() => {
            const lowerInput = userMsg.text.toLowerCase();
            let responseText = "I'm not sure about that. Try asking about 'status', 'alerts', or 'schedule'.";

            // Simple keyword matching
            for (const [key, value] of Object.entries(KNOWLEDGE_BASE)) {
                if (lowerInput.includes(key)) {
                    responseText = value;
                    break;
                }
            }

            const botMsg = { id: Date.now() + 1, sender: 'bot', text: responseText };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 h-96 bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-200">
                    {/* Header */}
                    <div className="bg-primary p-4 flex justify-between items-center text-primary-foreground">
                        <div className="flex items-center space-x-2">
                            <Bot className="w-5 h-5" />
                            <span className="font-semibold">Smart Assistant</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-primary-foreground/20 p-1 rounded transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-background/50">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.sender === 'user'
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

                    {/* Input Area */}
                    <form onSubmit={handleSend} className="p-3 border-t border-border bg-card">
                        <div className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 bg-background border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <button
                                type="submit"
                                className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
                                disabled={!input.trim()}
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isOpen ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground'
                    }`}
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
            </button>
        </div>
    );
}
