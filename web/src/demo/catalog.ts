import { demoDate, type DemoRow } from "./fixtures";
import { demoAccount } from "./mode";

export const channels: DemoRow[] = [
    { id: "web", name: "web", display_name: "网页工作台", description: "本地演示通道", type: "web", status: "configured", enabled: true },
    { id: "wecom", name: "wecom", display_name: "企业微信", description: "配置示例", type: "wecom", status: "unconfigured", enabled: false },
    { id: "feishu", name: "feishu", display_name: "飞书", description: "配置示例", type: "feishu", status: "unconfigured", enabled: false },
    { id: "dingtalk", name: "dingtalk", display_name: "钉钉", description: "配置示例", type: "dingtalk", status: "unconfigured", enabled: false },
];

export const plugins = [
    ["vortflow", "项目管理"], ["vortgit", "代码仓库"], ["knowledge", "知识库"], ["report", "汇报管理"],
    ["schedule", "定时任务"], ["vortsketch", "原型设计"], ["vortcert", "证书管理"], ["jenkins", "持续集成"],
].map(([name, display_name]) => ({
    id: name, name, display_name, description: "本地界面与示例数据", version: "0.13.0", source: "builtin",
    core: true, status: "enabled", enabled: true, installed: true, has_config: false, has_ui: true,
    has_api: true, tools: [], prompts_count: 0, tags: [],
}));

export const localSkills = [{
    id: "market-demo", slug: "release-checklist", name: "发布检查清单", displayName: "发布检查清单",
    author: "openvt-demo", type: "skill", description: "整理发布验证与回滚步骤的示例技能。",
    version: "1.0.0", tags: ["研发协作"], readme: "## 发布检查\n\n核对验收、检查发布状态、记录回滚步骤。",
    content: "先核对验收结果，再检查关键链路。", downloads: 0, stars: 0, updatedAt: demoDate,
}];

export const profile = { ...demoAccount, id: demoAccount.member_id, phone: "", bio: "本地演示账号" };
export const settings = {
    llm_primary_model_id: "model-demo", llm_fallback_model_ids: [], llm_models: [],
    cli_default_tool: "", cli_primary_model_id: "", cli_fallbacks: [], cli_fallback_model_ids: [], cli_global_skills: [],
    cli_tools: [], cli_tools_status: [], upstream_updates_enabled: false, auto_check_update: false,
    llm_provider: "openai", llm_model: "demo", llm_api_key: "", llm_api_base: "", llm_max_tokens: 4096, llm_timeout: 30,
};

const stateNames: Array<[string, string, string[]]> = [
    ["待处理", "todo", ["任务"]], ["进行中", "in_progress", ["任务", "需求"]], ["已完成", "done", ["任务", "需求"]],
    ["已提交", "submitted", ["需求"]], ["待评审", "review", ["需求"]], ["测试中", "testing", ["需求"]],
    ["待修复", "open", ["缺陷"]], ["修复中", "fixing", ["缺陷"]], ["已解决", "resolved", ["缺陷"]],
    ["已关闭", "closed", ["任务", "缺陷"]],
];
export const statuses = stateNames.map(([name, command, work_item_types], order) => ({
    id: "status-" + command, name, command, work_item_types, sort_order: order, icon: "", icon_color: "#2563eb", created_at: demoDate,
}));

export const previewMarkup = "<!doctype html><html lang='zh-CN'><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'><body style='margin:0;padding:32px;background:#f1f5f9;color:#0f172a;font-family:system-ui'><main style='padding:24px;border:1px solid #cbd5e1;background:white;border-radius:12px'><h1>任务详情原型</h1><p>示例工作项 · 研发协作示例</p><p>在原型设计中查看页面布局与状态。</p></main></body></html>";

export const staticReads: Record<string, unknown> = {
    "/auth/site-info": { is_demo: true, registration_enabled: false, demo_login_enabled: true },
    "/health": { version: "0.13.0", llm_healthy: false, llm_model: "", llm_error: "静态演示使用本地预设回复", update_available: false },
    "/platform/ui-extensions": { extensions: [] },
    "/admin/members/roles/list": { roles: [
        { id: 1, name: "admin", display_name: "管理员", source: "core", is_builtin: true, is_admin: true, member_count: 1, permissions: ["*"] },
        { id: 2, name: "member", display_name: "普通成员", source: "core", is_builtin: true, is_admin: false, member_count: 4, permissions: [] },
    ] },
    "/admin/members/permissions/list": { permissions: [] },
    "/admin/members/roles/skills": { items: [] },
    "/admin/members/virtual-stats": { stats: [] },
    "/admin/contacts/suggestions": { suggestions: [] },
    "/admin/reporting-relations": { relations: [] },
    "/admin/org-calendar": { entries: [], year: new Date().getFullYear() },
    "/admin/org-calendar/work-settings": { timezone: "Asia/Shanghai", work_start: "09:00", work_end: "18:00", work_days: "1,2,3,4,5", lunch_start: "12:00", lunch_end: "13:00" },
    "/admin/channel-bots": { bots: [] },
    "/admin/channel-bots/summary": { counts: {} },
    "/admin/channel-bots/credential-fields": { fields: {} },
    "/admin/webhooks/presets": [],
    "/admin/settings/cli-tools": [],
    "/admin/logs": { total: 1, logs: [{ id: "log-demo", timestamp: demoDate, level: "INFO", source: "demo", message: "本地演示工作台已就绪。" }] },
    "/admin/remote-nodes/docker/images": { images: [] },
    "/admin/remote-nodes/docker/image-status": { images: [] },
    "/admin/remote-nodes/docker/stats": { available: false, containers: [] },
    "/admin/upgrade/check": { current_version: "0.13.0", update_available: false },
    "/admin/upgrade/releases": [],
    "/admin/upgrade/backups": [],
    "/admin/marketplace/updates": { updates: [] },
    "/admin/marketplace/installed": localSkills.map(item => ({ ...item, enabled: true })),
    "/admin/skills/tags": { tags: ["协作"] },
    "/admin/skills/directories": { directories: [] },
    "/me/git-tokens": { tokens: [] },
    "/me/tokens": { tokens: [] },
    "/me/plugin-settings": { plugins: [] },
    "/me/notifications": { preferences: { system: { web: true }, task: { web: true }, team: { web: true }, vortflow: { web: true } } },
    "/vortflow/column-settings": {},
    "/vortflow/description-templates": { items: { 需求: "## 需求背景\n\n## 验收条件\n", 任务: "## 任务目标\n", 缺陷: "## 复现步骤\n\n## 预期结果\n" } },
    "/vortflow/events": { items: [], total: 0 },
    "/vortflow/members/workload": [],
    "/vortflow/reminder-settings": { items: [] },
    "/reports/reaction-phrases": { items: [] },
    "/reports/submission-stats": { items: [], stats: [] },
    "/reports/submission-detail": { items: [], submitted: [], not_submitted: [] },
    "/chat/unread-counts": { counts: {} },
    "/chat/session-info": { thinking_level: "off", total_input_tokens: 0, total_output_tokens: 0, message_count: 0 },
    "/chat/active-tasks": { tasks: [] },
    "/vortgit/coding-env/status": { available: false, ready: false, status: "unavailable" },
    "/cert/check-logs": { items: [], total: 0 },
    "/cert/deploy-logs": { items: [], total: 0 },
};
