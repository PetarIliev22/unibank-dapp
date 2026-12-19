import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";
import data from "../../config/contract.json" with { type: "json" };

export async function getContract(account, ethereum) {
    const hexChainId = "0x" + BigInt(data.chainId).toString(16);
    const chainId = await ethereum.request({method: "eth_chainId"});

    if (chainId.toLowerCase() !== hexChainId) {
        await ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: hexChainId }]
        });
    }

    const provider = new ethers.BrowserProvider(ethereum);
    const signer = await provider.getSigner(account);

    return new ethers.Contract(data.address, data.abi, signer);
}