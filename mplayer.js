// ============================================
// MELODY MUSIC PLAYER
// Online music search using iTunes API
// ============================================


const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const homeSection = document.getElementById("homeSection");
const resultsSection = document.getElementById("resultsSection");

const resultsContainer = document.getElementById("resultsContainer");

const loading = document.getElementById("loading");
const noResults = document.getElementById("noResults");

const resultText = document.getElementById("resultText");

const audioPlayer = document.getElementById("audioPlayer");

const playerImage = document.getElementById("playerImage");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");

const playButton = document.getElementById("playButton");

const previousButton =
    document.getElementById("previousButton");

const nextButton =
    document.getElementById("nextButton");

const progressBar =
    document.getElementById("progressBar");

const currentTime =
    document.getElementById("currentTime");

const duration =
    document.getElementById("duration");

const volumeBar =
    document.getElementById("volumeBar");

const likeButton =
    document.getElementById("likeButton");

const startSearching =
    document.getElementById("startSearching");


// ============================================
// VARIABLES
// ============================================

let songs = [];

let currentSongIndex = -1;

let isPlaying = false;


// ============================================
// SEARCH MUSIC
// ============================================

async function searchMusic(query) {

    query = query.trim();

    if (query === "") {
        return;
    }


    // Show results section
    homeSection.classList.add("hidden");

    resultsSection.classList.remove("hidden");


    // Show loading
    loading.classList.remove("hidden");

    noResults.classList.add("hidden");

    resultsContainer.innerHTML = "";


    resultText.textContent =
        `Results for "${query}"`;


    try {

        const url =
            `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=30`;

        const response =
            await fetch(url);


        if (!response.ok) {
            throw new Error("Search failed");
        }


        const data =
            await response.json();


        songs =
            data.results.filter(song =>
                song.previewUrl
            );


        displaySongs(songs);


    } catch (error) {

        console.error(error);

        resultsContainer.innerHTML = `
            <div class="no-results">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <h2>Something went wrong</h2>
                <p>Please check your internet connection and try again.</p>
            </div>
        `;

    } finally {

        loading.classList.add("hidden");

    }

}


// ============================================
// DISPLAY SONGS
// ============================================

function displaySongs(songList) {

    resultsContainer.innerHTML = "";


    if (songList.length === 0) {

        noResults.classList.remove("hidden");

        return;
    }


    noResults.classList.add("hidden");


    songList.forEach((song, index) => {

        const card =
            document.createElement("div");


        card.className = "song-card";


        const artwork =
            song.artworkUrl100
                .replace(
                    "100x100",
                    "600x600"
                );


        card.innerHTML = `

            <div class="album-container">

                <img
                    class="album-image"
                    src="${artwork}"
                    alt="${escapeHTML(song.trackName)}"
                >

                <button
                    class="card-play"
                    data-index="${index}"
                >
                    <i class="fa-solid fa-play"></i>
                </button>

            </div>

            <h3>
                ${escapeHTML(song.trackName)}
            </h3>

            <p>
                ${escapeHTML(song.artistName)}
            </p>

        `;


        // Clicking card
        card.addEventListener(
            "click",
            function () {

                playSong(index);

            }
        );


        resultsContainer.appendChild(card);

    });

}


// ============================================
// PLAY SONG
// ============================================

function playSong(index) {

    if (!songs[index]) {
        return;
    }


    currentSongIndex = index;


    const song =
        songs[index];


    const artwork =
        song.artworkUrl100.replace(
            "100x100",
            "600x600"
        );


    playerImage.src = artwork;

    playerTitle.textContent =
        song.trackName;

    playerArtist.textContent =
        song.artistName;


    audioPlayer.src =
        song.previewUrl;


    audioPlayer.load();


    audioPlayer.play()
        .then(() => {

            isPlaying = true;

            updatePlayButton();

        })
        .catch(error => {

            console.log(
                "Playback could not start:",
                error
            );

        });

}


// ============================================
// PLAY / PAUSE
// ============================================

function togglePlay() {

    if (!audioPlayer.src) {
        return;
    }


    if (audioPlayer.paused) {

        audioPlayer.play();

        isPlaying = true;

    } else {

        audioPlayer.pause();

        isPlaying = false;

    }


    updatePlayButton();

}


function updatePlayButton() {

    if (isPlaying) {

        playButton.innerHTML =
            `<i class="fa-solid fa-pause"></i>`;

    } else {

        playButton.innerHTML =
            `<i class="fa-solid fa-play"></i>`;

    }

}


// ============================================
// NEXT SONG
// ============================================

function nextSong() {

    if (songs.length === 0) {
        return;
    }


    currentSongIndex++;


    if (
        currentSongIndex >= songs.length
    ) {

        currentSongIndex = 0;

    }


    playSong(currentSongIndex);

}


// ============================================
// PREVIOUS SONG
// ============================================

function previousSong() {

    if (songs.length === 0) {
        return;
    }


    currentSongIndex--;


    if (currentSongIndex < 0) {

        currentSongIndex =
            songs.length - 1;

    }


    playSong(currentSongIndex);

}


// ============================================
// PROGRESS BAR
// ============================================

audioPlayer.addEventListener(
    "timeupdate",
    function () {

        if (
            !audioPlayer.duration ||
            isNaN(audioPlayer.duration)
        ) {
            return;
        }


        const progress =
            (
                audioPlayer.currentTime /
                audioPlayer.duration
            ) * 100;


        progressBar.value =
            progress;


        currentTime.textContent =
            formatTime(
                audioPlayer.currentTime
            );


        duration.textContent =
            formatTime(
                audioPlayer.duration
            );

    }
);


// ============================================
// SEEK MUSIC
// ============================================

progressBar.addEventListener(
    "input",
    function () {

        if (!audioPlayer.duration) {
            return;
        }


        const newTime =
            (
                progressBar.value /
                100
            ) * audioPlayer.duration;


        audioPlayer.currentTime =
            newTime;

    }
);


// ============================================
// VOLUME
// ============================================

volumeBar.addEventListener(
    "input",
    function () {

        audioPlayer.volume =
            volumeBar.value;

    }
);


// ============================================
// SONG FINISHED
// ============================================

audioPlayer.addEventListener(
    "ended",
    function () {

        nextSong();

    }
);


// ============================================
// PLAY BUTTON
// ============================================

playButton.addEventListener(
    "click",
    togglePlay
);


// ============================================
// NEXT BUTTON
// ============================================

nextButton.addEventListener(
    "click",
    nextSong
);


// ============================================
// PREVIOUS BUTTON
// ============================================

previousButton.addEventListener(
    "click",
    previousSong
);


// ============================================
// SEARCH BUTTON
// ============================================

searchButton.addEventListener(
    "click",
    function () {

        searchMusic(
            searchInput.value
        );

    }
);


// ============================================
// ENTER KEY SEARCH
// ============================================

searchInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            searchMusic(
                searchInput.value
            );

        }

    }
);


// ============================================
// QUICK SEARCH BUTTONS
// ============================================

document
    .querySelectorAll("[data-search]")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const query =
                    button.dataset.search;


                searchInput.value =
                    query;


                searchMusic(query);

            }
        );

    });


// ============================================
// START SEARCHING
// ============================================

startSearching.addEventListener(
    "click",
    function () {

        searchInput.focus();

    }
);


// ============================================
// LIKE BUTTON
// ============================================

likeButton.addEventListener(
    "click",
    function () {

        const icon =
            likeButton.querySelector("i");


        if (
            icon.classList.contains(
                "fa-regular"
            )
        ) {

            icon.classList.remove(
                "fa-regular"
            );

            icon.classList.add(
                "fa-solid"
            );

            likeButton.style.color =
                "#1db954";

        } else {

            icon.classList.remove(
                "fa-solid"
            );

            icon.classList.add(
                "fa-regular"
            );

            likeButton.style.color =
                "";

        }

    }
);


// ============================================
// FORMAT TIME
// ============================================

function formatTime(seconds) {

    if (
        isNaN(seconds) ||
        seconds < 0
    ) {

        return "0:00";

    }


    const minutes =
        Math.floor(seconds / 60);


    const remainingSeconds =
        Math.floor(seconds % 60);


    return `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;

}


// ============================================
// SECURITY HELPER
// ============================================

function escapeHTML(text) {

    const div =
        document.createElement("div");


    div.textContent =
        text;


    return div.innerHTML;

}