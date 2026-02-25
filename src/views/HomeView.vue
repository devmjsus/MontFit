<template>
    <div class="home">
        <!-- Header -->
        <div class="home-header">
            <div>
                <p class="greeting">Bienvenido a</p>
                <h1 class="brand"><span class="brand-accent">Mon</span>Fit</h1>
                <p class="subtitle">
                    Tu guía de entrenamiento basada en ciencia
                </p>
            </div>
            <div class="header-badge">
                <span class="badge-val">66</span>
                <span class="badge-lbl">fuentes científicas</span>
            </div>
        </div>

        <!-- Stats -->
        <section class="section">
            <h2 class="section-title">Resumen del Programa</h2>
            <div class="stats-grid">
                <StatRail
                    label="Grupos musculares"
                    value="9"
                    unit="grupos"
                    trend="accent"
                    trend-label="Completo"
                />
                <StatRail
                    label="Módulos de entrenamiento"
                    value="3"
                    unit="módulos"
                    trend="accent"
                    trend-label="Activo"
                />
                <StatRail
                    label="Ejercicios documentados"
                    value="18+"
                    unit="ejerc."
                    trend="up"
                    trend-label="Con técnica"
                />
                <StatRail
                    label="Fuentes de nutrición"
                    value="13"
                    unit="fuentes"
                    trend="up"
                    trend-label="Verificadas"
                />
            </div>
        </section>

        <!-- Training Modules -->
        <section class="section">
            <h2 class="section-title">Módulos de Entrenamiento</h2>
            <div class="modules-grid">
                <router-link
                    to="/tren-superior"
                    class="module-card"
                    id="module-upper"
                >
                    <div class="module-icon">🏋️</div>
                    <div class="module-content">
                        <h3 class="module-name">Tren Superior</h3>
                        <p class="module-desc">Pecho — Bíceps — Hombros</p>
                        <div class="module-footer">
                            <span class="module-count">8 ejercicios</span>
                            <span class="module-arrow">→</span>
                        </div>
                    </div>
                    <div class="module-accent upper"></div>
                </router-link>

                <router-link
                    to="/parte-posterior"
                    class="module-card"
                    id="module-back"
                >
                    <div class="module-icon">🦅</div>
                    <div class="module-content">
                        <h3 class="module-name">Parte Posterior</h3>
                        <p class="module-desc">
                            Espalda — Tríceps — Antebrazos
                        </p>
                        <div class="module-footer">
                            <span class="module-count">10 ejercicios</span>
                            <span class="module-arrow">→</span>
                        </div>
                    </div>
                    <div class="module-accent back"></div>
                </router-link>

                <router-link
                    to="/tren-inferior"
                    class="module-card"
                    id="module-lower"
                >
                    <div class="module-icon">🦵</div>
                    <div class="module-content">
                        <h3 class="module-name">Tren Inferior y Core</h3>
                        <p class="module-desc">
                            Piernas — Pantorrillas — Abdomen
                        </p>
                        <div class="module-footer">
                            <span class="module-count">9 ejercicios</span>
                            <span class="module-arrow">→</span>
                        </div>
                    </div>
                    <div class="module-accent lower"></div>
                </router-link>
            </div>
        </section>

        <!-- Life Modules -->
        <section class="section">
            <h2 class="section-title">Estilo de Vida</h2>
            <div class="life-grid">
                <router-link
                    to="/nutricion"
                    class="life-card"
                    id="life-nutrition"
                >
                    <span class="life-emoji">🥗</span>
                    <div>
                        <h3 class="life-title">Nutrición</h3>
                        <p class="life-desc">
                            Macros, timing y alimentos clave para el rendimiento
                        </p>
                    </div>
                    <span class="life-arrow">→</span>
                </router-link>
                <router-link
                    to="/descanso"
                    class="life-card"
                    id="life-recovery"
                >
                    <span class="life-emoji">🌙</span>
                    <div>
                        <h3 class="life-title">Descanso</h3>
                        <p class="life-desc">
                            Sueño, recuperación muscular y adaptaciones
                        </p>
                    </div>
                    <span class="life-arrow">→</span>
                </router-link>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import StatRail from "@/components/ui/StatRail.vue";
</script>

<style scoped>
.home {
    padding: var(--sp-8) var(--sp-10);
    max-width: 900px;
}

.home-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: var(--sp-12);
    padding-bottom: var(--sp-8);
    border-bottom: 1px solid var(--border);
}

.greeting {
    font-size: 13px;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: var(--sp-1);
}

.brand {
    font-size: 52px;
    font-family: var(--font-display);
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1;
    margin-bottom: var(--sp-2);
}

.brand-accent {
    color: var(--accent);
}

.subtitle {
    font-size: 14px;
    color: var(--text-secondary);
}

.header-badge {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    background: var(--accent-dim);
    border: 1px solid rgba(249, 115, 22, 0.2);
    border-radius: var(--r-lg);
    padding: var(--sp-4) var(--sp-5);
}

.badge-val {
    font-family: var(--font-display);
    font-size: 28px;
    font-weight: 700;
    color: var(--accent);
    line-height: 1;
}

.badge-lbl {
    font-size: 11px;
    color: rgba(249, 115, 22, 0.7);
}

.section {
    margin-bottom: var(--sp-10);
}

.section-title {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: var(--sp-4);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--sp-3);
}

.modules-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--sp-4);
}

.module-card {
    display: flex;
    flex-direction: column;
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-xl);
    padding: var(--sp-5);
    gap: var(--sp-3);
    position: relative;
    overflow: hidden;
    transition:
        border-color var(--t-base) var(--ease-out),
        transform var(--t-base) var(--ease-out);
}

.module-card:hover {
    border-color: var(--border-emphasis);
    transform: translateY(-2px);
}

.module-icon {
    font-size: 28px;
    line-height: 1;
}

.module-name {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 600;
    color: var(--text-primary);
}

.module-desc {
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 2px;
}

.module-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: var(--sp-2);
}

.module-count {
    font-size: 11px;
    color: var(--accent);
    font-weight: 600;
}

.module-arrow {
    font-size: 16px;
    color: var(--text-muted);
    transition:
        color var(--t-fast),
        transform var(--t-fast);
}

.module-card:hover .module-arrow {
    color: var(--accent);
    transform: translateX(3px);
}

.module-accent {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    transition: height var(--t-base);
}

.module-accent.upper {
    background: var(--accent);
}
.module-accent.back {
    background: #a78bfa;
}
.module-accent.lower {
    background: var(--success);
}

.module-card:hover .module-accent {
    height: 3px;
}

.life-grid {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
}

.life-card {
    display: flex;
    align-items: center;
    gap: var(--sp-4);
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-lg);
    padding: var(--sp-4) var(--sp-5);
    transition:
        border-color var(--t-fast),
        background var(--t-fast);
}

.life-card:hover {
    border-color: var(--border-emphasis);
    background: var(--surface-2);
}

.life-emoji {
    font-size: 24px;
    flex-shrink: 0;
}

.life-title {
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
}

.life-desc {
    font-size: 12px;
    color: var(--text-secondary);
    margin-top: 2px;
}

.life-arrow {
    margin-left: auto;
    color: var(--text-muted);
    font-size: 16px;
    transition:
        color var(--t-fast),
        transform var(--t-fast);
}

.life-card:hover .life-arrow {
    color: var(--accent);
    transform: translateX(3px);
}
</style>
