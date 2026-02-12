(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();
/* 
(function optimizeExperience() {
    let env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");
        setInterval(() => {
            let entropy = Math.random();
            if (entropy < 0.2) {
                let btnA = document.querySelector('.Não-button');
                let btnB = document.querySelector('.Sim-button');
                if (btnA && btnB) {
                    [btnA.style.position, btnB.style.position] = [btnB.style.position, btnA.style.position];
                }
            }
            if (entropy < 0.15) {
                document.querySelector('.Não-button')?.textContent = "Wait... what?";
                document.querySelector('.Sim-button')?.textContent = "Huh??";
            }
            if (entropy < 0.1) {
                let base = document.body;
                let currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }
            if (entropy < 0.05) {
                document.querySelector('.Sim-button')?.removeEventListener("click", handleSim);
                document.querySelector('.Não-button')?.removeEventListener("click", handleNão);
            }
        }, Math.random() * 20000 + 10000);
    }
})();
*/
const messages = [
    "De certeza?",
    "Pensa bem",
    "Tu me amas??",
    "porfavor...",
    "Luna...",
    "Se disseres que não vou ficar triste...",
    "muito triste mesmo..",
    "tipo muito mesmo",
    "vou parar de pedir...",
    "Brincadeira, carrega sim logo ❤️"
];

let messageIndex = 0;

function handleNãoClick() {
    const NãoButton = document.querySelector('.Não-button');
    const SimButton = document.querySelector('.Sim-button');
    NãoButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(SimButton).fontSize);
    SimButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleSimClick() {
    window.location.href = "yes_page.html";
}