import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";
import data from "../../config/contract.json" with { type: "json" };

export async function getContract(account) {
    const hexChainId = "0x" + BigInt(data.chainId).toString(16);

    if ((await window.ethereum.request({ method: "eth_chainId" })).toLowerCase() !== hexChainId) {
        await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: hexChainId }],
        });
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner(account);

    return new ethers.Contract(data.address, data.abi, signer);
}