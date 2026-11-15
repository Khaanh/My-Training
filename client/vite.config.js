import { resolve } from "path";

export default {
	root: resolve(__dirname, "../client"),
	build: {
		outDir: "./dist",
	},
	server: {
		// port: 5173,
		open: true,
	},
};
