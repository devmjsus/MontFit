<template>
    <div class="app-shell">
        <AppSidebar />
        <main class="app-main">
            <router-view v-slot="{ Component }">
                <transition name="fade" mode="out-in">
                    <component :is="Component" />
                </transition>
            </router-view>
        </main>
    </div>
</template>

<script setup>
import AppSidebar from "./components/layout/AppSidebar.vue";
</script>

<style scoped>
.app-shell {
    display: flex;
    min-height: 100vh;
    background: var(--canvas);
}

.app-main {
    flex: 1;
    min-width: 0;
    overflow-y: auto;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity var(--t-base) var(--ease-out);
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
