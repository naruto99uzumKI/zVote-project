# zVote Project - Baseline Context & Knowledge Base

**Last Updated:** 2026-01-29  
**Repository:** https://github.com/naruto99uzumKI/zVote-project.git  
**Project Location:** `c:\Users\Brijesh yadav\zVote-project`

---

## Project Overview

**zVote** is a privacy-preserving voting system built on Aleo blockchain for the **Aleo Buildathon**.

**Key Features:**
- Private voting using zero-knowledge proofs
- Leo Wallet integration
- Two-step voting: mint voting power → cast vote
- Protocol: `zvote_protocol_v15.aleo`

---

## Critical Learnings & Decisions

### 1. Leo Wallet Integration - CORRECT API

**❌ What DIDN'T Work:**
- `Transaction.createTransaction()` from `@demox-labs/aleo-wallet-adapter-base`
- `provider.execute()`
- `provider.requestTransaction()` with plain objects
- `window.aleo.requestTransaction()`
- Network auto-retry logic
- Hardcoded network values

**✅ What WORKS - Official Leo Wallet API:**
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

**Key Rules:**
1. Use `wallet.requestExecution()` - NOT `provider.requestTransaction()`
2. Get wallet instance via `window.aleo.connect()`
3. NO network parameters in transaction object
4. NO wallet adapter packages needed
5. Inputs MUST be typed strings: `"1field"`, `"1u64"`, `"2u8"`

---

### 2. Network Handling

**Decision:** Let wallet handle network selection completely.

**Why:**
- Wallet already knows its network (mainnet/testnet)
- Passing network in transaction causes `INVALID_PARAMS` errors
- Different wallet versions report network differently
- Network mismatch errors happened when we tried to specify network

**Implementation:**
- NO network parameter in `wallet.requestExecution()`
- NO reading `provider.network`
- Wallet automatically uses its connected network

---

### 3. Error Resolutions

#### Error: `INVALID_PARAMS`
**Causes:**
- Using `Transaction.createTransaction()` format
- Passing network in transaction object
- Using `provider.requestTransaction()` instead of `wallet.requestExecution()`

**Solution:** Use correct `wallet.requestExecution()` API

#### Error: `NOT_GRANTED` (Record Fetching)
**Cause:** User hasn't approved record access permission

**Solution:** User must approve in Leo Wallet when prompted

#### Error: Network Mismatch
**Cause:** Trying to force network instead of using wallet's network

**Solution:** Remove all network parameters, let wallet handle it

#### Error: `AleoWalletError`
**Cause:** Generic error when wallet API is used incorrectly

**Solution:** Follow official `wallet.requestExecution()` pattern

---

### 4. Simulation Mode (REMOVED in Fresh Project)

**Old Approach:**
- Had simulation mode fallback for testing
- Returned mock transaction IDs when wallet failed

**New Approach (Current):**
- NO simulation mode
- ONLY real wallet transactions
- If program not deployed, transactions will fail (expected behavior)

**Why Removed:**
- Need to test real wallet integration
- Simulation hides real issues
- Production must use real transactions anyway

---

## Project Structure

### Repository: `zVote-project/`
```
zVote-project/
├── frontend/
│   ├── src/
│   │   ├── lib/
│   │   │   └── aleo.ts          ← CORRECT wallet API
│   │   ├── App.tsx               ← Main voting UI
│   │   ├── main.tsx
│   │   ├── index.css
│   │   └── vite-env.d.ts
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── index.html
├── protocol/
│   ├── main.leo                  ← zvote_protocol_v15.aleo
│   └── program.json
├── docs/
│   └── IMPLEMENTATION.md
├── README.md
└── .gitignore
```

---

## Core Implementation Files

### `frontend/src/lib/aleo.ts` (CRITICAL)

**Purpose:** Wallet integration using CORRECT Leo Wallet API

**Key Functions:**

#### `connectWallet()`
```typescript
const result = await window.aleo.connect();
const address = result.address || result;
return address;
```

#### `executeTransaction()`
```typescript
const wallet = await window.aleo.connect();
const txId = await wallet.requestExecution({
  program: programId,
  functionName: functionName,
  inputs: inputs,  // ["1field", "1u64"]
  fee: fee
});
```

#### `mintVotingPower(proposalId, weight)`
- Formats: `"1field"`, `"1u64"`
- Calls: `zvote_protocol_v15.aleo/mint_voting_power`

#### `castVote(proposalId, optionId, votingPowerRecord)`
- Formats: `"2u8"` for option
- Calls: `zvote_protocol_v15.aleo/cast_vote`

---

### `frontend/src/App.tsx`

**Purpose:** Main voting interface

**Features:**
- Wallet connection button
- Voting options display
- One-click voting (mints voting power)
- Status messages
- Clean, production-ready UI

---

### `protocol/main.leo`

**Purpose:** Aleo smart contract for voting

**Key Functions:**
1. `create_public_proposal` - Create voting proposal
2. `mint_voting_power` - Issue voting power to user
3. `cast_vote` - Cast private vote

**Important:**
- Must be deployed to Aleo network before transactions work
- Program ID: `zvote_protocol_v15.aleo`

---

## Dependencies

### Frontend (Minimal)
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "lucide-react": "^0.344.0"
}
```

**Removed:**
- All `@demox-labs/aleo-wallet-adapter-*` packages
- `@provablehq/sdk`
- Complex state management libraries

**Why:** Direct `window.aleo` API is simpler and works better

---

## Testing Checklist

### Before Deployment:
- [ ] Install dependencies: `npm install`
- [ ] Run dev server: `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Install Leo Wallet extension
- [ ] Connect wallet in app
- [ ] Click "Cast Private Vote"
- [ ] **Verify:** Leo Wallet popup appears
- [ ] Approve transaction in wallet
- [ ] **Verify:** Transaction hash returned
- [ ] Check console for errors

### Expected Behavior:
1. Wallet connection succeeds → Shows wallet address
2. Click vote → Leo Wallet popup appears
3. Approve → Transaction hash returned
4. Status shows: "✅ Vote submitted! TX: at1..."

### Known Issues:
- If program not deployed: Transaction will fail (expected)
- If wrong network: Transaction will fail (expected)
- Must approve record permission in wallet when prompted

---

## Deployment Steps

### 1. Deploy Protocol
```bash
cd protocol
leo deploy --network mainnet
```

### 2. Build Frontend
```bash
cd frontend
npm run build
```

### 3. Deploy Frontend
- Upload `dist/` folder to Vercel/Netlify
- Set environment variables if needed
- Test production build

### 4. Push to GitHub
```bash
git add .
git commit -m "Production-ready zVote"
git push origin main
```

---

## Environment & Configuration

**User Details:**
- Wallet: `0xfcc8026DD881F6F98A8A5064F4Bc5185872E48b9`
- Project Location: `c:\Users\Brijesh yadav\zVote-project`
- Old Project: `c:\Users\Brijesh yadav\Zvote aliyo` (deprecated)

**Development:**
- Node.js version: 18+
- Package manager: npm
- Dev server port: 3000
- Vite for bundling

---

## Future Work Considerations

### If Adding Features:
1. Always use `wallet.requestExecution()` for transactions
2. NO wallet adapter packages
3. Let wallet handle network selection
4. Keep dependencies minimal
5. Test in real browser with Leo Wallet

### If Errors Occur:
1. Check console for exact error
2. Verify wallet connection
3. Confirm program is deployed
4. Check input formatting (typed strings)
5. Verify Leo Wallet installed and unlocked

### If Modifying Wallet Integration:
**DON'T:**
- Add wallet adapter packages
- Try to manage network manually
- Use experimental APIs
- Add simulation mode

**DO:**
- Follow official Leo Wallet docs
- Test with real wallet
- Keep API calls simple
- Handle errors gracefully

---

## References

**Official Documentation:**
- Leo Language: https://developer.aleo.org/leo
- Leo Wallet: https://leo.app
- Aleo Explorer: https://explorer.aleo.org

**Working Examples:**
- ZeroAudit (reference for wallet integration patterns)
- AXIS (reference for network handling)

---

## Success Metrics

**Project is ready when:**
- ✅ `npm run dev` starts without errors
- ✅ Wallet connects successfully
- ✅ Leo Wallet popup appears on vote
- ✅ Transaction hash returned
- ✅ No console errors
- ✅ Clean code, no TODOs
- ✅ README complete
- ✅ Can deploy to production

---

**This document is the single source of truth for zVote project implementation.**
**All future work should reference and maintain this baseline.**
