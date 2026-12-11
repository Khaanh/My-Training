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
const childEl = [];

for (const child of btnActivityMenu.children) {
	childEl.push(child);
	// console.log(child);
	console.log(childEl);
}

btnActivityMenu.addEventListener("click", function (e) {
	this.classList.toggle("is-active")
		? asideActivityEl.classList.replace("top-100", "top-0")
		: asideActivityEl.classList.replace("top-0", "top-100");

	// console.log(this);
});
