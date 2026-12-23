import "../scss/style.scss";
import * as bootstrap from "bootstrap";
import { initActivityMenu } from "./activityMenu.js";

// import heroImg from "./assets/hero.png";
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
import { setupCounter } from "./counter.js";

// document.querySelector("#app").innerHTML = ``;
let generatedId = new Date().toISOString();
console.log(new Date().getMilliseconds());

console.log(generatedId);

/**
 * toISOString - what is the method?
 */

// setupCounter(document.querySelector("#counter"));
initActivityMenu();
let counter = 0;

const formsContainer = document.querySelector("#js-formsContainer");
formsContainer.setAttribute("data-id", generatedId);
// initial focus in first input
formsContainer.querySelector("form").querySelector("input").focus();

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
			if (counterEl.dataset.count) {
				counterEl.dataset.count += Number(input.value);
				counterEl.textContent = Number(input.value);
				console.log("if");
			} else {
				counterEl.dataset.count = Number(input.value);
				counterEl.textContent = Number(input.value);
				console.log("else");
			}

			break;

		default:
			break;
	}
});
