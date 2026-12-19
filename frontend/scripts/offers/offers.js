import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";

export function showView(id) {
    const views = document.querySelector(".offers-card").children;

    for (const view of views) {
        view.classList.toggle("d-none", view.id !== id);
    }
}

export async function loadOffers(contract, account) {
    const owner = await contract.owner();
    const isOwner = owner.toLowerCase() === account.toLowerCase();

    showView(isOwner ? "sentOffers" : "receivedOffer");
}

async function loadSentOffers() {}

async function loadReceivedOffer() {}

async function createOffer() {}

async function replaceOffer() {}

async function deleteOffer() {}

async function acceptOffer() {}