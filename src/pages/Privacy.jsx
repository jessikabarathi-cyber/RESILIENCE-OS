import React from 'react';
import { Shield, Lock, EyeOff, FileKey } from 'lucide-react';

export default function Privacy() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
                <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary mb-4">
                    <Shield className="w-12 h-12" />
                </div>
                <h1 className="text-3xl font-bold">Privacy-Preserving Architecture</h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Our platform employs advanced cryptographic techniques to ensure supply chain transparency without compromising competitive secrets.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-xl border border-border">
                    <div className="flex items-center space-x-3 mb-4">
                        <EyeOff className="w-6 h-6 text-blue-500" />
                        <h3 className="text-lg font-semibold">Local Differential Privacy</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Sensitive data (like exact factory output or inventory levels) is perturbed with statistical noise locally before leaving the source node. This guarantees that individual inputs cannot be reverse-engineered from the aggregate data.
                    </p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                    <div className="flex items-center space-x-3 mb-4">
                        <Lock className="w-6 h-6 text-purple-500" />
                        <h3 className="text-lg font-semibold">Zero-Knowledge Proofs</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Transactions are verified using ZK-SNARKs, allowing parties to prove they have sufficient inventory or valid certifications without revealing the actual quantities or underlying documents.
                    </p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                    <div className="flex items-center space-x-3 mb-4">
                        <FileKey className="w-6 h-6 text-green-500" />
                        <h3 className="text-lg font-semibold">Homomorphic Encryption</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Simulations are run on encrypted data. The platform calculates resilience scores and supply chain risks on ciphertext, yielding encrypted results that can only be decrypted by the authorized stakeholder.
                    </p>
                </div>
            </div>

            <div className="bg-card p-6 rounded-xl border border-border mt-8">
                <h3 className="text-lg font-semibold mb-4">Current Privacy Configuration</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                        <div>
                            <p className="font-medium">Global Privacy Budget (ε)</p>
                            <p className="text-xs text-muted-foreground">Laplace Mechanism</p>
                        </div>
                        <span className="font-mono text-sm bg-primary/10 text-primary px-3 py-1 rounded">1.0</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                        <div>
                            <p className="font-medium">Data Retention Policy</p>
                            <p className="text-xs text-muted-foreground">Encrypted Storage</p>
                        </div>
                        <span className="font-mono text-sm text-green-500">30 Days</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
