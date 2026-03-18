import { ethers } from "ethers";

export const FILE_VERIFIER_ABI = [
  "function storeFile(bytes32 hash) external",
  "function verifyFile(bytes32 hash) external view returns (bool exists, address owner, uint256 timestamp)",
  "function ownerOf(bytes32 hash) external view returns (address)",
  "function timestampOf(bytes32 hash) external view returns (uint256)",
  "event FileStored(bytes32 indexed hash, address indexed owner, uint256 timestamp)"
];

export const SEPOLIA_CHAIN_ID = 11155111;
export const DEFAULT_FILE_VERIFIER_ADDRESS = "0x2527169F63E7bC64aDA916cD2084D4363eEE5316";

export function getContractAddress() {
  const address = process.env.NEXT_PUBLIC_FILE_VERIFIER_ADDRESS || DEFAULT_FILE_VERIFIER_ADDRESS;
  return address;
}

export async function getEthereumContext({ readOnly = false } = {}) {
  if (!window.ethereum) {
    throw new Error("MetaMask not found. Please install MetaMask.");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();
  if (Number(network.chainId) !== SEPOLIA_CHAIN_ID) {
    throw new Error("Please switch MetaMask to Sepolia network.");
  }

  if (readOnly) {
    const contract = new ethers.Contract(getContractAddress(), FILE_VERIFIER_ABI, provider);
    return { provider, signer: null, contract };
  }

  const signer = await provider.getSigner();
  const contract = new ethers.Contract(getContractAddress(), FILE_VERIFIER_ABI, signer);

  return { provider, signer, contract };
}
