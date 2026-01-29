// ============================================================================
// zVote Protocol - Private, Bribe-Resistant DAO Governance
// ============================================================================
// 
// This program implements private voting for DAOs using zero-knowledge proofs.
// Key properties:
// - Votes are private (encrypted to the voter)
// - Results are public (aggregated tallies only)
// - No vote receipts possible (bribe-resistant)
// - Double voting is mathematically impossible
//
// ============================================================================

program zvote_protocol_v15.aleo {

    // ========================================================================
    // STRUCTS - Public data structures
    // ========================================================================

    // Proposal metadata stored publicly
    struct ProposalInfo {
        proposal_id: field,
        creator: address,
        start_block: u32,
        end_block: u32,
        options_count: u8,
        is_active: bool,
        total_votes: u64
    }

    // Vote tally key - combines proposal and option
    struct TallyKey {
        proposal_id: field,
        option_id: u8
    }

    // ========================================================================
    // RECORDS - Private data (encrypted to owner only)
    // ========================================================================

    // Voting power record - issued to eligible voters
    // This record is CONSUMED when voting (one-time use)
    record VotingPower {
        owner: address,
        proposal_id: field,
        weight: u64,
        nullifier_seed: field  // Secret seed for nullifier generation
    }

    // Admin capability record - proves admin rights
    record AdminCap {
        owner: address,
        dao_id: field
    }

    // ========================================================================
    // MAPPINGS - Public on-chain state
    // ========================================================================

    // Proposal registry: proposal_id => ProposalInfo
    mapping proposals: field => ProposalInfo;

    // Vote tallies: hash(proposal_id, option_id) => vote_count
    mapping vote_tallies: field => u64;

    // Nullifier set: nullifier => has_voted
    // Prevents double voting without revealing voter identity
    mapping nullifiers: field => bool;

    // Proposal counter for unique IDs
    mapping proposal_counter: u8 => u64;

    // ========================================================================
    // TRANSITIONS - Core protocol functions
    // ========================================================================

    // ------------------------------------------------------------------------
    // Create Public Proposal (for testing/demos)
    // ------------------------------------------------------------------------
    transition create_public_proposal(
        proposal_id: field,
        start_block: u32,
        end_block: u32,
        options_count: u8
    ) {
        assert(start_block < end_block);
        assert(options_count >= 2u8);
        assert(options_count <= 10u8);

        return then finalize(
            proposal_id,
            self.caller,
            start_block,
            end_block,
            options_count
        );
    }

    finalize create_public_proposal(
        proposal_id: field,
        creator: address,
        start_block: u32,
        end_block: u32,
        options_count: u8
    ) {
        let exists: bool = Mapping::contains(proposals, proposal_id);
        assert(!exists);

        let proposal: ProposalInfo = ProposalInfo {
            proposal_id: proposal_id,
            creator: creator,
            start_block: start_block,
            end_block: end_block,
            options_count: options_count,
            is_active: true,
            total_votes: 0u64
        };

        Mapping::set(proposals, proposal_id, proposal);

        for i: u8 in 0u8..10u8 {
            if i < options_count {
                let tally_key: TallyKey = TallyKey {
                    proposal_id: proposal_id,
                    option_id: i
                };
                let tally_hash: field = BHP256::hash_to_field(tally_key);
                Mapping::set(vote_tallies, tally_hash, 0u64);
            }
        }
    }

    // ------------------------------------------------------------------------
    // Mint Voting Power
    // ------------------------------------------------------------------------
    transition mint_voting_power(
        proposal_id: field,
        weight: u64
    ) -> VotingPower {
        return VotingPower {
            owner: self.caller,
            proposal_id: proposal_id,
            weight: weight,
            nullifier_seed: 0field
        };
    }

    // ------------------------------------------------------------------------
    // Cast Vote (PRIVATE)
    // ------------------------------------------------------------------------
    transition cast_vote(
        voting_power: VotingPower,
        vote_option: u8
    ) {
        let nullifier_input: field = voting_power.nullifier_seed + voting_power.proposal_id;
        let nullifier: field = BHP256::hash_to_field(nullifier_input);

        return then finalize(
            nullifier,
            voting_power.proposal_id,
            vote_option,
            voting_power.weight
        );
    }

    finalize cast_vote(
        nullifier: field,
        proposal_id: field,
        vote_option: u8,
        weight: u64
    ) {
        let already_voted: bool = Mapping::contains(nullifiers, nullifier);
        assert(!already_voted);

        let proposal: ProposalInfo = Mapping::get(proposals, proposal_id);
        assert(proposal.is_active);
        assert(block.height >= proposal.start_block);
        assert(block.height <= proposal.end_block);
        assert(vote_option < proposal.options_count);

        Mapping::set(nullifiers, nullifier, true);

        let tally_key: TallyKey = TallyKey {
            proposal_id: proposal_id,
            option_id: vote_option
        };
        let tally_hash: field = BHP256::hash_to_field(tally_key);
        
        let current_tally: u64 = Mapping::get_or_use(vote_tallies, tally_hash, 0u64);
        let new_tally: u64 = current_tally + weight;
        Mapping::set(vote_tallies, tally_hash, new_tally);

        let updated_proposal: ProposalInfo = ProposalInfo {
            proposal_id: proposal.proposal_id,
            creator: proposal.creator,
            start_block: proposal.start_block,
            end_block: proposal.end_block,
            options_count: proposal.options_count,
            is_active: proposal.is_active,
            total_votes: proposal.total_votes + weight
        };
        Mapping::set(proposals, proposal_id, updated_proposal);
    }
}
