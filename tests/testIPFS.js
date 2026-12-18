import { uploadOffer, getOffer } from "../scripts/ipfsService.js";
import assert from "node:assert/strict";

const offer = {
    buyer: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    price: "3000000000000000000",
    epoch: 0
};

// Test upload
const cid = await uploadOffer(offer);

assert.ok(cid, "Missing CID");
console.log("Upload successful:", cid);

// Test retrieval
const data = await getOffer(cid);

assert.deepStrictEqual(data, offer);
console.log("Retrieval successful:", data);

console.log("All tests passed.");