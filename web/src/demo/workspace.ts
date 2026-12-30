import type { DemoRow } from "./fixtures";
import { demoAccount } from "./mode";
import { changeRow, DemoError, findRow, insertRow, makeRow, readRow, rows, withoutCredentials, writeCollections, writeRows } from "./repository";
import { plans, removePlanCases } from "./test-plans";

const projects = "/vortflow/projects";
const members = "/admin/members";
const membership = "/demo/project-members";
const documents = "/knowledge/documents";
const folders = "/knowledge/folders";
const docLinks = "/vortflow/document-links";
const workLinks = "/vortflow/work-item-links";
const caseLinks = "/vortflow/test-case-links";
const testCases = "/vortflow/test-cases";
const comments = "/demo/work-comments";
const workTables = new Map([["story", "/vortflow/stories"], ["task", "/vortflow/tasks"], ["bug", "/vortflow/bugs"]]);
export const workLists = [...workTables.values()];

export function memberLabel(id: string) {
    return id ? findRow(members, id)?.name || "" : "";
}

function findWork(type: string, id: string) {
    const table = workTables.get(type);
    return table && id ? findRow(table, id) : undefined;
}

function requireWork(type: string, id: string) {
    const item = findWork(type, id);
    if (!item) throw new DemoError(404, "找不到该工作项。");
    return item;
}

export function documentWorkItems(documentId: string) {
    return rows(docLinks).filter(row => row.document_id === documentId).flatMap(link => {
        const item = findWork(link.entity_type, link.entity_id);
        if (!item) return [];
        return [{ id: item.id, type: link.entity_type, title: item.title, number: item.number, project_id: item.project_id,
            project_name: findRow(projects, item.project_id)?.name || "", assignee_name: memberLabel(item.assignee_id || item.owner_id) }];
    });
}

export function projectDocuments(projectId: string) {
    const ids = new Set(rows(docLinks).filter(link => findWork(link.entity_type, link.entity_id)?.project_id === projectId)
        .map(link => link.document_id));
    return rows(documents).filter(doc => ids.has(doc.id)).map(doc => ({ id: doc.id, title: doc.title, owner_name: memberLabel(doc.owner_id) }));
}

function projectMembership(method: string, projectId: string, memberId: string | undefined, data: DemoRow) {
    const project = readRow(projects, projectId);
    const records = rows(membership);
    if (method === "GET" && !memberId) {
        const roster = new Map(rows(members).map(member => [member.id, member]));
        const items = records.filter(row => row.project_id === projectId && roster.has(row.member_id));
        if (roster.has(project.owner_id) && !items.some(row => row.member_id === project.owner_id)) {
            items.unshift({ id: projectId + ":" + project.owner_id, project_id: projectId, member_id: project.owner_id, role: "owner" });
        }
        return { items: items.map(row => ({ ...row, member_name: roster.get(row.member_id)?.name, avatar_url: roster.get(row.member_id)?.avatar_url })) };
    }
    const id = memberId || data.member_id;
    const existing = records.find(row => row.project_id === projectId && row.member_id === id);
    const roles = ["owner", "pm", "dev", "ui", "tester", "qa", "ops", "data", "member", "viewer"];
    const role = data.role || "member";
    if (method === "DELETE" && memberId) {
        if (project.owner_id === id) throw new DemoError(409, "请先变更项目负责人。");
        if (!existing) throw new DemoError(404, "该成员不在项目中。");
        return changeRow(membership, existing.id, null);
    }
    if ((method === "POST" && !memberId) || (method === "PUT" && memberId)) {
        readRow(members, id);
        if (!roles.includes(role)) throw new DemoError(400, "项目角色无效。");
        if (method === "POST" && existing) throw new DemoError(409, "该成员已在项目中。");
        if (existing) return changeRow(membership, existing.id, { role });
        if (method === "PUT" && project.owner_id !== id) throw new DemoError(404, "该成员不在项目中。");
        return insertRow(membership, { project_id: projectId, member_id: id, role });
    }
    return undefined;
}

export function createWorkspaceProject(data: DemoRow) {
    const { member_ids, ...fields } = workspaceFields(projects, data);
    const project = makeRow(projects, { status: "active", ...fields });
    const ids = new Set<string>(Array.isArray(member_ids) ? member_ids : []);
    if (project.owner_id) ids.add(project.owner_id);
    const links = [...ids].map(id => {
        readRow(members, id);
        return makeRow(membership, { project_id: project.id, member_id: id, role: id === project.owner_id ? "owner" : "member" });
    });
    writeCollections({ [projects]: [project, ...rows(projects)], [membership]: [...rows(membership), ...links] });
    return project;
}

export function updateWorkspaceProject(id: string, data: DemoRow) {
    const patch = workspaceFields(projects, data, id);
    const project = readRow(projects, id);
    if (!("owner_id" in patch) || project.owner_id === patch.owner_id) return changeRow(projects, id, patch);
    const updated = { ...project, ...(withoutCredentials(patch) as DemoRow), id: project.id, updated_at: new Date().toISOString() };
    const roster = rows(membership).map(row => {
        if (row.project_id !== project.id) return row;
        if (row.member_id === patch.owner_id) return { ...row, role: "owner" };
        return row.member_id === project.owner_id && row.role === "owner" ? { ...row, role: "member" } : row;
    });
    if (patch.owner_id && !roster.some(row => row.project_id === project.id && row.member_id === patch.owner_id)) {
        roster.push(makeRow(membership, { project_id: project.id, member_id: patch.owner_id, role: "owner" }));
    }
    writeCollections({ [projects]: rows(projects).map(row => row.id === project.id ? updated : row), [membership]: roster });
    return updated;
}

function matchesEntity(row: DemoRow, type: string, id: string) {
    return row.entity_type === type && row.entity_id === id;
}

function documentLinks(method: string, action: string | undefined, query: URLSearchParams, data: DemoRow) {
    const links = rows(docLinks);
    if (method === "GET" && !action) {
        const docs = new Map(rows(documents).map(doc => [doc.id, doc]));
        const items = links.filter(row => matchesEntity(row, query.get("entity_type") || "", query.get("entity_id") || ""))
            .sort((a, b) => a.sort_order - b.sort_order).flatMap(link => {
                const doc = docs.get(link.document_id);
                return doc ? [{ link_id: link.id, document_id: doc.id, title: doc.title, file_type: doc.file_type, file_size: doc.file_size,
                    status: doc.status, sort_order: link.sort_order, created_at: link.created_at }] : [];
            });
        return { items };
    }
    if (method === "PUT" && action === "reorder") {
        const ids = Array.isArray(data.link_ids) ? data.link_ids : [];
        if (!ids.length) return { ok: true };
        const selected = ids.map(id => readRow(docLinks, id));
        const first = selected[0]!;
        if (new Set(ids).size !== ids.length || selected.some(link => !matchesEntity(link, first.entity_type, first.entity_id))) {
            throw new DemoError(400, "只能调整同一个工作项里的文档顺序。");
        }
        const orderedIds = [...ids, ...links.filter(link => matchesEntity(link, first.entity_type, first.entity_id) && !ids.includes(link.id))
            .sort((a, b) => a.sort_order - b.sort_order).map(link => link.id)];
        writeRows(docLinks, links.map(link => orderedIds.includes(link.id) ? { ...link, sort_order: orderedIds.indexOf(link.id) } : link));
        return { ok: true };
    }
    if (method === "DELETE" && action) return changeRow(docLinks, action, null);
    if (method !== "POST" || (action && !["with-doc", "with-upload"].includes(action))) return undefined;
    const work = requireWork(data.entity_type, data.entity_id);
    const related = links.filter(row => matchesEntity(row, data.entity_type, data.entity_id));
    if (!action && related.some(row => row.document_id === data.document_id)) throw new DemoError(409, "此工作项已关联该文档。");
    const changes: Record<string, DemoRow[]> = {};
    let doc: DemoRow;
    if (action) {
        const project = findRow(projects, work.project_id);
        const oldFolders = rows(folders);
        let folder = project && oldFolders.find(row => row.project_id === project.id);
        if (project && !folder) {
            folder = makeRow(folders, { name: project.name, parent_id: "", project_id: project.id });
            changes[folders] = [folder, ...oldFolders];
        }
        doc = makeRow(documents, documentFields({ title: requiredText(data.title, "文档标题"), content: data.content ?? "",
            file_name: data.file_name || "", folder_id: folder?.id || "", file_type: "md" }, false));
        changes[documents] = [doc, ...rows(documents)];
    } else {
        doc = readRow(documents, data.document_id);
    }
    const link = makeRow(docLinks, { document_id: doc.id, entity_type: data.entity_type, entity_id: data.entity_id,
        sort_order: Math.max(-1, ...related.map(row => row.sort_order)) + 1 });
    writeCollections({ ...changes, [docLinks]: [...links, link] });
    return { ok: true, id: link.id, link_id: link.id, document_id: doc.id, title: doc.title };
}

function workItemLinks(method: string, id: string | undefined, query: URLSearchParams, data: DemoRow) {
    const sameSide = (row: DemoRow, side: "source" | "target", type: string, itemId: string) =>
        row[side + "_type"] === type && row[side + "_id"] === itemId;
    if (method === "GET" && !id) {
        const type = query.get("entity_type") || "";
        const entityId = query.get("entity_id") || "";
        const items = rows(workLinks).flatMap(row => {
            const side = sameSide(row, "source", type, entityId) ? "target" : sameSide(row, "target", type, entityId) ? "source" : null;
            if (!side) return [];
            const peerType = row[side + "_type"];
            const peer = findWork(peerType, row[side + "_id"]);
            return peer ? [{ ...peer, assignee_name: memberLabel(peer.assignee_id), link_id: row.id, link_type: peerType }] : [];
        });
        return { items };
    }
    if (method === "POST" && !id) {
        const { source_type, source_id, target_type, target_id } = data;
        requireWork(source_type, source_id);
        requireWork(target_type, target_id);
        if (source_id === target_id && source_type === target_type) throw new DemoError(400, "不能关联工作项自身。");
        if (rows(workLinks).some(row =>
            (sameSide(row, "source", source_type, source_id) && sameSide(row, "target", target_type, target_id)) ||
            (sameSide(row, "target", source_type, source_id) && sameSide(row, "source", target_type, target_id)))) {
            throw new DemoError(409, "两个工作项已关联。");
        }
        return insertRow(workLinks, { source_type, source_id, target_type, target_id });
    }
    if (method === "DELETE" && id) return changeRow(workLinks, id, null);
    return undefined;
}

function testCaseLinks(method: string, id: string | undefined, query: URLSearchParams, data: DemoRow) {
    if (method === "GET" && !id) {
        const caseId = query.get("test_case_id");
        const entityId = query.get("entity_id");
        const items = rows(caseLinks).filter(row => (!caseId || row.test_case_id === caseId) &&
            (!entityId || matchesEntity(row, query.get("entity_type") || "", entityId))).flatMap(row => {
            const work = findWork(row.entity_type, row.entity_id);
            const test = findRow(testCases, row.test_case_id);
            return work && test ? [{ ...row, link_id: row.id, test_case_title: test.title, test_case_priority: test.priority,
                test_case_case_type: test.case_type, test_case_review_result: test.review_result,
                test_case_maintainer: memberLabel(test.maintainer_id), entity_title: work.title, entity_number: work.number,
                entity_state: work.state, entity_priority: work.priority }] : [];
        });
        return { items };
    }
    if (method === "POST" && !id) {
        const { test_case_id, entity_type, entity_id } = data;
        requireWork(entity_type, entity_id);
        readRow(testCases, test_case_id);
        if (rows(caseLinks).some(row => row.test_case_id === test_case_id && matchesEntity(row, entity_type, entity_id))) {
            throw new DemoError(409, "此工作项已关联该用例。");
        }
        return insertRow(caseLinks, { test_case_id, entity_type, entity_id });
    }
    if (method === "DELETE" && id) return changeRow(caseLinks, id, null);
    return undefined;
}

function checkFolder(id: string, parentId: string) {
    const visited = new Set([id]);
    let parent = parentId;
    while (parent) {
        if (visited.has(parent)) throw new DemoError(400, "不能将文件夹移入自身或下级目录。");
        visited.add(parent);
        parent = readRow(folders, parent).parent_id;
    }
}

function requiredText(value: unknown, label: string) {
    if (typeof value !== "string" || !value.trim()) throw new DemoError(400, "请输入" + label + "。");
    return value.trim();
}

function documentFields(data: DemoRow, validateFolder = true) {
    const patch = { ...data };
    if ("title" in patch) patch.title = requiredText(patch.title, "文档标题");
    if ("content" in patch) {
        if (typeof patch.content !== "string") throw new DemoError(400, "文档内容必须为文本。");
        patch.file_size = new TextEncoder().encode(patch.content).length;
        if (patch.file_size > 256_000) throw new DemoError(400, "本地文档最大为 250 KB。");
        patch.chunk_count = patch.content.trim() ? 1 : 0;
    }
    if (validateFolder && patch.folder_id) readRow(folders, patch.folder_id);
    return patch;
}

export function workspaceFields(path: string, data: DemoRow, id?: string) {
    if (path === documents) {
        if (!id) requiredText(data.title, "文档标题");
        return documentFields(data);
    }
    if (path === folders) {
        if (data.parent_id) checkFolder(id || "", data.parent_id);
        return !id || "name" in data ? { ...data, name: requiredText(data.name, "文件夹名称") } : data;
    }
    if ([projects, members, ...workLists].includes(path)) {
        const key = workLists.includes(path) ? "title" : "name";
        const patch = !id || key in data ? { ...data, [key]: requiredText(data[key], path === projects ? "项目名称" : path === members ? "成员姓名" : "工作项标题") } : data;
        if (path !== members) {
            if (patch.project_id) readRow(projects, patch.project_id);
            for (const field of ["owner_id", "assignee_id"]) if (patch[field]) readRow(members, patch[field]);
        }
        return patch;
    }
    return data;
}

function moveKnowledge(data: DemoRow) {
    const target = data.target_folder_id || "";
    const folderIds = Array.isArray(data.folder_ids) ? data.folder_ids : [];
    const documentIds = Array.isArray(data.document_ids) ? data.document_ids : [];
    if (target) readRow(folders, target);
    for (const id of folderIds) { readRow(folders, id); checkFolder(id, target); }
    for (const id of documentIds) readRow(documents, id);
    writeCollections({
        [folders]: rows(folders).map(row => folderIds.includes(row.id) ? { ...row, parent_id: target } : row),
        [documents]: rows(documents).map(row => documentIds.includes(row.id) ? { ...row, folder_id: target } : row),
    });
    return { ok: true };
}

export function deleteWorkspaceRows(path: string, ids: string[]) {
    if (!ids.length) return { ok: true, success: true, deleted: 0 };
    if (path === members && ids.includes(demoAccount.member_id)) throw new DemoError(403, "请保留用于进入站点的演示账号。");
    const deleted = new Set(ids.map(id => readRow(path, id).id));
    const changes: Record<string, DemoRow[]> = {};
    const current = (table: string) => changes[table] ?? rows(table);
    const remove = (table: string, predicate: (row: DemoRow) => boolean) => { changes[table] = current(table).filter(row => !predicate(row)); };
    const clear = (table: string, fields: string[], removed: Set<string>) => {
        changes[table] = current(table).map(row => {
            const empty = fields.filter(field => removed.has(row[field]));
            return empty.length ? { ...row, ...Object.fromEntries(empty.map(field => [field, ""])) } : row;
        });
    };
    remove(path, row => deleted.has(row.id));
    if (path === folders) {
        const parent = (id: string) => readRow(folders, id).parent_id || "";
        changes[folders] = current(folders).map(row => deleted.has(row.parent_id) ? { ...row, parent_id: parent(row.parent_id) } : row);
        changes[documents] = current(documents).map(row => deleted.has(row.folder_id) ? { ...row, folder_id: parent(row.folder_id) } : row);
    }
    if (path === documents) remove(docLinks, row => deleted.has(row.document_id));
    if (path === members) {
        remove(membership, row => deleted.has(row.member_id));
        for (const table of [...workLists, projects, documents, folders, "/vortflow/iterations", "/vortflow/versions", testCases, "/vortflow/test-plans"]) {
            clear(table, ["assignee_id", "owner_id", "developer_id", "maintainer_id", "pm_id", "tester_id"], deleted);
        }
        for (const table of workLists) changes[table] = current(table).map(row => Array.isArray(row.collaborators)
            ? { ...row, collaborators: row.collaborators.filter((member: DemoRow | string) => !deleted.has(typeof member === "string" ? member : member.member_id || member.id)) }
            : row);
    }
    if (path === projects) {
        remove(membership, row => deleted.has(row.project_id));
        const projectStories = new Set(current(workLists[0]!).filter(row => deleted.has(row.project_id)).map(row => row.id));
        const projectTasks = new Set(current(workLists[1]!).filter(row => deleted.has(row.project_id) || projectStories.has(row.story_id)).map(row => row.id));
        const related = (row: DemoRow) => deleted.has(row.project_id) || projectStories.has(row.story_id) || projectTasks.has(row.task_id);
        for (const table of [...workLists, "/vortflow/iterations", "/vortflow/versions", "/vortflow/test-plans", testCases, "/vortflow/test-modules", "/vortflow/test-reports"]) {
            remove(table, related);
        }
        for (const table of [folders, "/vortgit/repos", "/sketches"]) clear(table, ["project_id"], deleted);
    }
    if (workLists.includes(path)) {
        for (const table of workLists) clear(table, ["story_id", "task_id", "parent_id"], deleted);
    }
    if (["/vortflow/iterations", "/vortflow/versions"].includes(path)) {
        const field = path.endsWith("iterations") ? "iteration_id" : "version_id";
        for (const table of [...workLists, "/vortflow/test-plans"]) clear(table, [field], deleted);
    }
    if (path === projects || workLists.includes(path) || path === testCases) {
        const entities = new Map([...workTables].map(([type, table]) => [type, new Set(current(table).map(row => row.id))]));
        const exists = (type: string, id: string) => entities.get(type)?.has(id);
        const cases = new Set(current(testCases).map(row => row.id));
        remove(docLinks, row => !exists(row.entity_type, row.entity_id));
        remove(comments, row => !exists(row.entity_type, row.entity_id));
        remove(workLinks, row => !exists(row.source_type, row.source_id) || !exists(row.target_type, row.target_id));
        remove(caseLinks, row => !exists(row.entity_type, row.entity_id) || !cases.has(row.test_case_id));
    }
    if ([projects, testCases, plans].includes(path)) removePlanCases(changes);
    writeCollections(changes);
    return { ok: true, success: true, deleted: deleted.size };
}

function workComments(method: string, target: string, entityId: string | undefined, data: DemoRow) {
    if (entityId && ["GET", "POST"].includes(method)) {
        requireWork(target, entityId);
        const records = rows(comments).filter(row => matchesEntity(row, target, entityId));
        if (method === "GET") return { items: records.map(row => {
            const parent = records.find(item => item.id === row.parent_id);
            return { ...row, author_name: memberLabel(row.author_id), parent_author_id: parent?.author_id, parent_content: parent?.content?.slice(0, 200) };
        }) };
        if (data.parent_id && !records.some(row => row.id === data.parent_id)) throw new DemoError(404, "找不到要回复的评论。");
        return insertRow(comments, { entity_type: target, entity_id: entityId, content: requiredText(data.content, "评论内容"),
            mentions: data.mentions || [], parent_id: data.parent_id || null, author_id: demoAccount.member_id });
    }
    if (method === "PATCH" && !entityId) return changeRow(comments, target, { content: requiredText(data.content, "评论内容"), mentions: data.mentions || [] });
    if (method === "DELETE" && !entityId) return changeRow(comments, target, null);
    return undefined;
}

export function workspaceResponse(method: string, path: string, query: URLSearchParams, data: DemoRow) {
    const project = /^\/vortflow\/projects\/([^/]+)\/members(?:\/([^/]+))?$/.exec(path);
    if (project) return projectMembership(method, project[1]!, project[2], data);
    const link = /^\/vortflow\/(document-links|work-item-links|test-case-links)(?:\/([^/]+))?$/.exec(path);
    if (link?.[1] === "document-links") return documentLinks(method, link[2], query, data);
    if (link?.[1] === "work-item-links") return workItemLinks(method, link[2], query, data);
    if (link?.[1] === "test-case-links") return testCaseLinks(method, link[2], query, data);
    const comment = /^\/vortflow\/comments\/([^/]+)(?:\/([^/]+))?$/.exec(path);
    if (comment) return workComments(method, comment[1]!, comment[2], data);
    if (method === "POST" && path === "/knowledge/move") return moveKnowledge(data);
    const reindex = /^\/knowledge\/documents\/([^/]+)\/reindex$/.exec(path);
    if (method === "POST" && reindex) {
        const row = readRow(documents, reindex[1]!);
        return changeRow(documents, row.id, { status: "ready", chunk_count: row.content?.trim() ? 1 : 0 });
    }
    const account = /^\/admin\/members\/([^/]+)\/toggle-account$/.exec(path);
    if (method === "POST" && account) {
        const member = readRow(members, account[1]!);
        if (member.id === demoAccount.member_id) throw new DemoError(403, "请保留演示账号的启用状态。");
        const isAccount = !member.is_account;
        changeRow(members, member.id, { is_account: isAccount });
        return { success: true, is_account: isAccount };
    }
    const batch = /^\/admin\/members\/batch\/(delete|enable-account|disable-account|assign-role|remove-role)$/.exec(path);
    if (method === "POST" && batch) {
        const ids: string[] = Array.isArray(data.ids) ? data.ids : [];
        if (batch[1] === "delete") return deleteWorkspaceRows(members, ids);
        const selected = new Set(ids.map(id => readRow(members, id).id));
        const roleChange = batch[1] === "assign-role" || batch[1] === "remove-role";
        if (roleChange && !["admin", "member"].includes(data.role)) throw new DemoError(400, "找不到该组织角色。");
        if (selected.has(demoAccount.member_id) && ["disable-account", "remove-role"].includes(batch[1]!)) {
            throw new DemoError(403, "请保留演示账号及其管理员权限。");
        }
        writeRows(members, rows(members).map(row => {
            if (!selected.has(row.id)) return row;
            if (!roleChange) return { ...row, is_account: batch[1] === "enable-account" };
            const roles = new Set<string>(row.roles || []);
            if (batch[1] === "assign-role") roles.add(data.role);
            else roles.delete(data.role);
            return { ...row, roles: [...roles] };
        }));
        return { success: true, updated: selected.size };
    }
    if (method === "POST" && path === "/vortflow/work-items/batch-archive") {
        const table = workTables.get(data.type);
        if (!table || !Array.isArray(data.ids)) throw new DemoError(400, "工作项类型或编号无效。");
        const ids = new Set(data.ids.map(id => readRow(table, id).id));
        writeRows(table, rows(table).map(row => ids.has(row.id) ? { ...row, archived: !!data.archived } : row));
        return { ok: true, updated: ids.size };
    }
    return undefined;
}
