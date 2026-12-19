import { getContract } from "../contract/contract.js";
import { loadBalance } from "../wallet/balance.js";
import { loadDetails } from "../details/details.js";
import { loadOffers } from "../offers/offers.js";

const connectButton = document.getElementById("connect");
const message = document.getElementById("message");
const profile = document.getElementById("profile");
const address = document.getElementById("address");

export let contract;

async function showProfile(account) {
    contract = await getContract(account);

    address.textContent = `${account.slice(0, 6)}...${account.slice(-4)}`;
    connectButton.classList.replace("d-flex", "d-none");
    profile.classList.replace("d-none", "d-flex");

    document.getElementById("walletDisconnected").classList.add("d-none");
    document.getElementById("walletConnected").classList.remove("d-none");

    await loadBalance(contract, account);
    await loadDetails(contract);
    await loadOffers(contract, account);
}

if (window.ethereum) {
    try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" });

        if (accounts.length) {
            await showProfile(accounts[0]);
        }
    } catch (error) {
        console.warn(error.message);
    }
}

connectButton.addEventListener("click", async () => {
    try {
        if (!window.ethereum) {
            const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent)
            if (isMobile) {
                window.location.href = `https://metamask.app.link/dapp/${location.host}${location.pathname}${location.search}`;
                return;
            }
            throw new Error("MetaMask is not installed.");
        }

        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        await showProfile(accounts[0]);

    } catch (error) {
        document.getElementById("messageText").textContent = error.message;
        message.classList.add("show");

        setTimeout(() => {
            message.classList.remove("show");
        }, 4000);
    }
});