import request from "@/utils/request";

export interface SessionResponse {
    token: string;
    user: {
        member_id: string;
        name: string;
        email: string;
        avatar_url: string;
        position: string;
        department: string;
        roles: string[];
        platform_accounts: Record<string, string>;
    };
    must_change_password: boolean;
}

export function login(user_id: string, password: string, remember_me = false): Promise<SessionResponse> {
    return request.post("/auth/login", { user_id, password, remember_me }, { skipErrorMessage: true });
}

export function registerAccount(user_id: string, password: string): Promise<SessionResponse> {
    return request.post("/auth/register", { user_id, password }, { skipErrorMessage: true });
}

export function loginAsDemo(): Promise<SessionResponse> {
    return request.post("/auth/demo-login", undefined, { skipErrorMessage: true });
}

export interface SiteInfo {
    is_demo: boolean;
    registration_enabled?: boolean;
    demo_login_enabled?: boolean;
}

export function getSiteInfo(): Promise<SiteInfo> {
    return request.get("/auth/site-info", { skipErrorMessage: true });
}

export function getHealthStatus(force?: boolean) {
    return request.get("/health", { params: force ? { force: true } : undefined, skipErrorMessage: true });
}

export function getDashboard() {
    return request.get("/dashboard");
}
