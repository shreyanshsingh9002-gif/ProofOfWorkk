# Decentralized File Verification (Sepolia)

This project verifies file integrity using SHA-256 hashes stored on Ethereum Sepolia.

## Architecture

- web: Next.js frontend for hashing, storing, and verifying

## Smart Contract Features

- Registers a hash once with owner and block timestamp
- Verifies whether a hash exists
- Returns owner and timestamp proof

## 1) Use Existing Remix Deployment (Recommended)

If your contract is already deployed from Remix, set the frontend env to that address and run the app.

Deployed Sepolia address currently used:

- 0x2527169F63E7bC64aDA916cD2084D4363eEE5316

Frontend setup:

```bash
cd web
npm install
cp .env.local.example .env.local
```

Start app:

```bash
npm run dev
```

Open http://localhost:3000.

If you deploy a new contract later, update `NEXT_PUBLIC_FILE_VERIFIER_ADDRESS` in `web/.env.local`.

## User Flow

1. Connect MetaMask on Sepolia
2. Upload any file
3. Generate SHA-256 hash in browser
4. Store hash on-chain
5. Re-upload same file and verify

If the same hash exists on-chain, the file is verified as original.

## Optional AI Twist Included

Frontend includes a basic file-type classifier that tags likely:

- certificate documents
- legal PDFs
- images
- text/word docs

You can later replace this with OCR or document-fraud APIs.
