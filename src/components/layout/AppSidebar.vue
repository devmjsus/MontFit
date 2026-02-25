<template>
    <aside class="sidebar">
        <!-- Logo -->
        <div class="sidebar-logo">
            <span class="logo-mark">M</span>
            <span class="logo-text">onFit</span>
        </div>

        <!-- Nav -->
        <nav class="sidebar-nav">
            <p class="nav-label">General</p>
            <router-link
                to="/"
                class="nav-item"
                :class="{ active: route.name === 'home' }"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                </svg>
                <span>Dashboard</span>
            </router-link>

            <p class="nav-label" style="margin-top: var(--sp-6)">
                Entrenamiento
            </p>
            <router-link
                to="/tren-superior"
                class="nav-item"
                :class="{ active: route.name === 'upper' }"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M6 4v16" />
                    <path d="M18 4v16" />
                    <path d="M6 8h12" />
                    <path d="M6 16h12" />
                </svg>
                <span>Tren Superior</span>
                <span class="nav-badge">Pecho · Bíceps · Hombros</span>
            </router-link>
            <router-link
                to="/parte-posterior"
                class="nav-item"
                :class="{ active: route.name === 'back' }"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path
                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                    />
                </svg>
                <span>Parte Posterior</span>
                <span class="nav-badge">Espalda · Tríceps · Antebrazos</span>
            </router-link>
            <router-link
                to="/tren-inferior"
                class="nav-item"
                :class="{ active: route.name === 'lower' }"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
                <span>Tren Inferior</span>
                <span class="nav-badge">Piernas · Core · Pantorrillas</span>
            </router-link>

            <p class="nav-label" style="margin-top: var(--sp-6)">
                Estilo de Vida
            </p>
            <router-link
                to="/nutricion"
                class="nav-item"
                :class="{ active: route.name === 'nutrition' }"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M12 2a10 10 0 1 0 10 10" />
                    <path d="M12 6v6l4 2" />
                </svg>
                <span>Nutrición</span>
            </router-link>
            <router-link
                to="/descanso"
                class="nav-item"
                :class="{ active: route.name === 'recovery' }"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <span>Descanso</span>
            </router-link>
        </nav>

        <!-- Footer -->
        <div class="sidebar-footer">
            <div class="footer-stat">
                <span class="footer-val">5</span>
                <span class="footer-lbl">Módulos</span>
            </div>
            <div class="footer-stat">
                <span class="footer-val accent">66</span>
                <span class="footer-lbl">Fuentes</span>
            </div>
        </div>
    </aside>
</template>

<script setup>
import { useRoute } from "vue-router";
const route = useRoute();
</script>

<style scoped>
.sidebar {
    width: 240px;
    min-height: 100vh;
    background: var(--canvas);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: var(--sp-6);
    position: sticky;
    top: 0;
    flex-shrink: 0;
}

.sidebar-logo {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-bottom: var(--sp-8);
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.03em;
}

.logo-mark {
    color: var(--accent);
}

.logo-text {
    color: var(--text-primary);
}

.sidebar-nav {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: var(--sp-1);
}

.nav-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: var(--sp-2);
    padding-left: var(--sp-3);
}

.nav-item {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
    padding: var(--sp-2) var(--sp-3);
    border-radius: var(--r-md);
    color: var(--text-secondary);
    font-size: 13.5px;
    font-weight: 500;
    transition:
        background var(--t-fast) var(--ease-out),
        color var(--t-fast) var(--ease-out);
    position: relative;
    flex-wrap: wrap;
}

.nav-item:hover {
    background: var(--surface-1);
    color: var(--text-primary);
}

.nav-item.active {
    background: var(--accent-dim);
    color: var(--accent);
}

.nav-item.active svg {
    color: var(--accent);
}

.nav-badge {
    display: block;
    width: 100%;
    font-size: 10px;
    color: var(--text-muted);
    padding-left: 29px;
    margin-top: -4px;
    line-height: 1.4;
}

.nav-item.active .nav-badge {
    color: rgba(249, 115, 22, 0.5);
}

.sidebar-footer {
    display: flex;
    gap: var(--sp-4);
    padding-top: var(--sp-6);
    border-top: 1px solid var(--border-soft);
    margin-top: var(--sp-6);
}

.footer-stat {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.footer-val {
    font-family: var(--font-display);
    font-size: 20px;
    font-weight: 700;
    color: var(--text-secondary);
}

.footer-val.accent {
    color: var(--accent);
}

.footer-lbl {
    font-size: 11px;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
}
</style>
