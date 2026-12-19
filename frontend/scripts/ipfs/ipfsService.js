const uploadURL = "https://uploads.pinata.cloud/v3/files"
const getURL = `https://red-perfect-tiger-209.mypinata.cloud/ipfs`

export async function uploadOffer(offer) {
    const file = new File([JSON.stringify(offer)], "offer.json");
    const form = new FormData();

    form.append("file", file);
    form.append("network", "public");

    const response = await fetch(uploadURL, {
        method: "POST",
        headers: {Authorization: `Bearer ${process.env.PINATA_JWT}`},
        body: form
    });

    if (!response.ok) throw new Error("Offer upload failed");

    const { data } = await response.json();

    return data.cid;
}

export async function getOffer(cid) {
    const response = await fetch(`${getURL}/${cid}`);

    if (!response.ok) throw new Error("Offer retrieval failed");

    return await response.json();
}