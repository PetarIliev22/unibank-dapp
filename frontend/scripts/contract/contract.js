import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";
import data from "../../config/contract.json" with { type: "json" };

export async function getContract(account) {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const network = await provider.getNetwork();

    if (network.chainId !== BigInt(data.chainId)) {throw new Error("Incorrect network.");}

    const signer = await provider.getSigner(account);

    return new ethers.Contract(data.address, data.abi, signer);
}