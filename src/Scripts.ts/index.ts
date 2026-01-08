import Game from "./game.js";


const GAME = new Game();
window.requestAnimationFrame(GAME.tick.bind(GAME));
