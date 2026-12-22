export function initActivityMenu() {
	const button = document.querySelector("#js-btnActivityMenu");
	const aside = document.querySelector("#js-asideActivityEl");

	if (!button || !aside) return;

	button.addEventListener("click", () => {
		const isActive = button.classList.toggle("is-active");

		aside.classList.toggle("top-0", isActive);
		aside.classList.toggle("top-100", !isActive);
	});
}
