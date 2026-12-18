import { ethers } from "ethers";
import { input } from "@inquirer/prompts";
import { createOffer } from "../scripts/offerService.js";
import artifact from "../artifacts/contracts/UniBank.sol/UniBank.json" with { type: "json" };

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const owner = await provider.getSigner(0);

const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, artifact.abi, owner);
const buyer = await input({ message: "Buyer address:" });
const price = await input({ message: "Price in ETH:" });

try {
    const cid = await createOffer(contract, buyer.trim(), price);

    console.log("Offer created successfully!");
    console.log("CID:", cid);
} catch (error) {
    console.error(error.reason || error.message);
}