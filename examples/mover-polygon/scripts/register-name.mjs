#!/usr/bin/env node
// Register a Xaya name (p/ namespace) on Polygon.
//
// Usage:
//   PRIVATE_KEY=0x... node register-name.mjs <name>
//
// Registration costs WCHI (currently a flat 1 WCHI), paid by approving the
// XayaAccounts contract to spend it.  The wallet also needs a little POL
// for gas.  The name is minted to your wallet as an ERC-721 token.

import { createWalletClient, createPublicClient, http, formatUnits } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { polygon } from 'viem/chains';

const XAYA_ACCOUNTS = '0x8C12253F71091b9582908C8a44F78870Ec6F304F';
const POLYGON_RPC = process.env.POLYGON_RPC ?? 'https://polygon-node.xaya.io';

const accountsAbi = [
  { name: 'register', type: 'function', stateMutability: 'payable',
    inputs: [{ name: 'ns', type: 'string' }, { name: 'name', type: 'string' }],
    outputs: [{ type: 'uint256' }] },
  { name: 'exists', type: 'function', stateMutability: 'view',
    inputs: [{ name: 'ns', type: 'string' }, { name: 'name', type: 'string' }],
    outputs: [{ type: 'bool' }] },
  { name: 'policy', type: 'function', stateMutability: 'view',
    inputs: [], outputs: [{ type: 'address' }] },
  { name: 'wchiToken', type: 'function', stateMutability: 'view',
    inputs: [], outputs: [{ type: 'address' }] },
];

const erc20Abi = [
  { name: 'balanceOf', type: 'function', stateMutability: 'view',
    inputs: [{ name: 'o', type: 'address' }], outputs: [{ type: 'uint256' }] },
  { name: 'allowance', type: 'function', stateMutability: 'view',
    inputs: [{ name: 'o', type: 'address' }, { name: 's', type: 'address' }],
    outputs: [{ type: 'uint256' }] },
  { name: 'approve', type: 'function', stateMutability: 'nonpayable',
    inputs: [{ name: 's', type: 'address' }, { name: 'a', type: 'uint256' }],
    outputs: [{ type: 'bool' }] },
];

const policyAbi = [
  { name: 'checkRegistration', type: 'function', stateMutability: 'view',
    inputs: [{ name: 'ns', type: 'string' }, { name: 'name', type: 'string' }],
    outputs: [{ type: 'uint256' }] },
];

const [name] = process.argv.slice(2);
if (!process.env.PRIVATE_KEY || !name) {
  console.error('Usage: PRIVATE_KEY=0x... node register-name.mjs <name>');
  process.exit(1);
}

const account = privateKeyToAccount(process.env.PRIVATE_KEY);
const wallet = createWalletClient({ account, chain: polygon, transport: http(POLYGON_RPC) });
const client = createPublicClient({ chain: polygon, transport: http(POLYGON_RPC) });

const read = (address, abi, functionName, args = []) =>
  client.readContract({ address, abi, functionName, args });

if (await read(XAYA_ACCOUNTS, accountsAbi, 'exists', ['p', name])) {
  console.error(`p/${name} is already taken.`);
  process.exit(1);
}

const policy = await read(XAYA_ACCOUNTS, accountsAbi, 'policy');
const wchi = await read(XAYA_ACCOUNTS, accountsAbi, 'wchiToken');
const fee = await read(policy, policyAbi, 'checkRegistration', ['p', name]);
console.log(`Registration fee for p/${name}: ${formatUnits(fee, 8)} WCHI`);

const balance = await read(wchi, erc20Abi, 'balanceOf', [account.address]);
if (balance < fee) {
  console.error(`Insufficient WCHI: have ${formatUnits(balance, 8)}, need ${formatUnits(fee, 8)}`);
  process.exit(1);
}

const allowance = await read(wchi, erc20Abi, 'allowance', [account.address, XAYA_ACCOUNTS]);
if (allowance < fee) {
  console.log('Approving WCHI...');
  const approveHash = await wallet.writeContract({
    address: wchi, abi: erc20Abi, functionName: 'approve', args: [XAYA_ACCOUNTS, fee],
  });
  await client.waitForTransactionReceipt({ hash: approveHash });
}

console.log(`Registering p/${name}...`);
const hash = await wallet.writeContract({
  address: XAYA_ACCOUNTS, abi: accountsAbi, functionName: 'register', args: ['p', name],
});
const receipt = await client.waitForTransactionReceipt({ hash });
console.log(`Registered p/${name} in block ${receipt.blockNumber} (status: ${receipt.status})`);
