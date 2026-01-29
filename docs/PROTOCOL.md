# zVote Protocol Documentation

## Smart Contract Functions

### mint_voting_power
Mint voting power for a specific proposal.

```leo
transition mint_voting_power(
    proposal_id: field,
    weight: u64
) -> VotingPower
```

### cast_vote
Cast a private vote using voting power record.

```leo
transition cast_vote(
    voting_power: VotingPower,
    vote_option: u8
)
```

### create_public_proposal
Create a new governance proposal.

```leo
transition create_public_proposal(
    proposal_id: field,
    start_block: u32,
    end_block: u32,
    options_count: u8
)
```

## Deployment

```bash
cd protocol
leo deploy --network mainnet
```

## Testing

```bash
cd protocol
leo run mint_voting_power 1field 1u64
```
