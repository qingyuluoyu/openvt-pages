<script setup lang="ts">
import { zhCN } from "@openvort/vort-ui";

const vortTheme = {
    token: {
        colorPrimary: "#1e50ba",
        borderRadius: 6
    }
};
</script>

<template>
    <VortConfigProvider :get-popup-container="true" :theme="vortTheme" :locale="zhCN">
        <router-view />
    </VortConfigProvider>
</template>
