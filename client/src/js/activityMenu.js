const btnActivityMenu = document.querySelector("#js-btnActivityMenu");
const asideActivityEl = document.querySelector("#js-asideActivityEl");

btnActivityMenu.addEventListener("click", () => {
	asideActivityEl.classList.remove("d-none");
	asideActivityEl.classList.remove("top-100");
});
