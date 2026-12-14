
let audio = document.getElementById("audio-player");

let selectedSong = "";

let songs = {
    "Melody Hits": "songs/melody.mp3",
    "Love Songs": "songs/love.mp3",
    "Trending": "songs/trending.mp3",
    "Tamil Hits": "songs/tamil.mp3"
};

function selectSong(songName) {

    selectedSong = songName;

    document.getElementById("song-name").innerText = songName;

    audio.src = songs[songName];

    audio.load();

}

function playMusic() {

    if (selectedSong === "") {
        alert("Please select a song first!");
        return;
    }

    audio.play().catch(() => {
        alert("Audio file not found. Please check your songs folder.");
    });

}

function pauseMusic() {

    audio.pause();

}
