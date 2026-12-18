import { ethers } from "ethers";
import artifact from "../artifacts/contracts/UniBank.sol/UniBank.json" with { type: "json" };

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const owner = await provider.getSigner(0);

const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    owner
);

const contract = await factory.deploy();

await contract.waitForDeployment();

console.log("Owner:", owner.address);
console.log("Contract address:", await contract.getAddress());