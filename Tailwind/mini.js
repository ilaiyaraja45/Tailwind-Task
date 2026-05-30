const songs = [
      {
         name: "Thaensudare Reprise",
         artist: " Pradeep Kumar", 
         src: "Thaensudare Reprise.mp3",
         img: "images/four.jpg"  
      },
      { 
        name: "Kannae Kanmaniye",  
        artist: "A.R.Rahman",     
        src: "Kannae Kanmaniye.mp3", 
        img: "images/Tere Ishk Mein.jpg" 
      },
      { 
        name: "Oorum Blood Unplugged", 
        artist: "Sai Abhyankkar", 
        src: "Oorum Blood Unplugged.mp3", 
        img: "images/Dude.jpg" 
      }
    ];

    let currentSong = 0;
    let isPlaying = false;

    const audio       = document.getElementById("audio");
    const cover       = document.getElementById("cover");
    const songTitle   = document.getElementById("songTitle");
    const artistName  = document.getElementById("artistName");
    const progress    = document.getElementById("progress");
    const currentTime = document.getElementById("currentTime");
    const duration    = document.getElementById("duration");
    const playBtn     = document.getElementById("playBtn");
    const playIcon    = document.getElementById("playIcon");
    const prevBtn     = document.getElementById("prevBtn");
    const nextBtn     = document.getElementById("nextBtn");
    const volume      = document.getElementById("volume");
    const playlist    = document.getElementById("playlist");
//timing consider using
    function fmt(t) {
      const m = Math.floor(t / 60);
      const s = Math.floor(t % 60);
      return m + ":" + (s < 10 ? "0" + s : s);
    }

    function renderPlaylist() {
      playlist.innerHTML = "";
      songs.forEach((s, i) => {
        const div = document.createElement("div");
        div.className ="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all " +
          (i === currentSong
            ? "bg-gray-700 border border-red-500"
            : "bg-gray-800 hover:bg-gray-700 hover:scale-[1.02]");
        div.innerHTML = `
          <img src="${s.img}" class="w-14 h-14 rounded-lg object-cover flex-shrink-0" alt="${s.name}">
          <div class="flex-1">
            <h2 class="font-bold text-sm ${i === currentSong ? "text-red-400" : "text-white"}">${s.name}</h2>
            <p class="text-xs text-gray-400">${s.artist}</p>
          </div>
          <span class="text-xs ${i === currentSong ? "text-red-400 font-bold" : "text-gray-500"}">
            ${i === currentSong && isPlaying ? "▶" : String(i + 1).padStart(2, "0")}
          </span>`;
        div.addEventListener("click", () => { currentSong = i; loadSong(); playSong(); });
        playlist.appendChild(div);
      });
    }

    function loadSong() {
      const s = songs[currentSong];
      songTitle.textContent  = s.name;
      artistName.textContent = s.artist;
      cover.src  = s.img;
      audio.src  = s.src;
      progress.value = 0;
      currentTime.textContent = "0:00";
      duration.textContent    = "0:00";
      renderPlaylist();
    }

    function playSong() {
      audio.play().catch(() => {});
      isPlaying = true;
      playIcon.className = "fa-solid fa-pause";
      cover.classList.add("spinning");
      renderPlaylist();
    }

    function pauseSong() {
      audio.pause();
      isPlaying = false;
      playIcon.className = "fa-solid fa-play";
      cover.classList.remove("spinning");
      renderPlaylist();
    }

    function nextSong() {
      currentSong = (currentSong + 1) % songs.length;
      loadSong();
      playSong();
    }

    function prevSong() {
      if (audio.currentTime > 3) { audio.currentTime = 0; return; }
      currentSong = (currentSong - 1 + songs.length) % songs.length;
      loadSong();
      playSong();
    }

    playBtn.addEventListener("click", () => isPlaying ? pauseSong() : playSong());
    nextBtn.addEventListener("click", nextSong);
    prevBtn.addEventListener("click", prevSong);

    audio.addEventListener("loadedmetadata", () => {
      progress.max = audio.duration;
      duration.textContent = fmt(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
      if (!isNaN(audio.duration)) {
        progress.max   = audio.duration;
        progress.value = audio.currentTime;
        currentTime.textContent = fmt(audio.currentTime);
        if (duration.textContent === "0:00") duration.textContent = fmt(audio.duration);
      }
    });

    progress.addEventListener("input", () => { audio.currentTime = progress.value; });
    volume.addEventListener("input",   () => { audio.volume = volume.value; });

    // AUTO-NEXT WHEN SONG ENDS
    audio.addEventListener("ended", nextSong);

    loadSong();
