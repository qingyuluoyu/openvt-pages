<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { ArrowRight, ChevronDown, Columns3, LayoutDashboard, Search } from "lucide-vue-next";
import OpenvtBrand from "../src/components/OpenvtBrand.vue";
import logoUrl from "../public/logo.png";
import { statuses, workItems, type Status } from "./tasks";

const sourceUrl = import.meta.env.VITE_PAGES_SOURCE_URL;
const boardActive = ref(window.location.hash === "#board");
const query = ref("");
const status = ref<"全部" | Status>("全部");

const visibleTasks = computed(() => {
    const keyword = query.value.trim().toLowerCase();
    return workItems.filter(task => {
        const matchesKeyword = [task.id, task.title, task.owner].some(value => value.toLowerCase().includes(keyword));
        return matchesKeyword && (status.value === "全部" || status.value === task.status);
    });
});

const columns = computed(() =>
    statuses.map(name => ({ name, tasks: visibleTasks.value.filter(task => task.status === name) })),
);
const metrics = statuses.map(label => ({ label, count: workItems.filter(task => task.status === label).length }));
const completed = metrics.find(metric => metric.label === "已完成")?.count ?? 0;
const completion = Math.round(completed / workItems.length * 100);

function syncView() {
    boardActive.value = window.location.hash === "#board";
    document.title = boardActive.value ? "项目看板 · openvt" : "工作台演示 · openvt";
}

onMounted(() => {
    syncView();
    window.addEventListener("hashchange", syncView);
});
onUnmounted(() => window.removeEventListener("hashchange", syncView));
</script>

<template>
    <div class="min-h-screen lg:grid lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside class="border-b border-slate-200 bg-slate-50 px-4 py-4 lg:min-h-screen lg:border-r lg:border-b-0">
            <a href="#overview" class="inline-flex rounded-md" aria-label="openvt 工作台">
                <OpenvtBrand :icon-url="logoUrl" />
            </a>
            <nav aria-label="主导航" class="mt-4 flex gap-2 lg:mt-8 lg:flex-col">
                <a href="#overview" :aria-current="!boardActive ? 'page' : undefined"
                    class="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm"
                    :class="!boardActive ? 'bg-blue-100 font-semibold text-blue-900' : 'text-slate-600 hover:bg-slate-200'">
                    <LayoutDashboard :size="18" aria-hidden="true" /> 工作台
                </a>
                <a href="#board" :aria-current="boardActive ? 'page' : undefined"
                    class="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm"
                    :class="boardActive ? 'bg-blue-100 font-semibold text-blue-900' : 'text-slate-600 hover:bg-slate-200'">
                    <Columns3 :size="18" aria-hidden="true" /> 项目看板
                </a>
            </nav>
        </aside>

        <main class="mx-auto w-full max-w-[80rem] min-w-0 space-y-5 p-4 sm:p-6 lg:p-8">
            <header class="rounded-xl border border-slate-200 bg-white px-5 py-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h1 class="text-xl font-semibold">{{ boardActive ? "项目看板" : "工作台" }}</h1>
                    <span class="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">公开演示</span>
                </div>
                <p class="mt-2 text-sm text-slate-600">使用示例数据，可直接浏览并筛选工作项。</p>
            </header>

            <template v-if="!boardActive">
                <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <section class="rounded-xl border border-slate-200 bg-white p-4">
                        <h2 class="text-sm text-slate-600">工作项</h2>
                        <p class="mt-2 text-2xl font-semibold">{{ workItems.length }}</p>
                    </section>
                    <section v-for="metric in metrics" :key="metric.label" class="rounded-xl border border-slate-200 bg-white p-4">
                        <h2 class="text-sm text-slate-600">{{ metric.label }}</h2>
                        <p class="mt-2 text-2xl font-semibold">{{ metric.count }}</p>
                    </section>
                </div>
                <section class="rounded-xl border border-slate-200 bg-white p-5">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <h2 class="font-semibold">研发协作示例</h2>
                        <a href="#board" class="inline-flex items-center gap-1 rounded-md text-sm font-medium text-blue-800 hover:underline">
                            查看项目看板 <ArrowRight :size="16" aria-hidden="true" />
                        </a>
                    </div>
                    <div class="mt-5 flex justify-between text-sm text-slate-600">
                        <span>工作项完成度</span><span>{{ completed }} / {{ workItems.length }}</span>
                    </div>
                    <progress aria-label="工作项完成度" :value="completed" :max="workItems.length" class="mt-2 block h-2 w-full accent-blue-700">{{ completion }}%</progress>
                </section>
            </template>

            <section v-else aria-label="研发协作示例看板" class="space-y-4">
                <div class="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <label class="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm sm:min-w-52">
                        <Search :size="16" class="shrink-0 text-slate-500" aria-hidden="true" />
                        <input v-model="query" class="min-w-0 grow" type="search" aria-label="搜索工作项" placeholder="搜索标题、编号或负责人" />
                    </label>
                    <select v-model="status" aria-label="按状态筛选" class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                        <option value="全部">全部状态</option>
                        <option v-for="item in statuses" :key="item" :value="item">{{ item }}</option>
                    </select>
                </div>
                <p v-if="visibleTasks.length === 0" role="status" class="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
                    没有符合条件的工作项。
                    <button type="button" class="ml-1 rounded text-blue-800 underline" @click="query = ''; status = '全部'">清除筛选</button>
                </p>
                <div v-else class="grid gap-4 md:grid-cols-3">
                    <section v-for="column in columns" :key="column.name" class="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <h2 class="flex items-center justify-between px-1 text-sm font-semibold">
                            {{ column.name }}<span class="rounded-md bg-slate-200 px-2 py-0.5 text-xs text-slate-700">{{ column.tasks.length }}</span>
                        </h2>
                        <p v-if="!column.tasks.length" class="px-1 py-2 text-xs text-slate-600">暂无符合条件的工作项</p>
                        <details v-for="task in column.tasks" :key="task.id" class="group rounded-lg border border-slate-200 bg-white">
                            <summary class="cursor-pointer list-none rounded-lg p-3">
                                <span class="flex items-center justify-between gap-2 text-xs text-slate-600">
                                    {{ task.id }} · {{ task.type }}
                                    <ChevronDown :size="16" class="transition-transform group-open:rotate-180" aria-hidden="true" />
                                </span>
                                <span class="mt-1 block text-sm font-medium">{{ task.title }}</span>
                            </summary>
                            <div class="space-y-2 border-t border-slate-100 p-3 text-sm text-slate-700">
                                <p>{{ task.description }}</p>
                                <p class="text-xs text-slate-600">{{ task.owner }} · {{ task.priority }}优先级</p>
                            </div>
                        </details>
                    </section>
                </div>
            </section>

            <footer v-if="sourceUrl" class="flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-200 pt-3 text-xs text-slate-600">
                <span>openvt 基于 OpenVort 修改，采用 AGPL-3.0-or-later 许可证。</span>
                <a :href="sourceUrl" class="rounded text-blue-800 hover:underline">本页源码与许可证</a>
            </footer>
        </main>
    </div>
</template>
