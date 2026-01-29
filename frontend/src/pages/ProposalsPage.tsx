import { useState } from 'react';
import { mintVotingPower } from '../lib/aleo';
import { useWallet } from '../hooks/useWallet';

const DEMO_PROPOSALS = [
    {
        id: '1field',
        title: 'Treasury Allocation Q1 2026',
        description: 'Decide how to allocate DAO treasury funds for Q1 2026',
        options: ['Development', 'Marketing', 'Community Rewards'],
        tallies: [145000, 98000, 57000],
        endBlock: 1350000,
        isActive: true,
    },
];

export default function ProposalsPage() {
    const { address, connect } = useWallet();
    const [voteStatus, setVoteStatus] = useState('');

    const handleVote = async (proposalId: string, option: number) => {
        if (!address) {
            await connect();
            return;
        }

        setVoteStatus('Minting voting power...');

        try {
            const result = await mintVotingPower(proposalId, 1);

            if (result.success) {
                setVoteStatus(`✅ Vote submitted! TX: ${result.transactionId}`);
            } else {
                throw new Error(result.error);
            }
        } catch (error: any) {
            setVoteStatus(`❌ ${error.message}`);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Active Proposals</h1>
                <p className="text-slate-400">Vote privately on governance proposals</p>
            </div>

            {voteStatus && (
                <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                    <p className="text-sm">{voteStatus}</p>
                </div>
            )}

            <div className="grid gap-6">
                {DEMO_PROPOSALS.map((proposal) => (
                    <ProposalCard key={proposal.id} proposal={proposal} onVote={handleVote} />
                ))}
            </div>
        </div>
    );
}

function ProposalCard({ proposal, onVote }: any) {
    const total = proposal.tallies.reduce((a: number, b: number) => a + b, 0);

    return (
        <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-2">{proposal.title}</h2>
            <p className="text-slate-400 mb-6">{proposal.description}</p>

            <div className="space-y-4">
                {proposal.options.map((option: string, idx: number) => {
                    const votes = proposal.tallies[idx];
                    const percentage = ((votes / total) * 100).toFixed(1);

                    return (
                        <div key={idx}>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold">{option}</span>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-slate-400">
                                        {votes.toLocaleString()} votes · {percentage}%
                                    </span>
                                    <button
                                        onClick={() => onVote(proposal.id, idx)}
                                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-medium transition-colors"
                                    >
                                        Cast Private Vote
                                    </button>
                                </div>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            <p className="text-sm text-slate-500 mt-6">Total votes: {total.toLocaleString()}</p>
        </div>
    );
}
