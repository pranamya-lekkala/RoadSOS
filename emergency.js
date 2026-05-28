let countdownTimer;

function startEmergency() {
    document.getElementById("countdownOverlay").classList.remove("hidden");

    let count = 5;
    document.getElementById("countNumber").innerText = count;

    countdownTimer = setInterval(() => {
        count--;
        document.getElementById("countNumber").innerText = count;

        if (count <= 0) {
            clearInterval(countdownTimer);
            triggerSOS();
        }
    }, 1000);
}

function cancelSOS() {
    clearInterval(countdownTimer);
    document.getElementById("countdownOverlay").classList.add("hidden");
}

function triggerSOS() {
    document.getElementById("countdownOverlay").classList.add("hidden");

    let health = JSON.parse(localStorage.getItem("health"));

    let message = "I need help! ";

    if (health) {
        message += `Blood: ${health.blood}, Condition: ${health.condition}, Allergy: ${health.allergy}`;
    }

    alert("SOS Sent:\n" + message);

    // later: integrate SMS here
}