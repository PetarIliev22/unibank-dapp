const uploadURL = "https://uploads.pinata.cloud/v3/files"
const getURL = `https://red-perfect-tiger-209.mypinata.cloud/ipfs`
const JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJjYTEyNzExZi0zODU1LTQzODctYjk5ZS0yNDM3MTI0YmI2ODkiLCJlbWFpbCI6InBldGFyLmlsaWV2MjIwMEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiYzM1ODczMGViNGYxNGJiNmMyZmEiLCJzY29wZWRLZXlTZWNyZXQiOiJhY2VkYmExNGIwMzQ1MzA2ZGY3MDFhOTE3ZGE3MGE5MTlhYTVhNGZhNjkzMTEwMjliNjNhNjRhYmZjMzE1YjliIiwiZXhwIjoxODI5MDU0NTU2fQ.Kga5-Bs5SrP_AZhWMhQzh93WR21AzsbFU3byT-yysqc"

export async function uploadOffer(offer) {
    const file = new File([JSON.stringify(offer)], "offer.json");
    const form = new FormData();

    form.append("file", file);
    form.append("network", "public");

    const response = await fetch(uploadURL, {
        method: "POST",
        headers: {Authorization: `Bearer ${JWT}`},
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