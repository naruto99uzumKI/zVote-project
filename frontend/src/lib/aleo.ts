declare global {
    interface Window {
        aleo?: any;
    }
}

export interface TransactionResult {
    success: boolean;
    transactionId?: string;
    error?: string;
}

const PROGRAM_ID = 'zvote_protocol_v15.aleo';

export async function mintVotingPower(
    proposalId: string,
    weight: number = 1
): Promise<TransactionResult> {
    try {
        if (typeof window === 'undefined' || !window.aleo) {
            throw new Error('Leo Wallet not installed');
        }

        const formattedProposalId = proposalId.includes('field') ? proposalId : `${proposalId}field`;
        const formattedWeight = `${weight}u64`;

        console.log('[zVote] Minting voting power...');

        const wallet = await window.aleo.connect();

        const txId = await wallet.requestExecution({
            program: PROGRAM_ID,
            functionName: 'mint_voting_power',
            inputs: [formattedProposalId, formattedWeight],
            fee: 1_000_000,
        });

        console.log('[zVote] ✅ Transaction submitted:', txId);

        return {
            success: true,
            transactionId: txId,
        };
    } catch (error: any) {
        console.error('[zVote] Transaction error:', error);

        if (error?.message?.includes('rejected')) {
            return {
                success: false,
                error: 'Transaction rejected by user',
            };
        }

        return {
            success: false,
            error: error?.message || 'Transaction failed',
        };
    }
}

export async function castVote(
    votingPowerRecord: string,
    voteOption: number
): Promise<TransactionResult> {
    try {
        if (typeof window === 'undefined' || !window.aleo) {
            throw new Error('Leo Wallet not installed');
        }

        const formattedOption = `${voteOption}u8`;

        console.log('[zVote] Casting vote...');

        const wallet = await window.aleo.connect();

        const txId = await wallet.requestExecution({
            program: PROGRAM_ID,
            functionName: 'cast_vote',
            inputs: [votingPowerRecord, formattedOption],
            fee: 1_000_000,
        });

        console.log('[zVote] ✅ Vote cast:', txId);

        return {
            success: true,
            transactionId: txId,
        };
    } catch (error: any) {
        console.error('[zVote] Vote error:', error);

        return {
            success: false,
            error: error?.message || 'Vote failed',
        };
    }
}
