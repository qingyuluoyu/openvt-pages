import type { PluginFrontendConfig } from "@/types/plugin";

export default {
    id: "vortsketch",

    routes: [
        { path: "vortsketch", name: "vortsketch", component: () => import("./Index.vue"), meta: { title: "原型设计" } },
    ],

    menus: [
        { title: "原型设计", icon: "pencil-ruler", path: "/vortsketch" },
    ],
} satisfies PluginFrontendConfig;
