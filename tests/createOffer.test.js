import { ethers } from "ethers";
import { input } from "@inquirer/prompts";
import { createOffer, deleteOffer } from "../scripts/offerService.js";
import { uploadOffer, getOffer } from "../scripts/ipfsService.js";
import artifact from "../artifacts/contracts/UniBank.sol/UniBank.json" with { type: "json" };

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const owner = await provider.getSigner(0);
const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, artifact.abi, owner);

async function testCreateOffer() {
    const buyer = await input({ message: "Buyer address:" });
    const price = await input({ message: "Price in ETH:" });

    const cid = await createOffer(contract, buyer.trim(), price);

    console.log("Offer created successfully!");
    console.log("CID:", cid);
}

async function testDeleteOffer() {
    const buyer = await input({ message: "Buyer address:" });

    await deleteOffer(contract, buyer.trim());
    console.log("Offer deleted successfully!");
}

async function testIPFS() {
    const offer = {
        buyer: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
        price: "3000000000000000000",
        epoch: 0
    };

    const cid = await uploadOffer(offer);


    console.log("Upload successful:", cid);

    const data = await getOffer(cid);

    
    console.log("Retrieval successful:", data);

    console.log("All IPFS tests passed.");
}

while (true) {
    console.log("\n1. Create offer");
    console.log("2. Delete offer");
    console.log("3. Test uplaod and get func")
    console.log("0. Exit");

    const choice = await input({ message: "Choose an option:" });

    try {
        switch (choice) {
            case "1":
                await testCreateOffer();
                break;

            case "2":
                await testDeleteOffer();
                break;
            
            case "3":
                await testIPFS();
                break;

            case "0":
                process.exit(0);

            default:
                console.log("Invalid option!");
        }
    } catch (error) {
        console.error(error.reason || error.message);
    }
}