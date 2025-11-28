let homeScore = 0;
let guestScore = 0;

const homeScoreEl = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");

function renderScores() {
    homeScoreEl.textContent = homeScore;
    guestScoreEl.textContent = guestScore;
}

renderScores();

const buttons = document.querySelectorAll(".controls button");

buttons.forEach(button => {
    button.addEventListener("click", function () {

        const team = button.getAttribute("data-team");
        const points = Number(button.getAttribute("data-points"));

        if (team === "home") {
            homeScore += points;
        } else {
            guestScore += points;
        }

        renderScores();
    });
});
const resetBtn = document.getElementById("reset-btn");
resetBtn.addEventListener("click", function () {
    homeScore = 0;
    guestScore = 0;
    renderScores();
});
