import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";
import data from "../../config/contract.json" with { type: "json" };

import { getOffer } from "../ipfs/ipfsService.js";
import * as offerService from "../ipfs/offerService.js";

export function showView(id) {
    const views = document.querySelector(".offers-card").children;

    for (const view of views) {
        view.classList.toggle("d-none", view.id !== id);
    }

    document.querySelector(".component-offers").classList.remove("d-none");
}

function showEmptyOffers(viewId) {
    const message = document.getElementById("offersMessage");

    document.getElementById(viewId).append(message);
    message.classList.remove("d-none");
}

function showMessage(text) {
    const message = document.getElementById("message");

    document.getElementById("messageText").textContent = text;
    message.classList.add("show");

    setTimeout(() => {
        message.classList.remove("show");
    }, 4000);
}

function shortAddress(address) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function initActions(contract) {
    const card = document.querySelector(".offers-card");

    card.onclick = (event) => {
        const button = event.target.closest("button");
        if (!button) return;

        const buyer = button.dataset.buyer;

        switch (button.id || button.dataset.action) {
            case "createOfferBtn":
                return showView("createOffer");

            case "edit":
                return showView("replaceOffer");

            case "delete":
                document.getElementById("deleteBuyer").textContent = shortAddress(buyer);
                document.getElementById("confirmDelete").dataset.buyer = buyer;
                return showView("deleteOffer");

            case "backToOffers":
            case "cancelDelete":
                return showView("sentOffers");

            case "confirmCreate":
                return createOffer(contract);

            case "confirmDelete":
                return deleteOffer(contract, buyer);
        }
    };
}

export async function loadOffers(contract, account) {
    const owner = await contract.owner();
    const isOwner = owner.toLowerCase() === account.toLowerCase();

    showView(isOwner ? "sentOffers" : "receivedOffer");

    if (isOwner) {
        initActions(contract);
        return loadSentOffers(contract);
    }

    return loadReceivedOffer(contract, account, owner);
}

async function loadSentOffers(contract) {
    const list = document.getElementById("offersList");
    const epoch = await contract.ownershipEpoch();
    const events = await contract.queryFilter("OfferCreated", data.deploymentBlock);
    const buyers = new Set(events.map(event => event.args.buyer));
    
    document.getElementById("offersMessage").classList.add("d-none");
    let hasOffers = false;
    list.replaceChildren();

    for (const buyer of buyers) {
        const { cid } = await contract.saleOffers(buyer);
        if (!cid) continue;

        const offer = await getOffer(cid);

        if (BigInt(offer.epoch) === epoch) {
            renderOffer(buyer, cid);
            hasOffers = true;
        }
    }

    if (!hasOffers) showEmptyOffers("sentOffers");
}

async function loadReceivedOffer(contract, account, owner) {
    const { cid } = await contract.saleOffers(account);
    const epoch = await contract.ownershipEpoch();
    const offer = cid ? await getOffer(cid) : null;

    if (!offer || BigInt(offer.epoch) !== epoch) return showEmptyOffers("receivedOffer");

    document.getElementById("offerSeller").textContent = shortAddress(owner);
    document.getElementById("receivedPrice").textContent = `${ethers.formatEther(offer.price)} ETH`;
    document.getElementById("receivedOfferDetails").classList.remove("d-none");
}

function renderOffer(buyer, cid) {
    const template = document.getElementById("offerTemplate");
    const row = template.content.cloneNode(true);

    row.querySelector(".offer-address").textContent = shortAddress(buyer);
    row.querySelector(".offer-cid").textContent = `${cid.slice(0, 8)}...${cid.slice(-6)}`;

    const editButton = row.querySelector(".edit-btn");
    const deleteButton = row.querySelector(".delete-btn");

    editButton.dataset.action = "edit";
    editButton.dataset.buyer = buyer;

    deleteButton.dataset.action = "delete";
    deleteButton.dataset.buyer = buyer;

    document.getElementById("offersList").append(row);
}

async function createOffer(contract) {
    const buyer = document.getElementById("buyerAddress").value.trim();
    const price = document.getElementById("offerPrice").value.trim();

    if (!ethers.isAddress(buyer)) return showMessage("Invalid address.");

    try {
        if (ethers.parseEther(price) <= 0n) {
            return showMessage("Invalid price.");
        }

        showView("pending");

        await offerService.createOffer(contract, buyer, price);

    } catch (error) {
        showView("createOffer");
        return showMessage(error.shortMessage || error.message);
    }

    showView("sentOffers");
    await loadSentOffers(contract);
}

async function replaceOffer(contract, buyer) {}

async function deleteOffer(contract, buyer) {
    try {
        showView("pending");

        await offerService.deleteOffer(contract, buyer);

    } catch (error) {
        showView("deleteOffer");
        return showMessage(error.shortMessage || error.message);
    }

    showView("sentOffers");
    await loadSentOffers(contract);
}

async function acceptOffer(contract) {}