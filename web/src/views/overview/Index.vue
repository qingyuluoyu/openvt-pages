<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { Settings2 } from "lucide-vue-next";
import { useRouter } from "vue-router";
import { getDashboard } from "@/api";
import { useUserStore } from "@/stores";

import StatsWidget from "./widgets/StatsWidget.vue";
import TokenChartWidget from "./widgets/TokenChartWidget.vue";
import UsageChartWidget from "./widgets/UsageChartWidget.vue";
import RecentChatsWidget from "./widgets/RecentChatsWidget.vue";
import ShortcutsWidget from "./widgets/ShortcutsWidget.vue";
import ProjectSummaryWidget from "./widgets/ProjectSummaryWidget.vue";
import SystemInfoWidget from "./widgets/SystemInfoWidget.vue";
import WidgetCustomize from "./WidgetCustomize.vue";
import type { WidgetConfig } from "./WidgetCustomize.vue";

const router = useRouter();
const userStore = useUserStore();

// ---- 数据 ----

const llmConfigured = ref(true);

const stats = ref({
    agentStatus: "running",
    totalMessages: 0,
    totalContacts: 0,
    totalPlugins: 0,
    totalChannels: 0,
    totalInputTokens: 0,
    totalOutputTokens: 0,
    sessionUsage: [] as any[],
    recentMessages: [] as { user: string; content: string; time: string }[],
    activeSessions: 0,
});

onMounted(async () => {
    try {
        const res: any = await getDashboard();
        if (res) {
            Object.assign(stats.value, res);
            if (res.llmConfigured === false) llmConfigured.value = false;
        }
    } catch { /* fallback to defaults */ }
});

// ---- Widget 系统 ----

const STORAGE_KEY = "openvort_overview_widgets";

const defaultWidgets: WidgetConfig[] = [
    { id: "shortcuts", title: "快捷入口", description: "常用功能快速跳转", visible: true, span: "full" },
    { id: "stats", title: "统计卡片", description: "智能体状态、消息数、模型用量及插件和通道数量", visible: true, span: "full" },
    { id: "projectSummary", title: "项目管理概览", description: "需求、任务与缺陷的统计和进度", visible: true, span: "full" },
    { id: "tokenChart", title: "模型用量分布", description: "输入与输出用量占比", visible: true, span: "half" },
    { id: "usageChart", title: "会话用量前十", description: "按会话统计的模型用量", visible: true, span: "half" },
    { id: "recentChats", title: "最近对话", description: "最近的对话记录", visible: true, span: "half" },
    { id: "systemInfo", title: "系统信息", description: "版本、语言模型与系统管理入口", visible: true, span: "half" },
];

function loadWidgets(): WidgetConfig[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const saved: WidgetConfig[] = JSON.parse(raw);
            const definitions = new Map(defaultWidgets.map(widget => [widget.id, widget]));
            const knownIds = new Set(saved.map(w => w.id));
            const merged = saved.flatMap(({ id, visible, span }) => {
                const definition = definitions.get(id);
                return definition ? [{ ...definition, visible, span }] : [];
            });
            for (const dw of defaultWidgets) {
                if (!knownIds.has(dw.id)) merged.push({ ...dw });
            }
            return merged;
        }
    } catch { /* ignore */ }
    return JSON.parse(JSON.stringify(defaultWidgets));
}

const widgets = ref<WidgetConfig[]>(loadWidgets());

const visibleWidgets = computed(() => widgets.value.filter(w => w.visible));

const customizeOpen = ref(false);

function handleSaveWidgets(updated: WidgetConfig[]) {
    widgets.value = updated;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
</script>

<template>
    <div class="space-y-6">
        <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 md:px-5">
            <h1 class="text-xl font-semibold text-slate-900">工作台</h1>
            <VortButton size="small" @click="customizeOpen = true">
                <Settings2 :size="16" class="mr-1" /> 自定义布局
            </VortButton>
        </div>

        <VortAlert
            v-if="!llmConfigured"
            type="warning"
            show-icon
            message="AI 功能未配置"
            description="配置模型和访问密钥后即可使用 AI 对话。"
        >
            <template v-if="userStore.isAdmin" #action>
                <VortButton type="primary" size="small" @click="router.push('/ai-config')">去配置</VortButton>
            </template>
        </VortAlert>

        <!-- Widget 渲染区域 -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <template v-for="widget in visibleWidgets" :key="widget.id">
                <div :class="widget.span === 'full' ? 'lg:col-span-2' : ''">
                    <ShortcutsWidget v-if="widget.id === 'shortcuts'" />
                    <StatsWidget v-else-if="widget.id === 'stats'" :data="stats" />
                    <ProjectSummaryWidget v-else-if="widget.id === 'projectSummary'" />
                    <TokenChartWidget v-else-if="widget.id === 'tokenChart'"
                        :input-tokens="stats.totalInputTokens"
                        :output-tokens="stats.totalOutputTokens" />
                    <UsageChartWidget v-else-if="widget.id === 'usageChart'"
                        :session-usage="stats.sessionUsage" />
                    <RecentChatsWidget v-else-if="widget.id === 'recentChats'"
                        :messages="stats.recentMessages" />
                    <SystemInfoWidget v-else-if="widget.id === 'systemInfo'" />
                </div>
            </template>
        </div>

        <!-- 自定义抽屉 -->
        <WidgetCustomize
            :open="customizeOpen"
            :widgets="widgets"
            @update:open="customizeOpen = $event"
            @save="handleSaveWidgets"
        />
    </div>
</template>
