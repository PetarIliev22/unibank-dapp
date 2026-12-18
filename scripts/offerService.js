import { ethers } from "ethers";
import { uploadOffer } from "./ipfsService.js";

export async function createOffer(contract, buyer, price) {
    const epoch = await contract.ownershipEpoch();

    const cid = await uploadOffer({
        buyer,
        price: ethers.parseEther(price).toString(),
        epoch: epoch.toString()
    });

    const tx = await contract.createOffer(buyer, offer.price, cid, epoch);
    await tx.wait();

    return cid;
}