import { channels, plugins, statuses } from "./catalog";
import { defaultStates, seed, type DemoRow } from "./fixtures";
import { demoAccount } from "./mode";

const storageKey = "openvt.pages.workspace.v1";
type Snapshot = Record<string, DemoRow[]>;
const revisionKey = "/demo/sample-revision";
const initialRows: Snapshot = { ...seed, "/vortflow/statuses": statuses, "/admin/channels": channels, "/admin/plugins": plugins };
export class DemoError extends Error {
    status: number;
    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

function readSnapshot(): Snapshot {
    try {
        const snapshot = JSON.parse(localStorage.getItem(storageKey) || "{}");
        if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) return {};
        if (!Array.isArray(snapshot[revisionKey])) {
            for (const [path, records] of Object.entries(initialRows)) {
                if (!Array.isArray(snapshot[path])) continue;
                const ids = new Set(snapshot[path].map((row: DemoRow) => row.id));
                snapshot[path].push(...records.filter(row => String(row.id).startsWith("sample-") && !ids.has(row.id)));
            }
            snapshot[revisionKey] = [{ id: 2 }];
        }
        return snapshot;
    } catch {
        return {};
    }
}

export function rows(path: string): DemoRow[] {
    const stored = readSnapshot()[path];
    return Array.isArray(stored) ? stored : structuredClone(initialRows[path] || []);
}

export function writeRows(path: string, records: DemoRow[]) {
    writeCollections({ [path]: records });
}

export function writeCollections(collections: Snapshot) {
    try {
        localStorage.setItem(storageKey, JSON.stringify({ ...readSnapshot(), ...collections, [revisionKey]: [{ id: 2 }] }));
    } catch {
        throw new DemoError(507, "浏览器空间不足或禁止本地存储，修改未保存。");
    }
}

// Credential and password fields are excluded from the public demo store.
export function withoutCredentials(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(withoutCredentials);
    if (value && typeof value === "object") {
        return Object.fromEntries(Object.entries(value).filter(([key]) =>
            !/(password|secret|api_key|authorization|credential|(^|_)token$|^__proto__$|^constructor$)/i.test(key),
        ).map(([key, item]) => [key, withoutCredentials(item)]));
    }
    return value;
}

export function findRow(path: string, id: string) {
    return rows(path).find(row => [row.id, row.name, row.key, row.session_id, row.job_id].some(value => value != null && String(value) === id));
}

export function readRow(path: string, id: string): DemoRow {
    const row = findRow(path, id);
    if (!row) throw new DemoError(404, "该演示记录不存在。");
    return row;
}

export function changeRow(path: string, id: string, patch: DemoRow | null) {
    const record = readRow(path, id);
    const records = rows(path);
    const index = records.findIndex(row => row.id === record.id);
    if (!patch) {
        records.splice(index, 1);
        writeRows(path, records);
        return { ok: true, success: true };
    }
    const cleaned = withoutCredentials(patch) as DemoRow;
    const updated = { ...record, ...cleaned, id: record.id, updated_at: new Date().toISOString() };
    records[index] = updated;
    writeRows(path, records);
    return updated;
}

export function makeRow(path: string, fields: DemoRow): DemoRow {
    const clean = withoutCredentials(fields) as DemoRow;
    const id = crypto.randomUUID();
    const time = new Date().toISOString();
    const group = path.split("/").pop() || "";
    const workItemType = group === "stories" ? "story" : group.slice(0, -1);
    let defaults: DemoRow = { description: "", created_at: time, updated_at: time, owner_id: demoAccount.member_id };
    if (Object.prototype.hasOwnProperty.call(defaultStates, group) && path.startsWith("/vortflow/")) {
        defaults = { ...defaults, owner_id: "", type: workItemType, state: defaultStates[group]?.[0], project_id: "", number: "VT-" + id.slice(0, 6).toUpperCase(),
            priority: 3, priority_score: 45, severity: 2, progress: 0, tags: [], collaborators: [], attachments: [], archived: false,
            creator_id: demoAccount.member_id, submitter_id: demoAccount.member_id, reporter_id: demoAccount.member_id };
    }
    if (path === "/admin/members") defaults = { ...defaults, member_id: id, roles: ["member"], departments: [],
        platform_accounts: {}, is_account: false, is_virtual: false, status: "active", avatar_url: "", posts: [] };
    if (path === "/knowledge/documents") defaults = { ...defaults, file_name: "", file_type: "QA", status: "ready", chunk_count: 1, folder_id: "", file_size: 0 };
    if (path === "/sketches") defaults = { ...defaults, page_count: 0, is_archived: false };
    if (path === "/schedules") defaults = { ...defaults, job_id: id, enabled: false, last_status: "pending", scope: "personal" };
    if (path === "/chat/sessions") {
        const timestamp = Math.floor(Date.now() / 1000);
        defaults = { ...defaults, session_id: id, target_type: "ai", target_id: "", title: "新对话", message_count: 0, created_at: timestamp, updated_at: timestamp };
    }
    if (path === "/reports") defaults = { ...defaults, status: "submitted", reporter_id: demoAccount.member_id, reporter_name: demoAccount.name };
    return { ...defaults, ...clean, id };
}

export function insertRow(path: string, fields: DemoRow) {
    const row = makeRow(path, fields);
    writeRows(path, [row, ...rows(path)]);
    return row;
}

function positive(value: string | null, fallback: number) {
    const number = Number(value);
    return Number.isFinite(number) && number > 0 ? Math.floor(number) : fallback;
}

export function listRows(records: DemoRow[], query: URLSearchParams) {
    const keyword = (query.get("keyword") || query.get("search") || query.get("q") || "").trim().toLowerCase();
    const projectIds = (query.get("project_ids") || query.get("project_id") || "").split(",").filter(Boolean);
    const states = (query.get("state") || "").split(",").filter(Boolean);
    const fields = ["status", "assignee_id", "owner_id", "report_type", "publication_id", "scope", "schedule_type",
        "last_status", "parent_id", "folder_id", "case_type", "module_id", "target_type", "work_item_type", "source", "level",
        "iteration_id", "version_id", "creator_id", "submitter_id", "priority", "latest_result"];
    const filtered = records.filter(row => {
        if (keyword && ![row.id, row.number, row.title, row.name, row.display_name, row.description, row.content, row.assignee_name]
            .some(value => String(value ?? "").toLowerCase().includes(keyword))) return false;
        if (projectIds.length && !projectIds.includes(row.project_id)) return false;
        if (states.length && !states.includes(row.state)) return false;
        if (query.get("archived") === "true" && !row.archived) return false;
        if (query.get("archived") === "false" && row.archived && query.get("include_archived") !== "true") return false;
        if (query.has("is_virtual") && row.is_virtual !== undefined && String(row.is_virtual) !== query.get("is_virtual")) return false;
        if (query.get("role") && Array.isArray(row.roles) && !row.roles.includes(query.get("role"))) return false;
        const department = query.get("department_id");
        if (department && Array.isArray(row.departments) && !row.departments.some((entry: DemoRow) => String(entry.id) === department)) return false;
        for (const field of fields) {
            const value = query.get(field);
            if (value && value !== "all" && row[field] !== undefined && String(row[field]) !== value) return false;
        }
        for (const field of ["parent_id", "folder_id"]) {
            if (query.has(field) && !query.get(field) && row[field]) return false;
        }
        return true;
    });
    const page = positive(query.get("page"), 1);
    const size = Math.min(200, positive(query.get("page_size") || query.get("size") || query.get("limit"), 200));
    const offset = query.has("offset") ? positive(query.get("offset"), 0) : (page - 1) * size;
    return { entries: filtered.slice(offset, offset + size), total: filtered.length, page, size };
}
