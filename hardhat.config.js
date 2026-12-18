import { defineConfig, configVariable } from "hardhat/config";
import hardhatKeystore from "@nomicfoundation/hardhat-keystore";

export default defineConfig({
    plugins: [hardhatKeystore],

    solidity: "0.8.26",

    networks: {
        sepolia: {
            type: "http",
            chainType: "l1",
            url: "https://ethereum-sepolia-rpc.publicnode.com",
            chainId: 11155111,
            accounts: [configVariable("SEPOLIA_PRIVATE_KEY")]
        }
    }
});