const songTitle = document.getElementById("song-title");
const bandName = document.getElementById("band-name");
const song = document.getElementById("audio");
const cover = document.getElementById("cover");
const play = document.getElementById("play");
const next = document.getElementById("next");
const previous = document.getElementById("previous");

const theChain = {
  songTitle: "The Chain",
  artist: "Fleetwood Mac",
  file: "the-chain",
  cover: "rumours",
};
const illusion = {
  songTitle: "Illusion",
  artist: "Dua Lipa",
  file: "illusion",
  cover: "radical-optimism",
};
const twelvetotwelve = {
  songTitle: "12 to 12",
  artist: "sombr",
  file: "12-to-12",
  cover: "ibarelyknowher",
};

let isPlaying = false;
const playlist = [theChain, illusion, twelvetotwelve];
let index = 0;

function playSong() {
  play.querySelector(".bi").classList.remove("bi-play-circle-fill");
  play.querySelector(".bi").classList.add("bi-pause-circle-fill");
  song.play();
  isPlaying = true;
}

function pauseSong() {
  play.querySelector(".bi").classList.add("bi-play-circle-fill");
  play.querySelector(".bi").classList.remove("bi-pause-circle-fill");
  song.pause();
  isPlaying = false;
}

function playPauseDecider() {
  if (isPlaying === true) {
    pauseSong();
  } else {
    playSong();
  }
}

function loadSong() {
  cover.src = `images/${playlist[index].cover}.jpeg`;
  song.src = `songs/${playlist[index].file}.mp3`;
  songTitle.innerText = playlist[index].songTitle;
  bandName.innerText = playlist[index].artist;
}

function previousSong() {
  if (index === 0) {
    index = playlist.length - 1;
  } else {
    index -= 1;
  }
  loadSong();
  playSong();
}

function nextSong() {
  if (index === playlist.length - 1) {
    index = 0;
  } else {
    index += 1;
  }
  loadSong();
  playSong();
}

loadSong();

play.addEventListener("click", playPauseDecider);
previous.addEventListener("click", previousSong);
next.addEventListener("click", nextSong);
