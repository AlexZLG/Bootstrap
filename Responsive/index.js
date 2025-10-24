
    document.addEventListener("DOMContentLoaded", () => {
      const frases = ["Este tema es uno de los mejores de bhavi con ysy",
        "Prevención, te vacuno Como yo no hay ninguno Ella no",
        "quiere el do', tre', cua' Ella quiere el uno La",
        "salsita del jugo Produzco tu consumo Se hizo adicta a",
        "los mozos, brillos hermosos Cumple sus antojos, todo lo que",
        "quiera', baby, todo, todo Tuyo, baby, todo tuyo Lo que",
        "tú quiera', yo lo consigo Cuenta hasta a tre', tá'",
        "acá conmigo Todo tuyo, baby, tuyo Lo que vos quiera',",
        "solo decime Eso es fácil, eso se consigue ¿Qué quieres",
        "comer? Pongo mi carne como buffet Digo: Fue, ya me",
        "enganché Es peor que toda droga que probé Llama tarde",
        "otra vez, yo acá hits grabándole Inspirándome en este loop",
        "de placer Es que ella tiene un capricho que es",
        "enorme Si no es conmigo, nunca se siente conforme Vino",
        "a dejar mi cama y mi casa deformes Bajó al",
        "infierno con tridente y uniforme Su pelo largo como su",
        "lista de hombres De tanto' de ello', ya ni se",
        "acuerda los nombres Todo' frontean, pero ninguno la rompe Mucho'",
        "batallan, pero ella no tiene compe' Culo apretado como el",
        "micro con el compre Tuyo Lo que tú quiera', yo",
        "lo consigo Cuenta hasta a tre', tá' acá conmigo Todo",
        "tuyo, baby, tuyo Lo que vos quieras, solo decime Eso",
        "es fácil, eso se consigue Yo soy más tuyo que",
        "de mí mismo, pide lo que quiera' y lo consigo,",
        "eh Yo te voy a dar castigo hasta que elimines",
        "la palabra amigo Cuando toquemo' nuestras piele' y nuestros cuerpos",
        "caliente' Nos vamo' a sentir como los diose' se sienten",
        "Y no puedo creer que sea verdad Cuando se monta",
        "y me da un kiss Te pones tus tacone' y",
        "te sientes tan bitch Yo cuento los millone' y me",
        "siento tan rich Y si me sigues moviendo el cu'",
        "Me va' a cambia' la vida, voy a cambiar el",
        "switch Me dice: Házmelo, mis demonio', desátalos Lento y a",
        "vece' rápido, violento, pero cálido Todo es tan mágico, solo",
        "cierro los párpado' Mi boca suelta un lámelo, ya nada",
        "suena trágico Te regalo mi casa, mi perro, mi auto,",
        "ahora todo es tuyo Mi corazón, mi alma y mi",
        "bicho son todos tuyo' Y te regalo el mundo, aunque",
        "nunca fue mío, ahora es tuyo Todo' saben, baby, que",
        "soy Tuyo, baby, todo tuyo Lo que tú quiera', yo",
        "lo consigo Cuenta hasta a tre', tá' acá conmigo Todo",
        "tuyo, baby, tuyo Lo que vos quieras, solo decime Eso",
        "es fácil, eso se consigue"
      ];
const texto = document.getElementById("carousel-text");
  const intervalo = 2000;
  const fadeTime = 500;
  if (!texto) return;
  let index = 0;
  texto.textContent = frases[index];
  setInterval(() => {
    texto.classList.add("fade-out");
    setTimeout(() => {
      index = (index + 1) % frases.length;
      texto.textContent = frases[index];
      texto.classList.remove("fade-out");
    }, fadeTime);
  }, intervalo);
});