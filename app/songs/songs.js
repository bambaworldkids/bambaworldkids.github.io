// Bamba World — Sing with Bamba: song data.
// Pictures change in the rhythm of the verses (sec = seconds per picture).
// Audio: when a sung recording is ready it is dropped in as
// songs/audio/NN.mp3 (NN = song number) — the player picks it up
// automatically and syncs the pictures to the real song length.
// Until then the player runs silently as a picture sing-along.
window.BAMBA_SONGS = [
  { n: 1,  title: "Twinkle, Twinkle, Little Star", singer: "Bamba", tile: "tiles/twinkle.jpg", audio: "audio/01.mp3",
    slides: [ { img: "img/01-v1.jpg", sec: 27 }, { img: "img/01-v2.jpg", sec: 27 }, { img: "img/01-v3.jpg", sec: 27 }, { img: "img/01-v4.jpg", sec: 27 }, { img: "img/01-v5.jpg", sec: 27 } ] },
  { n: 2,  title: "Baa Baa Black Sheep", singer: "Zini", tile: "tiles/baa-baa.jpg", audio: "audio/02.mp3",
    slides: [ { img: "img/02-v1.jpg", sec: 34 }, { img: "img/02-v2.jpg", sec: 34 }, { img: "img/02-v3.jpg", sec: 34 }, { img: "img/02-v4.jpg", sec: 33 } ] },
  { n: 3,  title: "Old MacDonald", singer: "Bamba", tile: "tiles/old-macdonald.jpg", audio: "audio/03.mp3",
    slides: [ { img: "img/03-v1.jpg", sec: 28 }, { img: "img/03-v2.jpg", sec: 28 }, { img: "img/03-v3.jpg", sec: 28 }, { img: "img/03-v4.jpg", sec: 27 }, { img: "img/03-v5.jpg", sec: 27 }, { img: "img/03-v6.jpg", sec: 27 } ] },
  { n: 4,  title: "Row, Row, Row Your Boat", singer: "Didi", tile: "tiles/row-row.jpg", audio: "audio/04.mp3",
    slides: [ { img: "img/04-v1.jpg", sec: 34 }, { img: "img/04-v2.jpg", sec: 34 }, { img: "img/04-v3.jpg", sec: 34 }, { img: "img/04-v4.jpg", sec: 33 } ] },
  { n: 5,  title: "Mary Had a Little Lamb", singer: "Fifi", tile: "tiles/mary-lamb.jpg", audio: "audio/05.mp3",
    slides: [ { img: "img/05-v1.jpg", sec: 27 }, { img: "img/05-v2.jpg", sec: 27 }, { img: "img/05-v3.jpg", sec: 27 }, { img: "img/05-v4.jpg", sec: 27 }, { img: "img/05-v5.jpg", sec: 27 } ] },
  { n: 6,  title: "Itsy Bitsy Spider", singer: "Toto", tile: "tiles/itsy-bitsy.jpg", audio: "audio/06.mp3",
    slides: [ { img: "img/06-v1.jpg", sec: 34 }, { img: "img/06-v2.jpg", sec: 34 }, { img: "img/06-v3.jpg", sec: 34 }, { img: "img/06-v4.jpg", sec: 33 } ] },
  { n: 7,  title: "The Wheels on the Bus", singer: "Bibo", tile: "tiles/wheels-bus.jpg", audio: "audio/07.mp3",
    slides: [ { img: "img/07-v1.jpg", sec: 27 }, { img: "img/07-v2.jpg", sec: 27 }, { img: "img/07-v3.jpg", sec: 27 }, { img: "img/07-v4.jpg", sec: 27 }, { img: "img/07-v5.jpg", sec: 27 } ] },
  { n: 8,  title: "If You're Happy and You Know It", singer: "Momo", tile: "tiles/if-youre-happy.jpg", audio: "audio/08.mp3",
    slides: [ { img: "img/08-v1.jpg", sec: 27 }, { img: "img/08-v2.jpg", sec: 27 }, { img: "img/08-v3.jpg", sec: 27 }, { img: "img/08-v4.jpg", sec: 27 }, { img: "img/08-v5.jpg", sec: 27 } ] },
  { n: 9,  title: "Head, Shoulders, Knees and Toes", singer: "Zini", tile: "tiles/head-shoulders.jpg", audio: "audio/09.mp3",
    slides: [ { img: "img/09-v1.jpg", sec: 27 }, { img: "img/09-v2.jpg", sec: 27 }, { img: "img/09-v3.jpg", sec: 27 }, { img: "img/09-v4.jpg", sec: 27 }, { img: "img/09-v5.jpg", sec: 27 } ] },
  { n: 10, title: "The Rainbow Bridge", singer: "Bibo", tile: "tiles/rainbow-bridge.jpg", audio: "audio/10.mp3",
    slides: [ { img: "img/10-v1.jpg", sec: 27 }, { img: "img/10-v2.jpg", sec: 27 }, { img: "img/10-v3.jpg", sec: 27 }, { img: "img/10-v4.jpg", sec: 27 }, { img: "img/10-v5.jpg", sec: 27 } ] },
  { n: 11, title: "Humpty Dumpty", singer: "Momo", tile: "tiles/humpty-dumpty.jpg", audio: "audio/11.mp3",
    slides: [ { img: "img/11-v1.jpg", sec: 30 }, { img: "img/11-v2.jpg", sec: 30 }, { img: "img/11-v3.jpg", sec: 30 }, { img: "img/11-v4.jpg", sec: 30 } ] },
  { n: 12, title: "Jack and Jill", singer: "Didi", tile: "tiles/jack-jill.jpg", audio: "audio/12.mp3",
    slides: [ { img: "img/12-v1.jpg", sec: 27 }, { img: "img/12-v2.jpg", sec: 27 }, { img: "img/12-v3.jpg", sec: 27 }, { img: "img/12-v4.jpg", sec: 27 }, { img: "img/12-v5.jpg", sec: 27 } ] },
  { n: 13, title: "Hickory Dickory Dock", singer: "Zini", tile: "tiles/hickory-dock.jpg", audio: "audio/13.mp3",
    slides: [ { img: "img/13-v1.jpg", sec: 27 }, { img: "img/13-v2.jpg", sec: 27 }, { img: "img/13-v3.jpg", sec: 27 }, { img: "img/13-v4.jpg", sec: 27 }, { img: "img/13-v5.jpg", sec: 27 } ] },
  { n: 14, title: "The Muffin Man", singer: "Fifi", tile: "tiles/muffin-man.jpg", audio: "audio/14.mp3",
    slides: [ { img: "img/14-v1.jpg", sec: 27 }, { img: "img/14-v2.jpg", sec: 27 }, { img: "img/14-v3.jpg", sec: 27 }, { img: "img/14-v4.jpg", sec: 27 }, { img: "img/14-v5.jpg", sec: 27 } ] },
  { n: 15, title: "Five Little Ducks", singer: "Didi", tile: "tiles/five-ducks.jpg", audio: "audio/15.mp3",
    slides: [ { img: "img/15-v1.jpg", sec: 27 }, { img: "img/15-v2.jpg", sec: 27 }, { img: "img/15-v3.jpg", sec: 27 }, { img: "img/15-v4.jpg", sec: 27 }, { img: "img/15-v5.jpg", sec: 27 } ] },
  { n: 16, title: "Rain, Rain, Go Away", singer: "Toto", tile: "tiles/rain-rain.jpg", audio: "audio/16.mp3",
    slides: [ { img: "img/16-v1.jpg", sec: 27 }, { img: "img/16-v2.jpg", sec: 27 }, { img: "img/16-v3.jpg", sec: 27 }, { img: "img/16-v4.jpg", sec: 27 }, { img: "img/16-v5.jpg", sec: 27 } ] },
  { n: 17, title: "BINGO", singer: "Fifi", tile: "tiles/bingo.jpg", audio: "audio/17.mp3",
    slides: [ { img: "img/17-v1.jpg", sec: 27 }, { img: "img/17-v2.jpg", sec: 27 }, { img: "img/17-v3.jpg", sec: 27 }, { img: "img/17-v4.jpg", sec: 27 }, { img: "img/17-v5.jpg", sec: 27 } ] },
  { n: 18, title: "The ABC Song", singer: "Bamba", tile: "tiles/abc-song.jpg", audio: "audio/18.mp3",
    slides: [ { img: "img/18-v1.jpg", sec: 27 }, { img: "img/18-v2.jpg", sec: 27 }, { img: "img/18-v3.jpg", sec: 27 }, { img: "img/18-v4.jpg", sec: 27 }, { img: "img/18-v5.jpg", sec: 27 } ] }
];
