const songTitle = document.getElementById("song-title");
const song = document.getElementById("audio");
const play = document.getElementById("play");

songTitle.innerText = "The Chain";

function playSong() {
  play.querySelector(".bi").classList.remove("bi-play-circle-fill");
  play.querySelector(".bi").classList.add("bi-pause-circle-fill");
  song.play();
}

function pauseSong() {
  play.querySelector(".bi").classList.remove("bi-play-circle-fill");
  play.querySelector(".bi").classList.add("bi-pause-circle-fill");
  song.pause();
}

play.addEventListener("click", playSong);
