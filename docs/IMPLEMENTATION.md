# zVote Protocol - Implementation Guide

## Wallet Integration

The frontend uses the OFFICIAL Leo Wallet API:

```typescript
// Connect wallet
const wallet = await window.aleo.connect();

// Execute transaction
const txId = await wallet.requestExecution({
  program: "zvote_protocol_v15.aleo",
  functionName: "mint_voting_power",
  inputs: ["1field", "1u64"],
  fee: 1_000_000
});
```

## Important Notes

1. **NO simulation mode** - Only real wallet transactions
2. **NO experimental APIs** - Following official docs strictly
3. **Clean error handling** - User-friendly error messages
4. **Type safety** - Full TypeScript support

## Testing

Before deploying:
1. Install Leo Wallet extension
2. Connect wallet in the app
3. Click "Cast Private Vote"
4. Leo Wallet popup MUST appear
5. Approve transaction
6. Verify transaction hash is returned

## Deployment

Program must be deployed to Aleo network before transactions will work:

```bash
cd protocol
leo deploy --network mainnet
```
