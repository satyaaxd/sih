# SIH SecureChain

A prototype for employee identity, access requests and asset tracking. The React interface uses a Node API and Solidity contracts on a local Besu network.

- [React frontend](SIH_frountend-main/) contains the screens and contract client.
- [Solidity and Besu workspace](sih-blockchain/) contains the contracts, deployment scripts and tests.
- [Node API](sih-blockchain/backend/) contains server and database code.

## Local setup

Use Node.js, npm and Docker. In `sih-blockchain`, run `npm ci` and use the Besu generation and setup scripts defined in [package.json](sih-blockchain/package.json) to generate local node credentials and start the network. Run `npm run deploy:besu` against your local network, then copy the resulting contract addresses into the [frontend environment configuration](SIH_frountend-main/.env.example).

The frontend snapshot is missing the root Vite `index.html`. Restore that entry file before running `npm ci` and `npm run dev` in the frontend folder. Generate fresh Besu keys and deployment records locally.
