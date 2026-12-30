import { channels, localSkills, plugins, previewMarkup, profile, settings, staticReads, statuses } from "./catalog";
import { defaultStates, demoDate, iterationId, projectId, seed, versionId, type DemoRow } from "./fixtures";
import { demoAccount, demoToken } from "./mode";
import { changeRow, DemoError, findRow, insertRow, listRows, readRow, rows, writeRows, withoutCredentials } from "./repository";

const listFields: Record<string, string> = {
    "/admin/members": "members", "/admin/departments": "departments", "/admin/channels": "channels",
    "/admin/plugins": "plugins", "/admin/skills": "skills", "/admin/remote-nodes": "nodes",
    "/admin/voice-providers": "providers", "/admin/embedding-providers": "providers",
    "/chat/sessions": "sessions", "/jenkins/instances": "instances", "/notifications": "notifications",
    "/posts": "posts", "/reports/publications": "publications", "/work-assignments": "assignments",
};
const rawLists = new Set(["/admin/models", "/admin/webhooks", "/admin/agents"]);
const editableLists = new Set([...Object.keys(seed), "/vortflow/views", "/vortflow/statuses", "/reports/reaction-phrases", "/vortflow/test-reports"]);
const workLists = ["/vortflow/stories", "/vortflow/tasks", "/vortflow/bugs"];
const storeReplies = new Map<string, string>();
const workspaceSettings = "/demo/settings";
const workspaceProfile = "/demo/profile";
const now = () => new Date().toISOString();

function sketchPages(id: string) {
    const table = "/demo/sketches/" + id;
    if (id === "sketch-demo" && !rows(table).length && !rows("/demo/sketchInitialized").length) {
        writeRows(table, [{ id: "sketch-page", name: "任务详情", sort_order: 0, html_content: previewMarkup, created_at: demoDate }]);
        writeRows("/demo/sketchInitialized", [{ id: "initialized" }]);
    }
    return rows(table);
}

function summary(data: DemoRow[], terminal: string[]) {
    return { total: data.length, done: data.filter(row => terminal.includes(row.state)).length };
}

function projectRecord(row: DemoRow) {
    const [stories, tasks, bugs] = workLists.map(path => rows(path).filter(item => item.project_id === row.id && !item.archived).length);
    return { ...row, story_count: stories, task_count: tasks, bug_count: bugs };
}

function defaultDemoValue(path: string) {
    if (path === "/admin/channels") return channels;
    if (path === "/admin/plugins") return plugins;
    if (path === "/vortflow/statuses") return statuses;
    return rows(path);
}

function publicRow(path: string, entry: DemoRow): DemoRow {
    if (path === "/vortflow/projects") return projectRecord(entry);
    if (!workLists.includes(path)) return entry;
    const owner = findRow("/admin/members", String(entry.assignee_id || ""));
    const project = findRow("/vortflow/projects", String(entry.project_id || ""));
    return {
        ...entry, assignee_name: owner?.name || entry.assignee_name || "", owner_name: owner?.name || entry.owner_name || "",
        owner_id: entry.assignee_id || entry.owner_id || "", project_name: project?.name || "",
    };
}

function listResponse(path: string, query: URLSearchParams, records = defaultDemoValue(path)) {
    const { entries, total, page, size } = listRows(records.map(row => publicRow(path, row)), query);
    if (rawLists.has(path)) return entries;
    return { [listFields[path] || "items"]: entries, total, page, size, page_size: size };
}

function jsonSettings(path: string, defaults: DemoRow, method: string, patch: DemoRow) {
    const current = { ...defaults, ...rows(path)[0] };
    if (method === "GET") return current;
    if (method !== "PUT") throw new DemoError(405, "演示操作不支持此方式。");
    writeRows(path, [{ ...current, ...(withoutCredentials(patch) as DemoRow) }]);
    return { success: true };
}

function sessionHistory(sessionId: string) {
    return rows("/chat/messages").filter(item => item.session_id === sessionId);
}

function chatResponse(method: string, path: string, query: URLSearchParams, data: DemoRow) {
    const sessionId = String(data.session_id || query.get("session_id") || "chat-demo");
    if (method === "GET" && ["/chat/history", "/chat/messages", "/chat/messages/search"].includes(path)) {
        const history = sessionHistory(sessionId);
        const { entries, total } = listRows(history, query);
        return { messages: entries, has_more: total > entries.length, total };
    }
    if (method === "GET" && path === "/chat/contacts") {
        const sessions = rows("/chat/sessions");
        return { contacts: [{ type: "ai", id: "ai", name: "AI 助手", avatar_url: "", last_message: "欢迎体验本地演示",
            last_message_time: Math.floor(Date.now() / 1_000), unread: 0, session_count: sessions.length, pinned: true }] };
    }
    if (method === "POST" && path === "/chat/send") {
        const message = String(data.content || "").trim().slice(0, 10_000);
        if (!message) throw new DemoError(400, "请输入消息后再发送。");
        const id = crypto.randomUUID();
        const timestamp = Math.floor(Date.now() / 1000);
        const open = rows("/vortflow/tasks").filter(item => item.state !== "done").length;
        const answer = "这是本地演示回复。当前示例项目有 " + open + " 项未完成任务，可在「项目管理 → 任务管理」查看、筛选或更新进度。";
        storeReplies.set(id, answer);
        writeRows("/chat/messages", [...rows("/chat/messages"), { id, session_id: sessionId, role: "user", content: message, timestamp },
            { id: id + "-reply", session_id: sessionId, role: "assistant", content: answer, timestamp }]);
        return { message_id: id, session_id: sessionId };
    }
    if (method === "POST" && ["/chat/clear-history", "/chat/reset"].includes(path)) {
        writeRows("/chat/messages", rows("/chat/messages").filter(item => item.session_id !== sessionId));
        return { success: true, ok: true };
    }
    if (method === "POST" && path === "/chat/abort") {
        storeReplies.delete(String(data.message_id || ""));
        return { success: true };
    }
    if (method === "POST" && path === "/chat/mark-read") return { success: true };
    return undefined;
}

export function takeDemoReply(path: string) {
    const id = path.split("/").pop() || "";
    const response = storeReplies.get(id);
    storeReplies.delete(id);
    return response;
}

function getExtended(path: string, query: URLSearchParams) {
    if (path === "/dashboard") return {
        agentStatus: "running", llmConfigured: true, totalMessages: rows("/chat/messages").length,
        totalContacts: rows("/admin/members").length, totalInputTokens: 0, totalOutputTokens: 0,
        totalPlugins: plugins.length, totalChannels: 1, activeSessions: rows("/chat/sessions").length, sessionUsage: [],
        recentMessages: rows("/chat/messages").slice(-5).map(row => ({ user: row.role === "user" ? demoAccount.name : "演示助手", content: row.content, time: "演示记录" })),
    };
    if (path === "/vortflow/dashboard/stats") {
        const selected = workLists.map(key => listRows(rows(key), query).entries.filter(row => !row.archived));
        const stories = summary(selected[0] || [], ["done", "released"]);
        const tasks = summary(selected[1] || [], ["done", "closed"]);
        const bugs = summary(selected[2] || [], ["resolved", "verified", "closed"]);
        return { stories, tasks, bugs: { total: bugs.total, closed: bugs.done } };
    }
    if (path === "/vortflow/work-items") {
        const types = (query.get("types") || "story,task,bug").split(",");
        return listResponse(path, query, workLists.flatMap(key => rows(key).filter(row => types.includes(row.type))));
    }
    if (path === "/members/simple" || path === "/chat/members") return listResponse("/admin/members", query);
    if (path === "/admin/contacts") return { contacts: rows("/admin/members") };
    if (path === "/admin/schedules") return listResponse("/schedules", query);
    if (path === "/schedules/executors") return { executors: rows("/admin/members").filter(row => row.is_virtual) };
    if (path === "/reports/my-publications") return { publications: rows("/reports/publications") };
    if (path === "/reports/stats") return { total: rows("/reports").length, draft: 0, submitted: rows("/reports").length };
    if (path === "/knowledge/stats") {
        const docs = rows("/knowledge/documents");
        return { document_count: docs.length, ready_count: docs.length, chunk_count: docs.length, embedding_available: false };
    }
    if (path === "/cert/stats") return { total: rows("/cert/domains").length, ok: 1, warning: 0, expired: 0, error: 0, unchecked: 0 };
    if (path === "/vortgit/code-tasks/stats") return { total: rows("/vortgit/code-tasks").length, success: 1, failed: 0, running: 0, success_rate: 100, active_repos: 1, this_week: 1 };
    if (path === "/notifications/unread-count") return { count: rows("/notifications").filter(row => row.status === "pending").length };
    if (path === "/admin/marketplace/search") {
        const matching = localSkills.filter(item => !query.get("type") || item.type === query.get("type"));
        const { entries, total, page } = listRows(matching, new URLSearchParams({ keyword: query.get("query") || "" }));
        return { items: entries, total, page };
    }
    if (path.startsWith("/admin/marketplace/detail/")) return localSkills[0];
    if (path.startsWith("/admin/channels/")) return { ...channels.find(row => row.name === path.split("/").pop()), config: {}, fields: [] };
    if (path.startsWith("/admin/plugins/")) return plugins.find(row => row.name === path.split("/").pop()) || {};
    if (/^\/sketches\/[^/]+$/.test(path)) {
        const id = path.split("/").pop()!;
        return { ...readRow("/sketches", id), pages: sketchPages(id) };
    }
    if (path === "/skills/public") return { skills: rows("/admin/skills") };
    if (/^\/(?:skills\/member|posts|admin\/members)\/[^/]+\/?skills$/.test(path) || path.startsWith("/skills/member/")) return { skills: [] };
    if (path.startsWith("/me/plugin-settings/")) return { settings: {} };
    return undefined;
}

function nestedResponse(method: string, path: string, query: URLSearchParams, data: DemoRow) {
    const work = /^\/vortflow\/(stories|tasks|bugs)\/([^/]+)\/(copy|transition|transitions|reorder)$/.exec(path);
    if (work) {
        const [, group, id, action] = work as unknown as [string, string, string, string];
        const table = "/vortflow/" + group;
        const entry = readRow(table, id);
        if (method === "GET" && action === "transitions") return { current: entry.state, transitions: defaultStates[group] || [] };
        if (method === "POST" && action === "copy") return insertRow(table, { ...entry, title: entry.title + "（副本）" });
        if (method === "POST" && action === "transition") return changeRow(table, id, { state: data.target_state });
        if (method === "POST" && action === "reorder") return changeRow(table, id, { sort_order: data.sort_order });
    }
    const project = /^\/vortflow\/projects\/([^/]+)\/(star|members)$/.exec(path);
    if (project) {
        const projectKey = project[1]!;
        if (project[2] === "star" && ["PUT", "DELETE"].includes(method)) {
            changeRow("/vortflow/projects", projectKey, { is_starred: method === "PUT" });
            return { ok: true, is_starred: method === "PUT" };
        }
        if (method === "GET") {
            const items = rows("/admin/members").map(row => ({ ...row, member_id: row.id, member_name: row.name, role: "member" }));
            return { items, members: items };
        }
    }
    const linkedWork = /^\/vortflow\/(iterations|versions)\/([^/]+)\/(stories|tasks|bugs)(?:\/([^/]+))?$/.exec(path);
    if (linkedWork) {
        const field = linkedWork[1] === "iterations" ? "iteration_id" : "version_id";
        const table = "/vortflow/" + linkedWork[3];
        if (method === "GET") return listResponse(table, query, rows(table).filter(row => row[field] === linkedWork[2]));
        const id = linkedWork[4] || data.story_id || data.task_id || data.bug_id;
        if (id && ["POST", "DELETE"].includes(method)) return changeRow(table, id, { [field]: method === "POST" ? linkedWork[2] : "" });
    }
    const comment = /^\/vortflow\/comments\/([^/]+)\/([^/]+)$/.exec(path);
    if (comment && method === "GET") return listResponse(path, query);
    if (comment && method === "POST") return insertRow(path, { ...data, author_id: demoAccount.member_id, author_name: demoAccount.name });
    const sketch = /^\/sketches\/([^/]+)\/pages(?:\/([^/]+))?$/.exec(path);
    if (sketch) {
        const table = "/demo/sketches/" + sketch[1];
        const pages = sketchPages(sketch[1]!);
        if (method === "GET") return sketch[2] ? readRow(table, sketch[2]) : { pages, items: pages };
        if (method === "POST" && !sketch[2]) {
            const page = insertRow(table, { ...data, html_content: previewMarkup, sort_order: rows(table).length });
            changeRow("/sketches", sketch[1]!, { page_count: rows(table).length });
            return page;
        }
        if (sketch[2] && ["PATCH", "DELETE"].includes(method)) {
            const result = changeRow(table, sketch[2], method === "DELETE" ? null : data);
            changeRow("/sketches", sketch[1]!, { page_count: rows(table).length });
            return result;
        }
    }
    const shortcut = /^\/(?:vortflow\/iterations|vortflow\/versions|vortflow\/test-plans|reports|schedules|admin\/schedules)\/([^/]+)\/(release|read|toggle|withdraw|copy)$/.exec(path);
    if (shortcut && method === "POST") {
        const table = path.slice(0, path.lastIndexOf("/" + shortcut[1] + "/")).replace("/admin/schedules", "/schedules");
        const entry = readRow(table, shortcut[1]!);
        const action = shortcut[2];
        if (action === "copy") return insertRow(table, { ...entry, title: (entry.title || entry.name) + "（副本）" });
        const patch = action === "release" ? { status: "released", actual_release_at: now() }
            : action === "read" ? { is_read: true } : action === "toggle" ? { enabled: !entry.enabled } : { status: "draft" };
        return { ...changeRow(table, shortcut[1]!, patch), success: true };
    }
    if (/^\/jenkins\/instances\/[^/]+\/jobs$/.test(path) && method === "GET") return { jobs: [
        { name: "构建工作台", fullName: "构建工作台", color: "blue", buildable: false, inQueue: false, description: "示例构建历史", lastBuild: { number: 7 } },
    ], views: [], total: 1 };
    if (method !== "GET") return undefined;
    if (/^\/jenkins\/instances\/[^/]+\/(executors|queue|system|credential)$/.test(path)) return { items: [], executors: [], queue: [], offline: true, configured: false };
    if (/^\/vortgit\/repos\/[^/]+\/branches$/.test(path)) return { items: [{ name: "main", is_default: true }], branches: [{ name: "main", is_default: true }] };
    if (/^\/vortgit\/repos\/[^/]+\/(tree|commits|members)$/.test(path)) return { items: [], members: [], commits: [], total: 0 };
    if (/^\/vortflow\/test-plans\/[^/]+\/cases$/.test(path)) {
        const item = findRow("/vortflow/test-cases", "test-case");
        const items = item ? [{ ...item, id: "plan-case", case_id: item.id, case_title: item.title, status: "pending" }] : [];
        return { total: items.length, items };
    }
    if (/^\/vortflow\/(iterations\/[^/]+\/health|activity\/.+|test-plans\/.+\/(?:reviews|history|executions|available-prs))$/.test(path)) {
        return { items: [], total: 0, status: "healthy", health: "healthy" };
    }
    if (/^\/(?:admin\/departments|admin\/remote-nodes|admin\/reporting-relations|reports|posts)\/[^/]+\/(?:members|comments|skills|subordinates|supervisors|logs|container-stats|container-status)$/.test(path)) {
        return { items: [], members: [], comments: [], skills: [], logs: [], status: "stopped", relations: [] };
    }
    if (/^\/cert\/certificates\/[^/]+\/detail$/.test(path)) return readRow("/cert/certificates", path.split("/")[3]!);
    return undefined;
}

export async function demoResponse(method: string, path: string, query: URLSearchParams, body: unknown): Promise<unknown> {
    let data: DemoRow = body && typeof body === "object" && !Array.isArray(body) ? body as DemoRow : {};
    if (body instanceof FormData) {
        if (path !== "/knowledge/documents") throw new DemoError(501, "公开演示不上传此类文件。");
        const file = body.get("file");
        if (!(file instanceof File) || file.size > 256_000 || !/\.(?:md|txt)$/i.test(file.name)) {
            throw new DemoError(400, "本地演示支持 250 KB 以内的 Markdown 或文本文件。");
        }
        data = { title: String(body.get("title") || file.name), folder_id: String(body.get("folder_id") || ""),
            file_name: file.name, file_size: file.size, content: await file.text(), file_type: "markdown" };
    }
    if (method === "POST" && path === "/auth/demo-login") return { token: demoToken, user: { ...profile, ...rows(workspaceProfile)[0] }, must_change_password: false };
    if (path === "/me/profile") return jsonSettings(workspaceProfile, profile, method, data);
    if (path === "/admin/settings") return jsonSettings(workspaceSettings, { ...settings, llm_models: rows("/admin/models") }, method, data);
    if (path === "/me/notifications") return jsonSettings("/demo/notifications", staticReads[path] as DemoRow, method, data);
    if (path.startsWith("/chat/")) {
        const result = chatResponse(method, path, query, data);
        if (result !== undefined) return result;
    }
    if (method === "GET") {
        if (Object.prototype.hasOwnProperty.call(staticReads, path)) return staticReads[path];
        const extra = getExtended(path, query);
        if (extra !== undefined) return extra;
    }
    if (method === "POST" && path === "/notifications/batch-read") {
        const selected = Array.isArray(data.notification_ids) ? data.notification_ids : [];
        const notifications = rows(path.replace("/batch-read", ""));
        writeRows("/notifications", notifications.map(row => data.all || selected.includes(row.id) ? { ...row, status: "read" } : row));
        return { success: true };
    }
    if (method === "POST" && path === "/knowledge/documents/text") return insertRow("/knowledge/documents", data);
    if (method === "POST" && path === "/vortgit/code-tasks/batch-delete") {
        const ids = Array.isArray(data.ids) ? data.ids : [];
        const current = rows("/vortgit/code-tasks");
        const remaining = current.filter(row => !ids.includes(row.id));
        writeRows("/vortgit/code-tasks", remaining);
        return { success: true, deleted: current.length - remaining.length };
    }
    if (method === "POST" && path === "/knowledge/search") {
        const keywords = new URLSearchParams({ q: String(data.query || "") });
        const matches = listRows(rows("/knowledge/documents"), keywords).entries;
        return { results: matches.map(row => ({ ...row, document_id: row.id, text: row.content, score: 1 })) };
    }
    const nested = nestedResponse(method, path, query, data);
    if (nested !== undefined) return nested;
    if (path === "/admin/schedules" || path.startsWith("/admin/schedules/")) path = path.replace("/admin/schedules", "/schedules");
    if (editableLists.has(path) || Object.prototype.hasOwnProperty.call(listFields, path)) {
        if (method === "GET") {
            const records = path === "/vortflow/statuses" && !rows(path).length ? statuses : defaultDemoValue(path);
            return listResponse(path, query, records);
        }
        if (method === "POST" && editableLists.has(path) && !["/chat/messages", "/notifications"].includes(path)) return insertRow(path, data);
    }
    const slash = path.lastIndexOf("/");
    const collection = path.slice(0, slash);
    const id = path.slice(slash + 1);
    if (editableLists.has(collection)) {
        if (!id || id === "new") throw new DemoError(404, "该演示记录不存在。");
        if (method === "GET") return publicRow(collection, readRow(collection, id));
        if (method === "PUT" || method === "PATCH") return publicRow(collection, changeRow(collection, id, data));
        if (method === "DELETE") {
            if (id === demoAccount.member_id) throw new DemoError(403, "请保留用于进入站点的演示账号。");
            return changeRow(collection, id, null);
        }
    }
    if (method === "GET" && /^\/vortflow\/(?:document-links|test-case-links|work-item-links)$/.test(path)) return { items: [], total: 0 };
    throw new DemoError(501, "该操作需要实际服务，公开演示仅使用浏览器本地数据。");
}
