import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";

export async function loadDetails(contract) {
    const provider = contract.runner.provider;

    const account = await contract.runner.getAddress();
    const address = await contract.getAddress();
    const owner = await contract.owner();
    const balance = await provider.getBalance(address);

    document.getElementById("userRole").textContent = owner.toLowerCase() === account.toLowerCase() ? "Owner" : "User";
    document.getElementById("contractAddress").textContent =`${address.slice(0, 6)}...${address.slice(-4)}`;
    document.getElementById("contractOwner").textContent =`${owner.slice(0, 6)}...${owner.slice(-4)}`;
    document.getElementById("contractBalance").textContent =`${Number(ethers.formatEther(balance)).toFixed(4)} ETH`;

    document.getElementById("contractAddress").dataset.full = address;
    document.getElementById("contractOwner").dataset.full = owner;
}

document.addEventListener("click", (e) => {
    const icon = e.target.closest(".detail .bi-copy");
    if (!icon) return;

    const value = icon.previousElementSibling;
    navigator.clipboard.writeText(value.dataset.full || value.textContent);

    icon.classList.replace("bi-copy", "bi-check2");

    setTimeout(() => {
        icon.classList.replace("bi-check2", "bi-copy");
        icon.classList.add("restored");
    }, 1500);
});