const connectButton = document.getElementById("connect");
const message = document.getElementById("message");

connectButton.addEventListener("click", async () => {
    try {
        if (!window.ethereum) {throw new Error("MetaMask is not installed.");}

        const accounts = await window.ethereum.request({method: "eth_requestAccounts"});

        message.textContent = accounts[0];

    } catch (error) {
        message.textContent = error.message;
    }
});