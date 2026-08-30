const { ipcRenderer } = require("electron");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const timer = document.getElementById("timer");
const cat = document.getElementById("cat");
const closeBtn = document.getElementById("closeBtn");

let timeLeft = 20 * 60;
let countdown = null;
let catAnimation = null;


// -------------------------
// UPDATE TIMER
// -------------------------

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
}


// -------------------------
// CAT ANIMATION
// -------------------------

function startCatAnimation() {

    let mouthOpen = false;

    catAnimation = setInterval(() => {

        if (mouthOpen) {
            cat.src = "images/cat.png";
        } else {
            cat.src = "images/cat2.png";
        }

        mouthOpen = !mouthOpen;

    }, 300);
}


function stopCatAnimation() {

    clearInterval(catAnimation);

    catAnimation = null;

    cat.src = "images/cat.png";
}


// -------------------------
// START BUTTON
// -------------------------

startBtn.addEventListener("click", () => {

    startBtn.disabled = true;

    startCatAnimation();

    countdown = setInterval(() => {

        timeLeft--;

        updateTimer();


        // TIMER FINISHED
        if (timeLeft <= 0) {

            clearInterval(countdown);

            countdown = null;

            stopCatAnimation();

            timer.textContent = "00:00";

            // Hide START
            startBtn.classList.add("hidden");

            // Show RESET
            resetBtn.classList.remove("hidden");

        }

    }, 1000);

});


// -------------------------
// RESET BUTTON
// -------------------------

resetBtn.addEventListener("click", () => {

    timeLeft = 20 * 60;

    updateTimer();

    // Hide RESET
    resetBtn.classList.add("hidden");

    // Show START
    startBtn.classList.remove("hidden");

    startBtn.disabled = false;

});


// -------------------------
// MINIMIZE BUTTON
// -------------------------

minimizeBtn.addEventListener("click", () => {
    ipcRenderer.send("minimize-window");
});


// -------------------------
// CLOSE BUTTON
// -------------------------

closeBtn.addEventListener("click", () => {
    ipcRenderer.send("close-window");
});