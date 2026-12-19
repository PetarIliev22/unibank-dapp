import { createEVMClient } from "https://esm.sh/@metamask/connect-evm@2.1.1?bundle";

const client = await createEVMClient({
    dapp: {
        name: "UniBank",
        url: window.location.href
    },
    api: {
        supportedNetworks: {
            "0x1": "https://ethereum-rpc.publicnode.com",
            "0xaa36a7": "https://ethereum-sepolia-rpc.publicnode.com"
        }
    }
});

export const ethereum = client.getProvider();

export async function connectWallet() {
    const { accounts } = await client.connect({chainIds: ["0xaa36a7"]});

    if (!accounts.length) throw new Error("No account connected.");

    return accounts[0];
}