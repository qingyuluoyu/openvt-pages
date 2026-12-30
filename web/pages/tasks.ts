export const statuses = ["待处理", "进行中", "已完成"] as const;
export type Status = (typeof statuses)[number];

type WorkItem = {
    id: string;
    title: string;
    type: "需求" | "任务" | "缺陷";
    status: Status;
    priority: "高" | "中" | "低";
    owner: string;
    description: string;
};

export const workItems: readonly WorkItem[] = [
    { id: "VT-101", title: "梳理版本发布流程", type: "需求", status: "待处理", priority: "高", owner: "项目管理", description: "明确提测、验收、发布与回滚的负责人和交接条件。" },
    { id: "VT-102", title: "补齐移动端空状态", type: "任务", status: "待处理", priority: "中", owner: "交互设计", description: "为项目列表与通知中心补齐窄屏下的空状态设计。" },
    { id: "VT-103", title: "实现任务列表筛选", type: "任务", status: "进行中", priority: "高", owner: "前端开发", description: "支持按状态、优先级和关键词筛选，能随时还原为全部任务。" },
    { id: "VT-104", title: "修复长标题换行", type: "缺陷", status: "进行中", priority: "中", owner: "前端开发", description: "工作项标题较长时，仍可完整显示优先级和负责人。" },
    { id: "VT-105", title: "联调版本看板", type: "任务", status: "已完成", priority: "中", owner: "测试验证", description: "确认统计数字与工作项状态一致，补充空项目场景的验证。" },
    { id: "VT-106", title: "更新工作台导航", type: "任务", status: "已完成", priority: "低", owner: "交互设计", description: "统一侧栏导航与页面标题，验证键盘操作和移动端布局。" },
];
