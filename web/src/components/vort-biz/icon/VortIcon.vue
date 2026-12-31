<script setup lang="ts">
/**
 * VortIcon - 项目业务图标组件
 *
 * 用于渲染 src/assets/icons/ 目录下的 SVG 图标
 * 支持子目录结构，如 im/up.svg -> name="im/up"
 *
 * @example
 * <vort-icon name="im/up" />
 * <vort-icon name="nav/menu" :size="24" color="#ff0000" />
 */
import { computed, defineAsyncComponent, type Component } from "vue";

export interface VortIconProps {
    /** 图标名称，对应 assets/icons/ 下的路径，如 'im/up' */
    name: string;
    /** 图标大小，默认 16px */
    size?: number | string;
    /** 图标颜色，默认 currentColor（继承字体颜色） */
    color?: string;
}

const props = withDefaults(defineProps<VortIconProps>(), {
    size: 16,
    color: "currentColor"
});

const icons = import.meta.glob<Component>("/src/assets/icons/**/*.svg", { import: "default" });

const iconComponent = computed(() => {
    const loadIcon = icons[`/src/assets/icons/${props.name}.svg`];
    return loadIcon ? defineAsyncComponent(loadIcon) : null;
});

// 计算样式
const iconStyle = computed(() => ({
    width: typeof props.size === "number" ? `${props.size}px` : props.size,
    height: typeof props.size === "number" ? `${props.size}px` : props.size,
    color: props.color
}));

// 开发环境下，图标不存在时输出警告
if (import.meta.env.DEV && !iconComponent.value) {
    console.warn(`[VortIcon] Icon "${props.name}" not found in assets/icons/`);
}
</script>

<template>
    <component :is="iconComponent" v-if="iconComponent" class="vort-icon" :style="iconStyle" aria-hidden="true" />
    <span v-else class="vort-icon vort-icon--empty" :style="iconStyle" />
</template>

<style scoped>
.vort-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    flex-shrink: 0;
    /* 当图标组件根节点就是 <svg> 时，需要在根上设置 fill/stroke 才能吃到 currentColor */
    fill: currentColor;
    stroke: currentColor;
}

.vort-icon--empty {
    background-color: currentColor;
    opacity: 0.1;
    border-radius: 2px;
}

/* 确保 SVG 继承尺寸和颜色 */
.vort-icon :deep(svg) {
    width: 100%;
    height: 100%;
    fill: currentColor;
    stroke: currentColor;
}
</style>
