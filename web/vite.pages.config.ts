import { fileURLToPath } from "node:url";
import { defineConfig, mergeConfig } from "vite";
import appConfig from "./vite.config";

export default defineConfig(mergeConfig(appConfig, {
    base: "./",
    define: {
        "import.meta.env.VITE_OPENVT_PAGES": JSON.stringify("1"),
    },
    build: {
        outDir: fileURLToPath(new URL("./dist-pages", import.meta.url)),
        emptyOutDir: true,
    },
}));
