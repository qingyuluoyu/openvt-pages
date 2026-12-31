import axios from "axios";
import { useUserStore } from "@/stores";
import { message } from "@openvort/vort-ui";
import { buildLoginHref } from "@/utils/redirect";
import { isPagesDemo } from "@/demo/mode";

declare module "axios" {
    interface AxiosRequestConfig {
        /** 跳过拦截器的全局错误提示（组件自行处理时使用） */
        skipErrorMessage?: boolean;
    }
}

const request = axios.create({
    baseURL: "/api",
    timeout: 10000,
    ...(isPagesDemo ? { adapter: async config => (await import("@/demo/transport")).demoAdapter(config) } : {}),
});

let resolveCurrentRoutePath: (() => string | undefined) | undefined;

export function setCurrentRoutePathResolver(resolvePath: () => string | undefined): void {
    resolveCurrentRoutePath = resolvePath;
}

// One-shot lock so concurrent 401 responses do not trigger multiple
// logout/redirect cycles (which would also corrupt the redirect query
// when the second 401 reads a location already mutated by the first).
let unauthorizedRedirectInFlight = false;

function redirectToLogin(): void {
    unauthorizedRedirectInFlight = true;

    // The address bar also holds the original destination before the first navigation resolves.
    const fallback = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    window.location.href = buildLoginHref(resolveCurrentRoutePath?.() || fallback);
}

request.interceptors.request.use((config) => {
    const userStore = useUserStore();
    if (!isPagesDemo && userStore.token) {
        config.headers.Authorization = `Bearer ${userStore.token}`;
    }
    return config;
});

request.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        const detail = error.response?.data?.detail || "";
        if (error.response?.status === 401) {
            const isLoginRequest = error.config?.url?.includes("/auth/login");
            if (!isLoginRequest && !unauthorizedRedirectInFlight) {
                const userStore = useUserStore();
                userStore.logout();
                redirectToLogin();
            }
        } else if (error.response?.status === 403 && detail === "演示账号无操作权限") {
            message.warning("演示账号无操作权限");
        } else if (!error.config?.skipErrorMessage) {
            message.error(detail || error.response?.data?.message || "请求失败");
        }
        return Promise.reject(error);
    }
);

export default request;
