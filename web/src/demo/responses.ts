import { channels, localSkills, plugins, previewMarkup, profile, settings, staticReads } from "./catalog";
import { defaultStates, demoDate, iterationId, projectId, seed, versionId, type DemoRow } from "./fixtures";
import { demoAccount, demoToken } from "./mode";
import { changeRow, DemoError, findRow, insertRow, listRows, readRow, rows, writeRows, withoutCredentials } from "./repository";
import { createWorkspaceProject, deleteWorkspaceRows, documentWorkItems, memberLabel, projectDocuments, updateWorkspaceProject, workLists, workspaceFields, workspaceResponse } from "./workspace";
import { plans, testPlanResponse, testPlanSummary } from "./test-plans";

const listFields: Record<string, string> = {
    "/admin/members": "members", "/admin/departments": "departments", "/admin/channels": "channels",
    "/admin/plugins": "plugins", "/admin/skills": "skills", "/admin/remote-nodes": "nodes",
    "/admin/voice-providers": "providers", "/admin/embedding-providers": "providers",
    "/chat/sessions": "sessions", "/jenkins/instances": "instances", "/notifications": "notifications",
    "/posts": "posts", "/reports/publications": "publications", "/work-assignments": "assignments",
};
const rawLists = new Set(["/admin/models", "/admin/webhooks", "/admin/agents"]);
const editableLists = new Set(Object.keys(seed).filter(path => !path.startsWith("/demo/") && !path.endsWith("-links"))
    .concat("/vortflow/views", "/vortflow/statuses", "/reports/reaction-phrases"));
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
    return { ...row, owner_name: memberLabel(row.owner_id), story_count: stories, task_count: tasks, bug_count: bugs };
}

function publicRow(path: string, entry: DemoRow): DemoRow {
    if (path === "/vortflow/projects") return projectRecord(entry);
    if (path === plans) entry = testPlanSummary(entry);
    if (!workLists.includes(path) && path !== "/vortflow/work-items") {
        if (entry.owner_id || entry.maintainer_id) return { ...entry, owner_name: memberLabel(entry.owner_id), maintainer_name: memberLabel(entry.maintainer_id) };
        return entry;
    }
    const ownerId = entry.assignee_id === undefined ? entry.owner_id || "" : entry.assignee_id || "";
    const ownerName = memberLabel(ownerId);
    const project = findRow("/vortflow/projects", String(entry.project_id || ""));
    return {
        ...entry, assignee_name: ownerName, owner_name: ownerName, owner_id: ownerId, project_name: project?.name || "",
        iteration_name: findRow("/vortflow/iterations", entry.iteration_id)?.name || "",
        version_name: findRow("/vortflow/versions", entry.version_id)?.name || "",
    };
}

function listResponse(path: string, query: URLSearchParams, records = rows(path)) {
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
    if (path === "/vortflow/reminder-settings") {
        const ids = new Set(rows("/vortflow/projects").map(project => project.id));
        return { items: rows(path).filter(row => ids.has(row.project_id)) };
    }
    if (path === "/members/simple" || path === "/chat/members") return listResponse("/admin/members", query);
    if (path === "/admin/contacts") return { contacts: rows("/admin/members") };
    if (path === "/admin/members/roles/list") {
        const roles = (staticReads[path] as { roles: DemoRow[] }).roles;
        const records = rows("/admin/members");
        return { roles: roles.map(role => ({ ...role, member_count: records.filter(row => row.roles?.includes(role.name)).length })) };
    }
    if (path === "/admin/schedules") return listResponse("/schedules", query);
    if (path === "/schedules/executors") return { executors: rows("/admin/members").filter(row => row.is_virtual) };
    if (path === "/reports/my-publications") return { publications: rows("/reports/publications") };
    if (path === "/reports/stats") return { total: rows("/reports").length, draft: 0, submitted: rows("/reports").length };
    if (path === "/knowledge/stats") {
        const docs = rows("/knowledge/documents");
        return { document_count: docs.length, ready_count: docs.length, chunk_count: docs.length, embedding_available: false };
    }
    if (path === "/cert/stats") return { total: rows("/cert/domains").length, ok: 1, warning: 0, expired: 0, error: 0, unchecked: 0 };
    if (path === "/vortgit/code-tasks/stats") {
        const tasks = rows("/vortgit/code-tasks");
        const count = (status: string) => tasks.filter(row => row.status === status).length;
        const success = count("success");
        return { total: tasks.length, success, failed: count("failed"), running: count("running"),
            success_rate: tasks.length ? Math.round(success * 100 / tasks.length) : 0,
            active_repos: new Set(tasks.map(row => row.repo_id).filter(Boolean)).size,
            this_week: tasks.filter(row => Date.parse(row.created_at) >= Date.now() - 7 * 86_400_000).length };
    }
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
        if (method === "POST" && action === "copy") {
            const { id: _id, number: _number, code: _code, created_at: _createdAt, updated_at: _updatedAt, ...fields } = entry;
            return publicRow(table, insertRow(table, { ...fields, title: entry.title + "（副本）" }));
        }
        if (method === "POST" && action === "transition") return changeRow(table, id, { state: data.target_state });
        if (method === "POST" && action === "reorder") {
            const relationKeys = group === "tasks" ? ["story_id", "parent_id"] : group === "bugs" ? ["story_id", "task_id"] : ["parent_id"];
            const patch: DemoRow = {};
            for (const key of relationKeys) if (Object.prototype.hasOwnProperty.call(data, key)) patch[key] = data[key] || null;
            if (typeof data.sort_order === "number") patch.sort_order = data.sort_order;
            return changeRow(table, id, patch);
        }
    }
    const project = /^\/vortflow\/projects\/([^/]+)\/star$/.exec(path);
    if (project) {
        const projectKey = project[1]!;
        if (["PUT", "DELETE"].includes(method)) {
            changeRow("/vortflow/projects", projectKey, { is_starred: method === "PUT" });
            return { ok: true, is_starred: method === "PUT" };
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
        if (path !== "/knowledge/documents" && path !== "/vortflow/document-links/with-upload") throw new DemoError(501, "此类文件需要服务器处理。");
        const file = body.get("file");
        if (!(file instanceof File) || file.size > 256_000 || !/\.(?:md|markdown|txt|text)$/i.test(file.name)) {
            throw new DemoError(400, "本地演示支持 250 KB 以内的 Markdown 或文本文件。");
        }
        data = { title: String(body.get("title") || file.name), folder_id: String(body.get("folder_id") || ""),
            entity_type: String(body.get("entity_type") || ""), entity_id: String(body.get("entity_id") || ""),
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
        const extra = getExtended(path, query);
        if (extra !== undefined) return extra;
        if (Object.prototype.hasOwnProperty.call(staticReads, path)) return staticReads[path];
    }
    if (method === "POST" && path === "/notifications/batch-read") {
        const selected = Array.isArray(data.notification_ids) ? data.notification_ids : [];
        const notifications = rows(path.replace("/batch-read", ""));
        writeRows("/notifications", notifications.map(row => data.all || selected.includes(row.id) ? { ...row, status: "read" } : row));
        return { success: true };
    }
    if (method === "POST" && path === "/knowledge/documents/text") return insertRow("/knowledge/documents", workspaceFields("/knowledge/documents", data));
    if (method === "PUT" && path === "/vortflow/reminder-settings/bulk") {
        const settingsPath = "/vortflow/reminder-settings";
        const ids = new Set(Array.isArray(data.project_ids) ? data.project_ids : []);
        const selected = rows("/vortflow/projects").filter(project => ids.has(project.id));
        const unselected = rows(settingsPath).filter(row => !ids.has(row.project_id)).map(row => ({ ...row, enabled: false }));
        const patch = {
            enabled: data.enabled === true, scenes: data.scenes || {}, work_days: data.work_days,
            near_deadline_days: data.near_deadline_days, ai_suggestion: data.ai_suggestion === true,
            skip_empty: data.skip_empty === true, min_threshold: data.min_threshold,
        };
        writeRows(settingsPath, [...unselected, ...selected.map(project => ({ ...patch, id: project.id, project_id: project.id }))]);
        return { ok: true };
    }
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
        const limit = Math.max(1, Math.min(50, Number(data.top_k) || 5));
        return { items: matches.slice(0, limit).map(row => ({ ...row, document_id: row.id, document_title: row.title, score: 1 })) };
    }
    const workspace = workspaceResponse(method, path, query, data);
    if (workspace !== undefined) return workspace;
    const testing = testPlanResponse(method, path, query, data);
    if (testing !== undefined) return testing;
    const nested = nestedResponse(method, path, query, data);
    if (nested !== undefined) return nested;
    if (path === "/admin/schedules" || path.startsWith("/admin/schedules/")) path = path.replace("/admin/schedules", "/schedules");
    if (editableLists.has(path) || Object.prototype.hasOwnProperty.call(listFields, path)) {
        if (method === "GET") return listResponse(path, query);
        if (method === "POST" && path === "/vortflow/projects") return createWorkspaceProject(data);
        if (method === "POST" && editableLists.has(path) && !["/chat/messages", "/notifications"].includes(path)) {
            const created = publicRow(path, insertRow(path, workspaceFields(path, data)));
            return path === "/admin/members" ? { ...created, member_id: created.id, success: true } : created;
        }
    }
    const slash = path.lastIndexOf("/");
    const collection = path.slice(0, slash);
    const id = path.slice(slash + 1);
    if (editableLists.has(collection)) {
        if (!id || id === "new") throw new DemoError(404, "该演示记录不存在。");
        if (method === "GET") {
            const entry = publicRow(collection, readRow(collection, id));
            if (collection === "/vortflow/projects") return { ...entry, demo_documents: projectDocuments(entry.id) };
            if (collection === "/knowledge/documents") return { ...entry, demo_related_items: documentWorkItems(entry.id) };
            return entry;
        }
        if (method === "PUT" || method === "PATCH") {
            if (collection === "/vortflow/projects") return publicRow(collection, updateWorkspaceProject(id, data));
            const updated = publicRow(collection, changeRow(collection, id, workspaceFields(collection, data, id)));
            return collection === "/admin/members" ? { ...updated, success: true } : updated;
        }
        if (method === "DELETE") return deleteWorkspaceRows(collection, [id]);
    }
    throw new DemoError(501, "该操作需要实际服务，公开演示仅使用浏览器本地数据。");
}
