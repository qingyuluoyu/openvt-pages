import axios, { AxiosError, type AxiosAdapter } from "axios";
import { DemoError } from "./repository";
import { demoResponse, takeDemoReply } from "./responses";

function requestPath(url: URL) {
    const apiIndex = url.pathname.indexOf("/api/");
    if (url.origin !== location.origin || apiIndex === -1) {
        throw new DemoError(501, "公开演示仅使用本地数据。");
    }
    return decodeURI(url.pathname.slice(apiIndex + 4));
}

function jsonBody(body: unknown) {
    if (typeof body !== "string") return body;
    try { return JSON.parse(body); } catch { return {}; }
}

export const demoAdapter: AxiosAdapter = async config => {
    const url = new URL(axios.getUri(config), location.origin);
    try {
        const data = await demoResponse((config.method || "GET").toUpperCase(), requestPath(url), url.searchParams, jsonBody(config.data));
        return { data, status: 200, statusText: "OK", headers: {}, config };
    } catch (error) {
        if (!(error instanceof DemoError)) throw error;
        throw new AxiosError(error.message, "ERR_BAD_REQUEST", config, undefined, {
            data: { detail: error.message }, status: error.status, statusText: error.message, headers: {}, config,
        });
    }
};

class LocalEventSource extends EventTarget {
    onerror: ((event: Event) => void) | null = null;
    private timers: number[] = [];

    constructor(input: string | URL) {
        super();
        const url = new URL(input, location.origin);
        const reply = url.origin === location.origin && url.pathname.includes("/api/chat/stream/")
            ? takeDemoReply(url.pathname) : undefined;
        this.timers.push(window.setTimeout(() => {
            if (!reply) {
                const event = new MessageEvent("server_error", { data: "此流式操作未接入本地演示。" });
                this.dispatchEvent(event);
                this.onerror?.(event);
                this.close();
                return;
            }
            this.dispatchEvent(new MessageEvent("text", { data: reply }));
            this.timers.push(window.setTimeout(() => {
                this.dispatchEvent(new MessageEvent("done", { data: "" }));
                this.close();
            }, 200));
        }, 100));
    }

    close() {
        this.timers.forEach(timer => window.clearTimeout(timer));
        this.timers = [];
    }
}

export function installDemoTransport() {
    const fetchStatic = window.fetch.bind(window);
    window.fetch = async (input, init) => {
        const url = new URL(input instanceof Request ? input.url : input, location.href);
        if (!url.pathname.includes("/api/") && url.origin === location.origin) {
            if (url.pathname.startsWith("/audio/")) {
                return fetchStatic(new URL(import.meta.env.BASE_URL + url.pathname.slice(1), location.href), init);
            }
            return fetchStatic(input, init);
        }
        try {
            const path = requestPath(url);
            const method = init?.method ?? (input instanceof Request ? input.method : "GET");
            const body = init?.body ?? (input instanceof Request && input.body ? await input.clone().text() : undefined);
            return Response.json(await demoResponse(method.toUpperCase(), path, url.searchParams, jsonBody(body)));
        } catch (error) {
            if (!(error instanceof DemoError)) throw error;
            return Response.json({ detail: error.message }, { status: error.status });
        }
    };
    window.EventSource = LocalEventSource as unknown as typeof EventSource;
}
