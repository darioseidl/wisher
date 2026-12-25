const data = window.location.search;

const word = document.getElementById('word');
const timer = document.getElementById('timer');
const wisher = document.getElementById('wisher');
let urlParam = new URLSearchParams(data);

let n = urlParam.get('n') || "Wähle eins der vergangenen 7 Wörter als Thema und schreibe ein Gedicht dazu, in dem mindestens 4 der verbleibenden 6 Wörter vorkommen";
let d = urlParam.get('d') || "24.12";
let m = urlParam.get('m') || "Dario";

const input = d; // Example input
const [day, month] = input.split(".").map(Number); // Split and convert to numbers

// Create a new Date object with the current year
const year = new Date().getFullYear();
const date = new Date(year, month - 1, day); // JavaScript months are 0-based

// Ensure the preloader shows for 5 seconds before hiding
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        // Fade out the preloader
        const preloader = document.getElementById("preloader");
        preloader.classList.add("fade-out");

        // Wait for the fade-out effect to complete before hiding
        setTimeout(() => {
            preloader.style.display = "none"; // Fully hide the preloader
        }, 1000); // Match this with the CSS transition duration
    }, 1000); // 000ms = 1 seconds
});

// Countdown function
function startCountdown(targetDate) {
    const interval = setInterval(() => {
        const now = new Date();
        const timeRemaining = targetDate - now;

        if (timeRemaining <= 0) {
            clearInterval(interval);
            //console.log("Countdown finished!");
            document.getElementById('countdown').style.display = 'none';

            void startGreetings();
        } else {
            document.getElementById('countdown').style.display = 'flex';
            // Calculate time components
            let days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
            let hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            let minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
            let seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

            days = String(days).padStart(2, "0");
            hours = String(hours).padStart(2, "0");
            minutes = String(minutes).padStart(2, "0");
            seconds = String(seconds).padStart(2, "0");

            // Display countdown
            // console.log(`${days}d ${hours}h ${minutes}m ${seconds}s`);
            timer.textContent = `${days} : ${hours} : ${minutes} : ${seconds}`;
        }

    }, 1000); // Update every second
}

// Start the countdown
startCountdown(date);

function startGreetings() {
    document.getElementById('greetings').style.display = 'flex';
    word.textContent = String(n);
    wisher.textContent = String("Frohe Weihnachten, dein " + m + ".");
}
