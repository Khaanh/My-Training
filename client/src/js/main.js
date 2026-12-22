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
let counter = 0;

const formsContainer = document.querySelector("#js-formsContainer");
// initial focus in first input
formsContainer.querySelector("form").querySelector("input").focus();

console.log(formsContainer.querySelector("form").querySelector("input"));

formsContainer.addEventListener("click", (e) => {
	const button = e.target.closest("button[data-action]");
	if (!button) return;

	const input = button.closest("form").querySelector("input");
	const counterEl = button.closest("form").querySelector(".js-counter");

	switch (button.dataset.action) {
		case "plus":
			counter++;
			counterEl.textContent = counter;
			counterEl.dataset.count = `${counter}`;
			break;

		case "minus":
			if (!counter) return;
			counter--;
			counterEl.textContent = counter;
			counterEl.dataset.count = `${counter}`;
			break;

		case "save":
			console.log("save");
			counterEl.dataset.count = `${counter}`;
			break;

		default:
			console.log("default");
	}
});
