import { Vote, Shield, Zap, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-slate-950/50 backdrop-blur-xl border-b border-white/10 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">Z</span>
                        </div>
                        <span className="text-xl font-bold">zVote</span>
                    </div>
                    <Link
                        to="/app/proposals"
                        className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                        Launch App
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Private Voting<br />on Aleo Blockchain
                    </h1>
                    <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
                        Cast votes privately with zero-knowledge proofs. Your choice remains secret while results stay transparent.
                    </p>
                    <Link
                        to="/app/proposals"
                        className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
                    >
                        Start Voting
                    </Link>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<Vote className="w-8 h-8" />}
                            title="Private Voting"
                            description="Your vote is encrypted and never revealed"
                        />
                        <FeatureCard
                            icon={<Shield className="w-8 h-8" />}
                            title="Zero-Knowledge Proofs"
                            description="Cryptographic privacy guaranteed by ZK-SNARKs"
                        />
                        <FeatureCard
                            icon={<Lock className="w-8 h-8" />}
                            title="Bribe-Resistant"
                            description="No way to prove how you voted"
                        />
                        <FeatureCard
                            icon={<Zap className="w-8 h-8" />}
                            title="Fast & Secure"
                            description="Powered by Aleo blockchain"
                        />
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-6 bg-slate-900/50">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
                    <div className="space-y-8">
                        <Step number="1" title="Connect Wallet" description="Connect your Leo Wallet to get started" />
                        <Step number="2" title="Browse Proposals" description="View active governance proposals" />
                        <Step number="3" title="Cast Vote" description="Vote privately with zero-knowledge proofs" />
                        <Step number="4" title="Results" description="See aggregated results without revealing individual votes" />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Vote Privately?</h2>
                    <p className="text-xl text-slate-300 mb-8">
                        Join the future of private,secure governance on Aleo
                    </p>
                    <Link
                        to="/app/proposals"
                        className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
                    >
                        Launch zVote
                    </Link>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-4 text-blue-400">
                {icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-slate-400">{description}</p>
        </div>
    );
}

function Step({ number, title, description }: { number: string; title: string; description: string }) {
    return (
        <div className="flex gap-6 items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                {number}
            </div>
            <div>
                <h3 className="text-2xl font-semibold mb-2">{title}</h3>
                <p className="text-slate-400">{description}</p>
            </div>
        </div>
    );
}
