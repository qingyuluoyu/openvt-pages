<script setup lang="ts">
import { reactive, ref } from "vue";
import { isAxiosError } from "axios";
import { z } from "zod";
import { registerAccount, type SessionResponse } from "@/api";

const emit = defineEmits<{ success: [session: SessionResponse]; cancel: [] }>();
const form = reactive({ username: "", password: "", confirmation: "" });
const loading = ref(false);
const errorMessage = ref("");

const rules = z.object({
    username: z.string().trim().regex(/^[a-z0-9][a-z0-9_.-]{2,31}$/i, "请输入有效的用户名"),
    password: z.string()
        .min(8, "密码至少需要 8 个字符")
        .refine((value) => value.trim() && new TextEncoder().encode(value).length <= 72, "密码不得为空白或超过 72 字节"),
    confirmation: z.string().min(1, "请再输入一次密码"),
}).refine((values) => values.password === values.confirmation, {
    path: ["confirmation"],
    message: "两次输入的密码不一致",
});

async function submitRegistration() {
    if (loading.value) return;
    errorMessage.value = "";
    const result = rules.safeParse(form);
    if (!result.success) {
        errorMessage.value = result.error.issues[0]?.message ?? "请检查注册信息";
        return;
    }
    loading.value = true;
    try {
        emit("success", await registerAccount(result.data.username, result.data.password));
    } catch (error) {
        const detail: unknown = isAxiosError(error) ? error.response?.data?.detail : undefined;
        errorMessage.value = typeof detail === "string" ? detail : "注册失败，请稍后再试";
    } finally {
        loading.value = false;
    }
}
</script>

<template>
    <VortForm :model="form" :disabled="loading" layout="vertical" @finish="submitRegistration">
        <VortFormItem name="username" label="用户名" required>
            <VortInput v-model="form.username" autocomplete="username" size="large" :maxlength="32" />
            <p class="mt-1 text-xs text-gray-500">3–32 位，以字母或数字开头，可使用点、下划线和连字符。</p>
        </VortFormItem>
        <VortFormItem name="password" label="密码" required>
            <VortInputPassword v-model="form.password" autocomplete="new-password" size="large" placeholder="至少 8 个字符" />
        </VortFormItem>
        <VortFormItem name="confirmation" label="确认密码" required>
            <VortInputPassword v-model="form.confirmation" autocomplete="new-password" size="large" />
        </VortFormItem>
        <p v-if="errorMessage" role="alert" class="mb-3 text-sm text-red-600">{{ errorMessage }}</p>
        <VortButton html-type="submit" type="primary" block size="large" :loading="loading">
            注册并登录
        </VortButton>
        <VortButton class="mt-3" type="link" block :disabled="loading" @click="emit('cancel')">
            返回登录
        </VortButton>
    </VortForm>
</template>
