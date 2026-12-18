import { ethers } from "ethers";
import { uploadOffer } from "./ipfsService.js";

export async function createOffer(contract, buyer, price) {
    const epoch = await contract.ownershipEpoch();
    const priceInWei = ethers.parseEther(price);

    const cid = await uploadOffer({
        buyer,
        price: priceInWei.toString(),
        epoch: epoch.toString()
    });

    const transaction = await contract.createOffer(buyer, priceInWei, epoch, cid);
    await transaction.wait();

    return cid;
}

export async function deleteOffer(contract, buyer){
    const transaction = await contract.deleteOffer(buyer);
    await transaction.wait()
}