// 样式
import "@/assets/styles/index.css";
import "@openvort/vort-ui/styles";

import "@/utils/zod-zh";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";

import { createApp } from "vue";
import { START_LOCATION } from "vue-router";
import App from "./App.vue";
import router from "./router";
import pinia from "./stores";
import { isPagesDemo } from "@/demo/mode";
import { setCurrentRoutePathResolver } from "@/utils/request";

dayjs.locale("zh-cn");

if (!isPagesDemo && "serviceWorker" in navigator && location.hostname !== "localhost" && location.protocol !== "file:") {
    window.addEventListener("load", () => {
        void navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    });
    navigator.serviceWorker.addEventListener("message", (event) => {
        if (event.data?.type === "navigate" && event.data.url) {
            try { window.location.assign(event.data.url); } catch { /* ignore invalid notification links */ }
        }
    });
}

// Vite chunk 过期自动刷新：部署新版本后旧 chunk 被清除，动态 import 会 404
window.addEventListener("vite:preloadError", (event) => {
    const reloadedKey = "vite_chunk_reload";
    if (!sessionStorage.getItem(reloadedKey)) {
        sessionStorage.setItem(reloadedKey, "1");
        window.location.reload();
    }
    event.preventDefault();
});
// 成功加载后清除标记，避免影响下次部署
window.addEventListener("load", () => {
    sessionStorage.removeItem("vite_chunk_reload");
});

const app = createApp(App);

setCurrentRoutePathResolver(() => {
    const route = router.currentRoute.value;
    return route === START_LOCATION ? undefined : route.fullPath;
});

async function startApp() {
    if (isPagesDemo) {
        const { installDemoTransport } = await import("@/demo/transport");
        installDemoTransport();
    }
    app.use(pinia);
    app.use(router);
    app.mount("#app");
}

void startApp();
