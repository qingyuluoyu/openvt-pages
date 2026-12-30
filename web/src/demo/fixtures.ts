import { demoAccount } from "./mode";

export type DemoRow = Record<string, any>;
const date = (offset = 0) => new Date(Date.now() + offset * 86_400_000).toISOString();
export const demoDate = date();
const day = (offset = 0) => date(offset).slice(0, 10);
const team = { id: 1, name: "演示研发组", platform: "manual", parent_id: null, children: [] };

const member = (id: string, name: string, position: string, options: DemoRow = {}) => ({
    id, member_id: id, name, position, email: "", phone: "", bio: "", avatar_url: "", status: "active",
    department: team.name, dept: team.name, departments: [{ id: team.id, name: team.name, is_primary: true }],
    platform_accounts: {}, roles: ["member"], posts: [], is_account: true, is_virtual: false, created_at: demoDate,
    ...options,
});

export const members = [
    member(demoAccount.member_id, demoAccount.name, demoAccount.position, { roles: ["admin"] }),
    member("member-design", "设计同事", "交互设计"),
    member("member-dev", "开发同事", "前端开发"),
    member("member-qa", "测试同事", "测试验证"),
    member("member-ai", "项目协作助手", "AI 员工", { is_account: false, is_virtual: true, post: "project-assistant", posts: ["project-assistant"] }),
];

export const projectId = "project-demo";
export const iterationId = "iteration-demo";
export const versionId = "version-demo";
const projectName = "研发协作示例";
const overviewDoc = "## 演示项目\n\n在工作墙查看任务，使用需求、任务和缺陷页面增删改查。此文档和工作项都是本地示例。";

export const defaultStates: Record<string, string[]> = {
    stories: ["submitted", "review", "design", "pending_dev", "in_progress", "testing", "done", "released"],
    tasks: ["todo", "in_progress", "done", "closed"],
    bugs: ["open", "confirmed", "fixing", "resolved", "closed"],
};

const work = (type: string, id: string, title: string, state: string, owner: number, extra: DemoRow = {}) => ({
    id, number: id, code: id, title, type, state, description: "用于体验 openvt 项目协作流程的本地示例工作项。",
    project_id: projectId, project_name: projectName, iteration_id: iterationId, iteration_name: "演示迭代",
    version_id: versionId, assignee_id: members[owner]?.id, assignee_name: members[owner]?.name,
    owner_id: members[owner]?.id, owner_name: members[owner]?.name,
    creator_id: demoAccount.member_id, submitter_id: demoAccount.member_id, reporter_id: demoAccount.member_id,
    priority: 2, severity: 2, priority_score: 65, estimate_hours: 4, actual_hours: 1, progress: 30,
    archived: false, tags: ["演示"], attachments: [], collaborators: [], children: [],
    created_at: date(-5), updated_at: demoDate, plan_start: date(-2), deadline: date(5),
    ...extra,
});

const localDate = Math.floor(Date.now() / 1000);
export const seed: Record<string, DemoRow[]> = {
    "/admin/members": members,
    "/admin/departments": [team],
    "/vortflow/projects": [
        { id: projectId, name: projectName, description: "体验从需求到发布的研发协作流程。", owner_id: demoAccount.member_id,
            owner_name: demoAccount.name, status: "active", is_starred: true, start_date: day(-7), end_date: day(14), created_at: date(-7) },
        { id: "project-docs", name: "内部知识库示例", description: "沉淀项目规范与协作约定。", owner_id: "member-design", status: "active", created_at: date(-3) },
    ],
    "/vortflow/stories": [
        work("story", "VT-101", "梳理版本发布流程", "submitted", 0),
        work("story", "VT-107", "优化研发协作工作台", "in_progress", 1),
    ],
    "/vortflow/tasks": [
        work("task", "VT-102", "补齐移动端空状态", "todo", 1, { story_id: "VT-107" }),
        work("task", "VT-103", "实现任务列表筛选", "in_progress", 2, { story_id: "VT-107" }),
        work("task", "VT-105", "联调版本看板", "done", 3, { progress: 100, end_at: demoDate }),
        work("task", "VT-106", "更新工作台导航", "done", 1, { progress: 100, end_at: demoDate }),
    ],
    "/vortflow/bugs": [work("bug", "VT-104", "修复长标题换行", "fixing", 2, { developer_id: "member-dev" })],
    "/vortflow/iterations": [
        { id: iterationId, project_id: projectId, name: "演示迭代", goal: "完成工作台与版本看板联调。", owner_id: demoAccount.member_id,
            owner_name: demoAccount.name, status: "active", start_date: day(-4), end_date: day(8), estimate_hours: 24, actual_hours: 12, created_at: date(-5) },
    ],
    "/vortflow/versions": [
        { id: versionId, project_id: projectId, name: "v1.0.0", owner_id: demoAccount.member_id, description: "首个演示版本",
            status: "planning", planned_release_at: date(9), release_date: day(9), progress: 35, created_at: date(-4) },
    ],
    "/vortflow/tags": [{ id: "tag-demo", name: "演示", color: "#2563eb", sort_order: 0, work_item_types: ["需求", "任务", "缺陷"] }],
    "/vortflow/test-modules": [{ id: "test-module", name: "工作台", project_id: projectId, parent_id: null, sort_order: 0 }],
    "/vortflow/test-cases": [
        { id: "test-case", title: "按状态筛选工作项", project_id: projectId, module_id: "test-module", module_name: "工作台",
            case_type: "functional", priority: 1, maintainer_id: "member-qa", maintainer_name: "测试同事", precondition: "工作台有示例任务",
            steps: [{ action: "选择进行中", expected: "仅展示进行中的工作项" }], created_at: date(-3) },
    ],
    "/vortflow/test-plans": [
        { id: "test-plan", title: "工作台发布验收", project_id: projectId, description: "检查主要协作流程。", status: "draft",
            owner_id: "member-qa", owner_name: "测试同事", iteration_id: iterationId, iteration_name: "演示迭代", version_id: versionId,
            version_name: "v1.0.0", start_date: day(), end_date: day(8), total_cases: 1, executed_cases: 0, passed: 0,
            failed: 0, blocked: 0, skipped: 0, created_at: demoDate },
    ],
    "/vortflow/test-reports": [{ id: "test-report", title: "工作台演示验收报告", plan_id: "test-plan",
        project_id: projectId, summary: "已验证任务筛选和导航，记录为本地示例。", created_at: demoDate,
        snapshot: { plan: { title: "工作台发布验收", start_date: day(-1), end_date: day() },
            overview: { total_cases: 1, executed_cases: 1, passed: 1 }, case_result: { total: 1, passed: 1 } } }],
    "/knowledge/folders": [{ id: "folder-demo", name: "协作规范", description: "研发工作约定", parent_id: "" }],
    "/knowledge/documents": [
        { id: "doc-demo", title: "研发协作工作台使用指南", folder_id: "", file_name: "协作指南.md", file_type: "markdown", file_size: overviewDoc.length,
            content: overviewDoc, status: "ready", error_message: "", chunk_count: 1, owner_id: demoAccount.member_id, created_at: demoDate, updated_at: demoDate },
        { id: "doc-checklist", title: "发布检查清单", folder_id: "folder-demo", file_type: "QA", file_name: "", file_size: 0,
            content: "1. 完成验收。\n2. 记录回滚步骤。\n3. 同步发布结果。", status: "ready", chunk_count: 1, created_at: demoDate, updated_at: demoDate },
    ],
    "/vortgit/providers": [{ id: "git-demo", name: "演示 Git 平台", platform: "github", base_url: "https://git.example",
        api_base: "https://git.example/api", has_token: false, is_active: true, enabled: true, created_at: demoDate }],
    "/vortgit/repos": [{ id: "repo-demo", provider_id: "git-demo", name: "协作工作台", full_name: "demo/openvt",
        description: "使用示例数据的代码库。", language: "TypeScript", url: "", clone_url: "", repo_type: "frontend", default_branch: "main",
        project_id: projectId, project_name: projectName, enabled: true, created_at: demoDate }],
    "/vortgit/code-tasks": [{ id: "code-task-demo", task_id: "VT-103", task_description: "示例前端检查：检查任务列表响应式布局。",
        repo_id: "repo-demo", member_id: "member-dev", branch_name: "main", status: "success", cli_tool: "demo",
        files_changed: ["src/views/overview/Index.vue"], diff_summary: "示例输出：工作台布局检查通过。",
        duration_seconds: 12, pr_url: "", cli_stdout: "本地演示构建：检查通过", cli_stderr: "", created_at: date(-2) }],
    "/jenkins/instances": [{ id: "jenkins-demo", name: "示例构建服务", url: "https://ci.example", status: "online",
        enabled: true, is_default: true, description: "本地构建历史示例" }],
    "/sketches": [{ id: "sketch-demo", name: "任务详情原型", description: "演示一个可浏览的交互原型。", project_id: projectId,
        page_count: 1, is_archived: false, created_at: date(-2), updated_at: demoDate }],
    "/reports/publications": [{ id: "publication-demo", name: "演示研发周报", description: "记录进展和阻塞。",
        report_type: "weekly", repeat_cycle: "weekly", enabled: true, owner_id: demoAccount.member_id, owner_name: demoAccount.name,
        submitter_ids: [demoAccount.member_id], submitter_names: [demoAccount.name], submitter_count: 1, receiver_ids: [],
        receiver_names: [], whitelist_ids: [], whitelist_names: [], receiver_filters: {}, created_at: demoDate }],
    "/reports": [{ id: "report-demo", publication_id: "publication-demo", publication_name: "演示研发周报", title: "工作台研发进展",
        content: "已完成导航与任务筛选联调，下阶段验证发布回滚流程。", report_type: "weekly", report_date: day(), status: "submitted",
        reporter_id: demoAccount.member_id, reporter_name: demoAccount.name, is_read: false, submitted_at: demoDate, created_at: demoDate }],
    "/schedules": [{ id: "schedule-demo", job_id: "schedule-demo", name: "团队周报提醒", description: "计划配置示例",
        owner_id: demoAccount.member_id, scope: "personal", schedule_type: "cron", schedule: "0 17 * * 5", timezone: "Asia/Shanghai",
        action_type: "reminder", action_config: { message: "请提交本周周报" }, enabled: false, visible: true, last_status: "pending", created_at: demoDate }],
    "/cert/domains": [{ id: "domain-demo", domain: "app.example.com", name: "app.example.com", port: 443, status: "ok",
        expire_at: date(60), expires_at: date(60), days_left: 60, issuer: "示例签发机构", last_check_at: demoDate, created_at: demoDate }],
    "/cert/certificates": [{ id: "cert-demo", domain: "app.example.com", primary_domain: "app.example.com", domains: ["app.example.com"],
        status: "valid", expire_at: date(60), issuer: "示例签发机构", created_at: demoDate }],
    "/cert/dns-providers": [{ id: "dns-demo", name: "示例域名解析", provider: "cloudflare", provider_type: "cloudflare",
        api_key: "", api_secret: "", created_at: demoDate }],
    "/cert/deploy-targets": [{ id: "target-demo", name: "示例多租户入口", target_type: "local", domain_pattern: "*.example.com",
        enabled: false, config: {}, created_at: demoDate }],
    "/posts": [{ id: "post-demo", key: "project-assistant", name: "项目协作助手", description: "整理进度与发布清单。", icon: "bot",
        default_persona: "擅长整理项目进展。", default_auto_report: false, default_report_frequency: "weekly", enabled: true, created_at: demoDate }],
    "/work-assignments": [{ id: "assignment-demo", title: "整理示例发布检查清单", description: "本地演示任务。", status: "pending",
        executor_id: "member-ai", executor_name: "项目协作助手", assigner_id: demoAccount.member_id, created_at: demoDate }],
    "/admin/skills": [{ id: "skill-demo", name: "发布检查", description: "根据项目当前状态梳理下一步。", scope: "public",
        skill_type: "workflow", tags: ["协作"], enabled: true, content: "# 发布检查\n\n整理验收、发布和回滚步骤。", created_at: demoDate }],
    "/admin/models": [{ id: "model-demo", name: "演示模型配置", provider: "openai", model: "demo", api_key: "", api_base: "",
        enabled: true, max_tokens: 4096, timeout: 30, api_format: "auto" }],
    "/admin/voice-providers": [],
    "/admin/embedding-providers": [],
    "/admin/remote-nodes": [{ id: "node-demo", name: "示例工作节点", node_type: "docker", type: "docker", status: "stopped",
        description: "配置示例，未连接容器。", config: {}, created_at: demoDate }],
    "/admin/webhooks": [{ id: "event-demo", name: "demo-event", display_name: "示例事件回调", description: "显示事件配置与模板。",
        enabled: false, channel: "web", user_id: demoAccount.member_id, created_at: demoDate }],
    "/admin/agents": [{ id: "route-demo", name: "默认演示路由", model: "demo", channels: ["web"], users: [], enabled: true }],
    "/notifications": [{ id: "notice-demo", type: "system", source: "system", status: "pending", title: "欢迎体验 openvt",
        content: "演示数据保存在当前浏览器。", body: "演示数据保存在当前浏览器。", created_at: demoDate, data: {} }],
    "/chat/sessions": [{ id: "chat-demo", session_id: "chat-demo", title: "演示项目进展", target_type: "ai", target_id: "",
        updated_at: localDate, created_at: localDate, message_count: 2 }],
    "/chat/messages": [
        { id: "message-demo-1", session_id: "chat-demo", role: "user", content: "这个演示可以做什么？", timestamp: localDate - 60 },
        { id: "message-demo-2", session_id: "chat-demo", role: "assistant", content: "你可以浏览原版菜单、管理本地工作项并查看示例知识库。这里的回复为预设演示。", timestamp: localDate },
    ],
};
