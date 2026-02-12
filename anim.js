// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
// Para "TU VALOR" de HUMBE
var lyricsData = [
  { text: "🎵 TU VALOR - HUMBE 🎵", },
  { text: "Mi amor, ¿qué pasó? Dime, ¿qué te lastimó?", time:1 },
  { text: "¿Fuiste tú o lo hice yo? Ya contesta algo, por favor", time: 6 },
  { text: "No fue mi intención darle entrada al dolor, darle frío a tu calor", time: 12 },
  { text: "Por mucho tiempo no ver tu valor", time: 15},
  { text: "Tu valor, tu valor, tu valor", time: 19 },
  { text: "Tu valor, tu valor", time: 22},
  { text: "De día estoy trabajando", time: 25 },
  { text: "De noche bailando y pecando", time: 27 },
  { text: "Buscando el amor y tomando", time: 29 },
  { text: "Queriendo amor sin hallarlo, ah", time: 32 },
  { text: "Feliz y llorando", time: 34 },
  { text: "Buscando escaparme viajando", time: 36 },
  { text: "Demonios matando y creando", time: 38},
  { text: "Pensando que mi suerte se acabó", time: 42 },
  { text: "Yo solo quiero estar, quiero estar", time: 46 },
  { text: "Contigo a como dé lugar", time: 50 },
  { text: "Te quiero besar (te quiero besar) y besar", time: 56 },
  { text: "En la noche, flotando en el mar", time: 59},
  { text: "Y se marchó", time: 62 },
  { text: "Como se dio, mamó, la realidad golpeó", time: 65 },
  { text: "Se fue y nunca volvió y se fugó", time: 68 },
  { text: "Y solo me quedé aquí (eh), todo lo que hice por ti, ah-ah", time: 73},
  { text: "Eso pensaba, pero nunca pude ver lo que sentías por mí", time: 77 },
  { text: "Por ti no puedo confiar, no, no me pudiste cambiar, no", time: 82 },
  { text: "Pero en mi alma tocaste lugares que nunca debiste tocar", time: 86 },
  { text: "Y es muy sencillo, la vida se ríe", time: 105},
  { text: "De ti si le cuentas lo que va a pasar", time: 108 },
  { text: "Di por sentado tenerte a mi lado", time: 109},
  { text: "Y que todas las noches te iba a besar", time: 112},
  { text: "Quedé renovado, un poco cambiado", time: 114},
  { text: "Recién bautizado al verte llegar", time: 115 },
  { text: "No viste razones pa' ver mi pasado", time: 118 },
  { text: "Me amaste sabiendo todos mis pecados", time: 119 },
  { text: "Me hiciste cambiar", time: 122 },
  { text: "Por fin me volví a desafiar, pude conectar, eh", time: 126 },
  { text: "Contigo me pude sanar, ah", time: 129 },
  { text: "Contigo me logré aliviar de lo que pasaba por mi mente", time: 132},
  { text: "Contigo fue diferente, contigo fue suficiente", time: 135},
  { text: "¿Y ahora qué falta? Respóndeme", time: 138 },
  { text: "Mi amor, ¿qué pasó? Dime, ¿qué te lastimó?", time: 143},
  { text: "¿Fuiste tú o lo hice yo? Ya contesta algo, por favor", time: 146},
  { text: "No fue mi intención darle entrada al dolor, darle frío a tu calor", time: 153},
  { text: "Por mucho tiempo no ver tu valor", time: 156},
  { text: "Tu valor, tu valor, tu valor", time: 157},
  { text: "Tu valor, tu valor", time: 163},
  { text: "🎵 Fin 🎵", time: 168}
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1;
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

// Función para ocultar el título después de que termine la canción
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

// Llama a la función después de 280 segundos (aprox. 4:40 minutos)
setTimeout(ocultarTitulo, 280000);