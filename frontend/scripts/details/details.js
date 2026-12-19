import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";

export async function loadDetails(contract) {
    const provider = contract.runner.provider;

    const address = await contract.getAddress();
    const owner = await contract.owner();
    const network = await provider.getNetwork();
    const balance = await provider.getBalance(address);

    document.getElementById("contractAddress").textContent =`${address.slice(0, 6)}...${address.slice(-4)}`;
    document.getElementById("contractOwner").textContent =`${owner.slice(0, 6)}...${owner.slice(-4)}`;
    document.getElementById("chainId").textContent = network.chainId;
    document.getElementById("contractBalance").textContent =`${Number(ethers.formatEther(balance)).toFixed(4)} ETH`;
}