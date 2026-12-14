import "../scss/style.scss";
import * as bootstrap from "bootstrap";
import { initActivityMenu } from "./activityMenu.js";

// import heroImg from "./assets/hero.png";
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
import { setupCounter } from "./counter.js";

// document.querySelector("#app").innerHTML = ``;

// setupCounter(document.querySelector("#counter"));
initActivityMenu();

const formsContainer = document.querySelector("#js-formsContainer");
formsContainer.addEventListener("click", (e) => {
	const button = e.target.closest("button[data-action]");

	if (!button) return;

	const input = button.closest("form").querySelector("input");
	console.log(input);

	// console.log(val);
});
