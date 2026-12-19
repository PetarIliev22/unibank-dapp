const connectButton = document.getElementById("connect");
const message = document.getElementById("message");
const profile = document.getElementById("profile");
const address = document.getElementById("address");

function showProfile(account) {
    address.textContent = `${account.slice(0, 6)}...${account.slice(-4)}`;
    connectButton.classList.replace("d-flex", "d-none");
    profile.classList.replace("d-none", "d-flex");
}

if (window.ethereum) {
    const accounts = await window.ethereum.request({ method: "eth_accounts" });

    if (accounts.length) {
        showProfile(accounts[0]);
    }
}

connectButton.addEventListener("click", async () => {
    try {
        if (!window.ethereum) {throw new Error("MetaMask is not installed.");}

        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        showProfile(accounts[0]);

    } catch (error) {
        document.getElementById("messageText").textContent = error.message;
        message.classList.add("show");

        setTimeout(() => {
            message.classList.remove("show");
        }, 4000);
    }
});