/*function explore(){
    confirm('Proceed to explore')
}
alert("Welcome to Artora");*/

/* const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {

    if (music.paused) {

        music.play();
        musicButton.innerHTML = "Turn Music Off";

    } else {

        music.pause();
        musicButton.innerHTML = "Turn Music On";

    }

});*/



const visitorButton = document.getElementById("visitorButton");

visitorButton.addEventListener("click", function() {

    let visitor = prompt("What is your name?");

    if (visitor === null) return;

    visitor = visitor.trim();

    if (visitor === "") {

        alert("Please enter your name.");

    } else {

        document.getElementById("visitorMessage").textContent =
        "Welcome to ARTORA, " + visitor + "!";

    }

});
document.querySelectorAll(".external-link")
.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let answer = confirm("Do you want to visit this external website?");

        if (!answer) {
            event.preventDefault();
        }

    });

});

document.getElementById("welcomeBtn")
.addEventListener("click", function() {
    alert("Welcome to ARTORA! Explore the beauty of paintings.");
});

AOS.init({
    duration: 1000,
    once: true
});

document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");

    if (!music) return;

    let musicOn = localStorage.getItem("musicOn") === "true";

    if (musicOn) {

        let savedTime =
            Number(localStorage.getItem("musicTime")) || 0;

        music.addEventListener("loadedmetadata", function () {

            if (savedTime < music.duration) {
                music.currentTime = savedTime;
            }

            music.play().catch(function () {
                console.log("Browser blocked automatic playback.");
            });

        }, { once: true });

    }

    if (button) {

        button.textContent = musicOn ? "Music Off" : "Music On";

        button.addEventListener("click", function () {

            if (music.paused) {

                music.play();

                localStorage.setItem("musicOn", "true");

                button.textContent = "Music Off";

            } else {

                music.pause();

                localStorage.setItem("musicOn", "false");

                button.textContent = "Music On";

            }

        });

    }

    setInterval(function () {

        if (!music.paused) {
            localStorage.setItem("musicTime", music.currentTime);
        }

    }, 500);

});