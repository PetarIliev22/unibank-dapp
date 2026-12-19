import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";

export async function loadBalance(contract, account) {
    const provider = contract.runner.provider;

    const balance = await provider.getBalance(account);
    const network = await provider.getNetwork();

    document.getElementById("walletBalance").textContent = Number(ethers.formatEther(balance)).toFixed(4);;
    document.getElementById("networkName").textContent = network.name.toUpperCase(1);
}