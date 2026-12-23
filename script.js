
let total = 0;
let heads = 0;
let tails = 0;
let tossTimer = null;

function tossCoin() {

    const coin = document.getElementById("coin");
    const button = document.getElementById("tossBtn");

    button.disabled = true;

    // Remove old animation
    coin.classList.remove("flip-heads", "flip-tails");

    // Restart animation
    void coin.offsetWidth;

    // Randomly select Heads or Tails
    let result = Math.random() < 0.5 ? "Heads" : "Tails";

    // Start spinning
    if (result === "Heads") {
        coin.classList.add("flip-heads");
    } else {
        coin.classList.add("flip-tails");
    }

    document.getElementById("result").innerText =
        "Coin is in the air...";

    // Wait until coin lands
    tossTimer = setTimeout(function() {

        total++;

        if (result === "Heads") {
            heads++;
        } else {
            tails++;
        }

        // Show final result
        document.getElementById("result").innerText =
            result + "! 🎉";

        // Update counts
        document.getElementById("total").innerText = total;
        document.getElementById("heads").innerText = heads;
        document.getElementById("tails").innerText = tails;

        // Calculate percentages
        let headsPercentage = (heads / total) * 100;
        let tailsPercentage = (tails / total) * 100;

        document.getElementById("headsPercent").innerText =
            headsPercentage.toFixed(2) + "%";

        document.getElementById("tailsPercent").innerText =
            tailsPercentage.toFixed(2) + "%";

        button.disabled = false;

    }, 2500);
}

function resetGame() {

    clearTimeout(tossTimer);

    total = 0;
    heads = 0;
    tails = 0;

    const coin = document.getElementById("coin");

    coin.classList.remove("flip-heads", "flip-tails");

    document.getElementById("result").innerText =
        "Ready to Toss?";

    document.getElementById("total").innerText = 0;
    document.getElementById("heads").innerText = 0;
    document.getElementById("tails").innerText = 0;

    document.getElementById("headsPercent").innerText = "0%";
    document.getElementById("tailsPercent").innerText = "0%";

    document.getElementById("tossBtn").disabled = false;
}
