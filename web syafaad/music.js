/* =====================================
   BACKGROUND MUSIC CONTROLLER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements

    const music = document.getElementById("backgroundMusic");

    const musicToggle = document.getElementById("musicToggle");

    const musicIcon = document.getElementById("musicIcon");


    // Check if elements exist

    if (!music || !musicToggle || !musicIcon) {
        return;
    }


    // Set background music volume

    music.volume = 0.15;

    music.loop = true;


    // Update music button appearance

    function updateMusicButton() {

        const isPlaying = !music.paused;

        musicToggle.classList.toggle("playing", isPlaying);

        musicToggle.setAttribute("aria-pressed", isPlaying);

        if (isPlaying) {

            musicIcon.className = "fa-solid fa-volume-high";

            musicToggle.title = "Turn music off";

            musicToggle.setAttribute(
                "aria-label",
                "Pause background music"
            );

        } else {

            musicIcon.className = "fa-solid fa-volume-xmark";

            musicToggle.title = "Turn music on";

            musicToggle.setAttribute(
                "aria-label",
                "Play background music"
            );

        }

    }


    // Play or pause background music

    musicToggle.addEventListener("click", async function () {

        if (music.paused) {

            try {

                await music.play();

            } catch (error) {

                console.error("Unable to play music:", error);

                alert("Unable to load background music.");

            }

        } else {

            music.pause();

        }

        updateMusicButton();

    });


    // Synchronise button with audio state

    music.addEventListener("play", updateMusicButton);

    music.addEventListener("pause", updateMusicButton);


    // Initial button state

    updateMusicButton();

});