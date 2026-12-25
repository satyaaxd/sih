// Blockchain helper utilities and hash generators

export const generateTxHash = () => {
  const chars = "0123456789abcdef";
  let hash = "0x";
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
};

export const createBlockchainTx = ({ event, entity, from, to, category = "General" }) => {
  const txHash = generateTxHash();
  const shortHash = `${txHash.slice(0, 6)}...${txHash.slice(-4)}`;
  const blockNumber = 4891024 + Math.floor(Math.random() * 50);
  const gasUsed = `${(21000 + Math.floor(Math.random() * 80000)).toLocaleString()} Gwei`;

  return {
    txHash,
    shortHash,
    blockNumber,
    event,
    entity,
    from: from || "0x976EA74026E726554dB657fA54763abd0C3a0aa9",
    to: to || "0x3F91A39b695C6Cd28A613768bF2450c26f634fA5",
    timestamp: "Just now",
    rawTimestamp: new Date().toISOString(),
    status: "Confirmed",
    gasUsed,
    category
  };
};
