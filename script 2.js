let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

const hrs = document.getElementById("hours");
const mins = document.getElementById("minutes");
const secs = document.getElementById("seconds");
const millis = document.getElementById("milliseconds");

function updateDisplay() {
    hrs.textContent = String(hours).padStart(2, "0");
    mins.textContent = String(minutes).padStart(2, "0");
    secs.textContent = String(seconds).padStart(2, "0");
    millis.textContent = String(milliseconds).padStart(3, "0");
}

function stopwatch() {
    milliseconds += 10;

    if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
    }

    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes >= 60) {
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (timer !== null) return;
    timer = setInterval(stopwatch, 10);
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});

document.getElementById("resetBtn").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    document.getElementById("lapList").innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {
    const lapTime =
        ${String(hours).padStart(2, "0")}: +
        ${String(minutes).padStart(2, "0")}: +
        ${String(seconds).padStart(2, "0")}. +
        ${String(milliseconds).padStart(3, "0")};

    const li = document.createElement("li");
    li.textContent = "Lap - " + lapTime;

    document.getElementById("lapList").appendChild(li);
});

updateDisplay();