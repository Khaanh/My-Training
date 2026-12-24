export function generateId() {
	let generatedId = Math.floor(Math.random() * 100) + Date.now();
	return generatedId;
}
