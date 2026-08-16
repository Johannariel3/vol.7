document.addEventListener("DOMContentLoaded", () => {

  // =====================================================
  // AUDIO PLAYER
  // =====================================================

  const audio = document.getElementById("audio");
  const playBtn = document.getElementById("playBtn");

  const iconPlay = document.getElementById("iconPlay");
  const iconPause = document.getElementById("iconPause");

  const progFill = document.getElementById("progFill");

  const tCur = document.getElementById("tCur");
  const tTot = document.getElementById("tTot");

  const volSlider = document.getElementById("volSlider");

  if (!audio || !playBtn) return;


  // =====================================================
  // FORMAT WAKTU
  // =====================================================

  function formatTime(time) {
    if (!isFinite(time) || isNaN(time)) {
      return "0:00";
    }

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");

    return `${minutes}:${seconds}`;
  }


  // =====================================================
  // PLAY / PAUSE
  // =====================================================

  function updatePlayIcon() {
    if (audio.paused) {
      iconPlay.style.display = "block";
      iconPause.style.display = "none";
    } else {
      iconPlay.style.display = "none";
      iconPause.style.display = "block";
    }
  }


  playBtn.addEventListener("click", () => {

    if (audio.paused) {

      audio.play()
        .then(() => {
          updatePlayIcon();
        })
        .catch((error) => {
          console.error("Audio gagal diputar:", error);
        });

    } else {

      audio.pause();
      updatePlayIcon();

    }

  });


  // =====================================================
  // INFORMASI DURASI AUDIO
  // =====================================================

  audio.addEventListener("loadedmetadata", () => {

    tTot.textContent = formatTime(audio.duration);

  });


  // =====================================================
  // UPDATE PROGRESS AUDIO
  // =====================================================

  audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    const progress =
      (audio.currentTime / audio.duration) * 100;

    progFill.style.width = `${progress}%`;

    tCur.textContent =
      formatTime(audio.currentTime);

  });


  // =====================================================
  // AUDIO SELESAI
  // =====================================================

  audio.addEventListener("ended", () => {

    audio.currentTime = 0;

    progFill.style.width = "0%";

    tCur.textContent = "0:00";

    updatePlayIcon();

  });


  // =====================================================
  // SEEK / GESER POSISI LAGU
  // =====================================================

  const progressBar =
    document.querySelector(".progress-bar");

  if (progressBar) {

    progressBar.addEventListener("click", (event) => {

      if (!audio.duration) return;

      const rect =
        progressBar.getBoundingClientRect();

      const clickPosition =
        event.clientX - rect.left;

      const percentage =
        clickPosition / rect.width;

      audio.currentTime =
        percentage * audio.duration;

    });

  }


  // =====================================================
  // VOLUME
  // =====================================================

  audio.volume = 0.8;

  if (volSlider) {

    volSlider.addEventListener("input", () => {

      audio.volume =
        Number(volSlider.value);

    });

  }


  // =====================================================
  // INISIALISASI
  // =====================================================

  updatePlayIcon();

});