<template>
    <div class="training-view">
        <div class="view-hero">
            <div class="hero-content">
                <div class="hero-tag green">Tren Inferior y Core</div>
                <h1 class="view-title">Piernas · Pantorrillas · Abdomen</h1>
                <p class="view-desc">
                    La base de todo rendimiento. Piernas fuertes y core sólido
                    transfieren poder a cada movimiento.
                </p>
            </div>
            <div class="hero-illustration">
                <IllustrationLower />
            </div>
        </div>

        <div class="groups-container">
            <section
                v-for="group in lowerBodyGroups"
                :key="group.id"
                class="group-section"
            >
                <div class="group-header">
                    <span class="group-emoji">{{ group.emoji }}</span>
                    <div>
                        <h2 class="group-name">{{ group.name }}</h2>
                        <p class="group-count">
                            {{ group.exercises.length }} ejercicios
                        </p>
                    </div>
                    <div
                        class="group-dot"
                        :style="{ background: group.color }"
                    ></div>
                </div>
                <div class="exercises-list">
                    <ExerciseRow
                        v-for="(ex, i) in group.exercises"
                        :key="ex.id"
                        :exercise="ex"
                        :index="i"
                    />
                </div>
            </section>
        </div>
    </div>
</template>

<script setup lang="ts">
import ExerciseRow from "@/components/ui/ExerciseRow.vue";
import IllustrationLower from "@/components/illustrations/IllustrationLower.vue";
import { lowerBodyGroups } from "@/data/exercises";
</script>

<style scoped>
.training-view {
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
    color: var(--accent);
    background: var(--accent-dim);
    border: 1px solid rgba(249, 115, 22, 0.2);
    border-radius: var(--r-full);
    padding: 3px 12px;
    margin-bottom: var(--sp-3);
}

.hero-tag.green {
    color: var(--success);
    background: var(--success-dim);
    border-color: rgba(74, 222, 128, 0.2);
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

.groups-container {
    display: flex;
    flex-direction: column;
    gap: var(--sp-10);
}
.group-header {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
    margin-bottom: var(--sp-4);
}
.group-emoji {
    font-size: 22px;
}
.group-name {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.02em;
}
.group-count {
    font-size: 11px;
    color: var(--text-muted);
}
.group-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-left: auto;
}
.exercises-list {
    display: flex;
    flex-direction: column;
    gap: var(--sp-2);
}
</style>
