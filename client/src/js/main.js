import "../scss/style.scss";
import * as bootstrap from "bootstrap";

// import heroImg from "./assets/hero.png";
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
import { setupCounter } from "./counter.js";

// document.querySelector("#app").innerHTML = ``;

// setupCounter(document.querySelector("#counter"));
const btnActivityMenu = document.querySelector("#js-btnActivityMenu");
const asideActivityEl = document.querySelector("#js-asideActivityEl");

btnActivityMenu.addEventListener("click", () => {
	asideActivityEl.classList.remove("top-100");
});
