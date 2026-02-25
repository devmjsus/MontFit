<template>
    <div class="recovery-view">
        <div class="view-hero">
            <div class="hero-content">
                <div class="hero-tag">Descanso y Recuperación</div>
                <h1 class="view-title">El Músculo Crece en Reposo</h1>
                <p class="view-desc">
                    El entrenamiento es el estímulo. El descanso es donde sucede
                    la adaptación. Sin él, no hay progreso.
                </p>
            </div>
            <div class="hero-illustration">
                <IllustrationRecovery />
            </div>
        </div>

        <!-- Sleep Stats -->
        <section class="section">
            <h2 class="section-label">Sueño para el Rendimiento</h2>
            <div class="sleep-grid">
                <div class="sleep-hero-card">
                    <div class="sleep-number">7–9</div>
                    <div class="sleep-unit">horas por noche</div>
                    <p class="sleep-desc">
                        El tiempo mínimo recomendado para atletas. Durante el
                        sueño profundo se libera la hormona del crecimiento
                        (GH), crítica para la reparación muscular.
                    </p>
                </div>
                <div class="sleep-stats">
                    <div
                        class="sleep-stat"
                        v-for="stat in sleepStats"
                        :key="stat.label"
                    >
                        <span class="sleep-stat-icon">{{ stat.icon }}</span>
                        <div>
                            <p class="sleep-stat-val">{{ stat.val }}</p>
                            <p class="sleep-stat-lbl">{{ stat.label }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Recovery Tips -->
        <section class="section">
            <h2 class="section-label">Estrategias de Recuperación</h2>
            <div class="tips-grid">
                <div
                    class="tip-card"
                    v-for="tip in recoveryTips"
                    :key="tip.title"
                >
                    <div class="tip-header">
                        <span class="tip-icon">{{ tip.icon }}</span>
                        <h3 class="tip-title">{{ tip.title }}</h3>
                    </div>
                    <p class="tip-desc">{{ tip.desc }}</p>
                </div>
            </div>
        </section>

        <!-- Overtraining Warning -->
        <section class="section">
            <div class="warning-card">
                <div class="warning-header">
                    <span class="warning-icon">⚠️</span>
                    <h3 class="warning-title">Signos de Sobreentrenamiento</h3>
                </div>
                <div class="warning-signs">
                    <span
                        class="warning-sign"
                        v-for="sign in overtrain"
                        :key="sign"
                        >{{ sign }}</span
                    >
                </div>
                <p class="warning-note">
                    Si experimentas 3 o más de estos síntomas de forma
                    persistente, reduce la intensidad y prioriza el descanso
                    activo por al menos 7–10 días.
                </p>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import IllustrationRecovery from "@/components/illustrations/IllustrationRecovery.vue";

interface SleepStat {
    icon: string;
    val: string;
    label: string;
}
interface RecoveryTip {
    icon: string;
    title: string;
    desc: string;
}

const sleepStats: SleepStat[] = [
    { icon: "🌙", val: "REM", label: "Consolida memoria motora y técnica" },
    {
        icon: "💉",
        val: "GH↑",
        label: "Hormona de crecimiento: pico en sueño profundo",
    },
    { icon: "🧪", val: "Cortisol↓", label: "Disminuye con descanso adecuado" },
    { icon: "💪", val: "Testosterona↑", label: "Optimizada con 8h+ de sueño" },
];

const recoveryTips: RecoveryTip[] = [
    {
        icon: "🧘",
        title: "Descanso Activo",
        desc: "Caminar, nadar suave o yoga mantienen el flujo sanguíneo sin acumular fatiga adicional.",
    },
    {
        icon: "❄️",
        title: "Crioterapia / Baño Frío",
        desc: "Reduce inflamación aguda y DOMS. Temperatura ideal: 10–15°C por 10–15 minutos post-entreno.",
    },
    {
        icon: "🔥",
        title: "Foam Rolling",
        desc: "Libera adherencias fasciales. Combinar con estiramiento estático (30s+) para mantener rango de movimiento.",
    },
    {
        icon: "💧",
        title: "Hidratación",
        desc: "500ml por hora de ejercicio intenso. Añadir electrolitos en sesiones que superen los 60 minutos.",
    },
    {
        icon: "🥗",
        title: "Nutrición Post-Entreno",
        desc: "Ventana de 30 min: proteína rápida + carbohidratos simples para síntesis proteica y glucógeno.",
    },
    {
        icon: "📅",
        title: "Semana de Descarga",
        desc: "Deload cada 4–6 semanas: reduce volumen al 50–60%. Previene sobreentrenamiento y permite supercompensación.",
    },
];

const overtrain: string[] = [
    "Fatiga persistente",
    "Pérdida de fuerza",
    "Irritabilidad",
    "Insomnio",
    "Lesiones frecuentes",
    "Falta de motivación",
    "Rendimiento estancado",
    "Taquicardia en reposo",
];
</script>

<style scoped>
.recovery-view {
    padding: var(--sp-8) var(--sp-10);
    max-width: 860px;
}

.view-hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--sp-8);
    margin-bottom: var(--sp-10);
    padding-bottom: var(--sp-8);
    border-bottom: 1px solid var(--border);
}

.hero-content {
    flex: 1;
}

.hero-illustration {
    flex-shrink: 0;
    width: 220px;
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-xl);
    padding: var(--sp-4);
}

.hero-tag {
    display: inline-block;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #a78bfa;
    background: rgba(167, 139, 250, 0.1);
    border: 1px solid rgba(167, 139, 250, 0.2);
    border-radius: var(--r-full);
    padding: 3px 12px;
    margin-bottom: var(--sp-3);
}

.view-title {
    font-size: 36px;
    font-weight: 700;
    letter-spacing: -0.03em;
    margin-bottom: var(--sp-2);
}
.view-desc {
    font-size: 14px;
    color: var(--text-secondary);
    max-width: 380px;
}

.section {
    margin-bottom: var(--sp-10);
}
.section-label {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: var(--sp-4);
}

.sleep-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-4);
}

.sleep-hero-card {
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-xl);
    padding: var(--sp-6);
    display: flex;
    flex-direction: column;
    gap: var(--sp-2);
}

.sleep-number {
    font-family: var(--font-display);
    font-size: 56px;
    font-weight: 700;
    color: #a78bfa;
    line-height: 1;
    letter-spacing: -0.04em;
}

.sleep-unit {
    font-size: 12px;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
}
.sleep-desc {
    font-size: 12px;
    color: var(--text-secondary);
    line-height: 1.6;
    margin-top: var(--sp-2);
}

.sleep-stats {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
}

.sleep-stat {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-lg);
    padding: var(--sp-3) var(--sp-4);
}

.sleep-stat-icon {
    font-size: 18px;
}
.sleep-stat-val {
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 700;
    color: #a78bfa;
}
.sleep-stat-lbl {
    font-size: 11px;
    color: var(--text-secondary);
}

.tips-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--sp-3);
}

.tip-card {
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-lg);
    padding: var(--sp-5);
    transition: border-color var(--t-fast);
}

.tip-card:hover {
    border-color: var(--border-emphasis);
}

.tip-header {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
    margin-bottom: var(--sp-3);
}
.tip-icon {
    font-size: 20px;
}
.tip-title {
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
}
.tip-desc {
    font-size: 12.5px;
    color: var(--text-secondary);
    line-height: 1.65;
}

.warning-card {
    background: rgba(248, 113, 113, 0.05);
    border: 1px solid rgba(248, 113, 113, 0.2);
    border-radius: var(--r-xl);
    padding: var(--sp-6);
}

.warning-header {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
    margin-bottom: var(--sp-4);
}
.warning-icon {
    font-size: 20px;
}
.warning-title {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 600;
    color: var(--destructive);
}

.warning-signs {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sp-2);
    margin-bottom: var(--sp-4);
}

.warning-sign {
    font-size: 12px;
    background: rgba(248, 113, 113, 0.1);
    border: 1px solid rgba(248, 113, 113, 0.15);
    border-radius: var(--r-full);
    padding: 3px 10px;
    color: var(--destructive);
}

.warning-note {
    font-size: 12px;
    color: var(--text-secondary);
    line-height: 1.6;
    border-top: 1px solid rgba(248, 113, 113, 0.1);
    padding-top: var(--sp-4);
}
</style>
