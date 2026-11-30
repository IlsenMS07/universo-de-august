
/* ==========================================
   UNIVERSO DE AUGUST
   SISTEMA DE AUDIO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("background-music");

    const playButton = document.getElementById("audio-play");

    const muteButton = document.getElementById("audio-mute");

    const volumeControl = document.getElementById("audio-volume");

    const topSoundButton = document.getElementById("sound-button");

    const topSoundIcon = document.getElementById("sound-icon");

    if (!music) return;

    let muted = false;

    music.volume = 0.35;


    function updateInterface() {

        const playing = !music.paused;

        playButton.textContent = playing ? "Ⅱ" : "▶";

        playButton.setAttribute(
            "aria-label",
            playing ? "Pausar música" : "Reproducir música"
        );

        muteButton.textContent = muted ? "♪̸" : "♪";

        topSoundIcon.textContent = muted ? "♪̸" : "♫";

        topSoundButton.setAttribute(
            "aria-label",
            muted ? "Activar sonido" : "Silenciar sonido"
        );

    }


    async function togglePlayback() {

        if (music.paused) {

            try {

                await music.play();

            } catch (error) {

                console.warn(
                    "No se pudo reproducir el audio. Verifica el archivo local.",
                    error
                );

            }

        } else {

            music.pause();

        }

        updateInterface();

    }


    function toggleMute() {

        muted = !muted;

        music.muted = muted;

        updateInterface();

    }


    function changeVolume() {

        const volume = Number(volumeControl.value);

        music.volume = volume;

        if (volume > 0 && muted) {

            muted = false;
            music.muted = false;

        }

        updateInterface();

    }


    playButton.addEventListener("click", togglePlayback);

    muteButton.addEventListener("click", toggleMute);

    topSoundButton.addEventListener("click", togglePlayback);

    volumeControl.addEventListener("input", changeVolume);


    music.addEventListener("play", updateInterface);

    music.addEventListener("pause", updateInterface);

    music.addEventListener("ended", updateInterface);

    updateInterface();

    // Funciones disponibles para otras partes del juego.
    window.AugustAudio = {

        play: () => music.play(),

        pause: () => music.pause(),

        mute: toggleMute,

        setVolume: value => {

            music.volume = Math.max(0, Math.min(1, value));

        }

    };

});
