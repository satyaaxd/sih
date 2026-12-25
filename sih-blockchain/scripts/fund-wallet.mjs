import {
  createPublicClient,
  createWalletClient,
  http,
  parseEther,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";

const TARGET = "0xc1783E1EfFD3F99470f453d9f2F3cf3F55d733d8";

const privateKey = process.env.BESU_PRIVATE_KEY;

if (!privateKey) {
  throw new Error("BESU_PRIVATE_KEY is not set");
}

const account = privateKeyToAccount(privateKey);

const transport = http("http://127.0.0.1:8545");

const publicClient = createPublicClient({
  transport,
});

const walletClient = createWalletClient({
  account,
  transport,
});

console.log("Funding from:", account.address);
console.log("Funding:", TARGET);

const before = await publicClient.getBalance({
  address: TARGET,
});

console.log("Balance before:", before.toString());

const hash = await walletClient.sendTransaction({
  to: TARGET,
  value: parseEther("100"),
});

console.log("Transaction:", hash);

await publicClient.waitForTransactionReceipt({
  hash,
});

const after = await publicClient.getBalance({
  address: TARGET,
});

console.log("Balance after:", after.toString());
console.log("✅ Account funded!");
