<script setup lang="ts">
withDefaults(defineProps<{ compact?: boolean; iconUrl?: string }>(), {
    iconUrl: "/logo.png",
});
</script>

<template>
    <span class="inline-flex shrink-0 items-center gap-2.5">
        <img :src="iconUrl" alt="" class="size-9 shrink-0 rounded-lg" />
        <span v-if="!compact" class="text-xl font-bold tracking-tight text-slate-900">openvt</span>
    </span>
</template>
