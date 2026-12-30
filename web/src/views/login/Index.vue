<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useUserStore } from "@/stores";
import { sanitizeRedirect } from "@/utils/redirect";
import OpenvtBrand from "@/components/OpenvtBrand.vue";
import { User, Lock } from "lucide-vue-next";
import { message } from "@openvort/vort-ui";
import { isAxiosError } from "axios";
import { login, getSiteInfo, loginAsDemo, type SessionResponse } from "@/api";
import RegisterForm from "./RegisterForm.vue";
import { isPagesDemo, noticeUrl } from "@/demo/mode";

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

const demoEnabled = ref(false);
const registrationEnabled = ref(false);
const showingRegistration = ref(false);
const pending = ref<"login" | "demo" | null>(null);
const formData = reactive({
    userId: "",
    password: "",
});
const rememberMe = ref(false);

onMounted(async () => {
    try {
        const info = await getSiteInfo();
        demoEnabled.value = info.demo_login_enabled === true;
        registrationEnabled.value = info.registration_enabled === true;
    } catch {
        // Keep password login available if the site capabilities could not load.
    }
});

function enterWorkspace(session: SessionResponse) {
    userStore.setToken(session.token);
    userStore.setUserInfo(session.user);
    userStore.setMustChangePassword(session.must_change_password);
    void router.replace(sanitizeRedirect(route.query.redirect));
}

async function signIn(mode: "login" | "demo") {
    if (pending.value) return;
    if (mode === "login" && (!formData.userId.trim() || !formData.password)) {
        message.error("请输入用户名和密码");
        return;
    }
    pending.value = mode;
    try {
        if (mode === "login") {
            enterWorkspace(await login(formData.userId, formData.password, rememberMe.value));
        } else {
            enterWorkspace(await loginAsDemo());
        }
    } catch (error) {
        const detail: unknown = isAxiosError(error) ? error.response?.data?.detail : undefined;
        message.error(typeof detail === "string" ? detail : "登录失败，请稍后再试");
    } finally {
        pending.value = null;
    }
}
</script>

<template>
    <main class="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 py-8">
        <div class="w-full max-w-[420px] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div class="mb-6 border-b border-slate-100 pb-5">
                <OpenvtBrand />
                <h1 class="mt-5 text-2xl font-semibold text-slate-900">{{ showingRegistration ? "注册账号" : "登录工作台" }}</h1>
            </div>
            <template v-if="isPagesDemo">
                <VortButton type="primary" block size="large" :loading="pending === 'demo'" @click="signIn('demo')">进入公开演示</VortButton>
                <p class="mt-3 text-center text-sm text-slate-600">无需账号，示例数据与操作保存在当前浏览器。</p>
            </template>
            <RegisterForm v-else-if="showingRegistration" @success="enterWorkspace" @cancel="showingRegistration = false" />
            <template v-else>
                <VortForm :model="formData" layout="vertical" @finish="signIn('login')" class="login-form">
                    <VortFormItem name="userId" required class="login-form-item">
                        <VortInput
                            v-model="formData.userId"
                            placeholder="用户名 / 用户 ID / 姓名"
                            aria-label="用户名、用户 ID 或姓名"
                            autocomplete="username"
                            size="large"
                        >
                            <template #prefix>
                                <User :size="16" class="text-gray-400" />
                            </template>
                        </VortInput>
                    </VortFormItem>
                    <VortFormItem name="password" required class="login-form-item">
                        <VortInputPassword
                            v-model="formData.password"
                            placeholder="密码"
                            aria-label="密码"
                            autocomplete="current-password"
                            size="large"
                        >
                            <template #prefix>
                                <Lock :size="16" class="text-gray-400" />
                            </template>
                        </VortInputPassword>
                    </VortFormItem>
                    <div class="flex items-center mb-2 -mt-4">
                        <VortCheckbox v-model:checked="rememberMe">保持登录</VortCheckbox>
                    </div>
                    <VortButton html-type="submit" type="primary" block size="large" :loading="pending === 'login'" :disabled="pending === 'demo'" class="!mt-4 !text-base font-medium">
                        登录
                    </VortButton>
                </VortForm>
                <div v-if="demoEnabled" class="mt-4">
                    <VortButton block size="large" :loading="pending === 'demo'" :disabled="pending === 'login'" @click="signIn('demo')">
                        以演示账号进入
                    </VortButton>
                    <p class="mt-2 text-center text-xs text-gray-500">只读体验，无需注册</p>
                </div>
                <VortButton v-if="registrationEnabled" type="link" block class="mt-3" :disabled="pending !== null" @click="showingRegistration = true">
                    注册账号
                </VortButton>
            </template>
        </div>

        <a :href="noticeUrl" class="mt-5 rounded text-xs text-slate-600 underline-offset-4 hover:underline">开源许可</a>
    </main>
</template>

<style scoped>
.login-form .login-form-item {
    margin-bottom: 36px;
}

</style>
