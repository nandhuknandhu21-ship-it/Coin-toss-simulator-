
let totalTosses = 0;
let headsCount = 0;
let tailsCount = 0;

function tossCoin() {

    let result = Math.random() < 0.5 ? "Heads" : "Tails";

    totalTosses++;

    if (result === "Heads") {
        headsCount++;
        document.getElementById("coin").innerHTML = "H";
    } else {
        tailsCount++;
        document.getElementById("coin").innerHTML = "T";
    }

    document.getElementById("result").innerHTML = result;

    updateStatistics();
}

function updateStatistics() {

    let headsPercentage = (headsCount / totalTosses) * 100;
    let tailsPercentage = (tailsCount / totalTosses) * 100;

    document.getElementById("total").innerHTML = totalTosses;
    document.getElementById("heads").innerHTML = headsCount;
    document.getElementById("tails").innerHTML = tailsCount;

    document.getElementById("headsPercent").innerHTML =
        headsPercentage.toFixed(2) + "%";

    document.getElementById("tailsPercent").innerHTML =
        tailsPercentage.toFixed(2) + "%";

    document.getElementById("headsBar").style.width =
        headsPercentage + "%";

    document.getElementById("tailsBar").style.width =
        tailsPercentage + "%";
}

function resetGame() {

    totalTosses = 0;
    headsCount = 0;
    tailsCount = 0;

    document.getElementById("coin").innerHTML = "?";
    document.getElementById("result").innerHTML = "Ready to Toss?";

    document.getElementById("total").innerHTML = 0;
    document.getElementById("heads").innerHTML = 0;
    document.getElementById("tails").innerHTML = 0;

    document.getElementById("headsPercent").innerHTML = "0%";
    document.getElementById("tailsPercent").innerHTML = "0%";

    document.getElementById("headsBar").style.width = "0%";
    document.getElementById("tailsBar").style.width = "0%";
}
