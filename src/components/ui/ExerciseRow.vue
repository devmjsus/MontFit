<template>
    <div class="exercise-row" :class="{ expanded: isOpen }">
        <button
            class="row-header"
            @click="isOpen = !isOpen"
            :id="`exercise-${exercise.id}`"
        >
            <div class="row-left">
                <span class="row-num">{{
                    String(index + 1).padStart(2, "0")
                }}</span>
                <div class="row-info">
                    <span class="row-name">{{ exercise.name }}</span>
                    <div class="row-tags">
                        <span
                            class="tag"
                            v-for="m in exercise.muscles"
                            :key="m"
                            >{{ m }}</span
                        >
                    </div>
                </div>
            </div>
            <div class="row-right">
                <div class="sets-badge">
                    <span class="sets-val">{{ exercise.sets }}</span>
                    <span class="sets-lbl">series</span>
                </div>
                <div class="sets-badge">
                    <span class="sets-val">{{ exercise.reps }}</span>
                    <span class="sets-lbl">reps</span>
                </div>
                <svg
                    class="chevron"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </div>
        </button>

        <transition name="slide">
            <div class="row-body" v-if="isOpen">
                <div class="tip-block">
                    <span class="tip-icon">💡</span>
                    <p class="tip-text">{{ exercise.tip }}</p>
                </div>
            </div>
        </transition>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Exercise } from "@/types/exercise";

defineProps<{
    exercise: Exercise;
    index: number;
}>();

const isOpen = ref(false);
</script>

<style scoped>
.exercise-row {
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-lg);
    overflow: hidden;
    transition: border-color var(--t-fast) var(--ease-out);
}

.exercise-row:hover {
    border-color: var(--border-emphasis);
}

.exercise-row.expanded {
    border-color: var(--accent-dim);
}

.row-header {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--sp-4) var(--sp-5);
    gap: var(--sp-4);
    background: none;
    cursor: pointer;
    text-align: left;
}

.row-left {
    display: flex;
    align-items: center;
    gap: var(--sp-4);
    flex: 1;
    min-width: 0;
}

.row-num {
    font-family: var(--font-display);
    font-size: 11px;
    font-weight: 700;
    color: var(--text-muted);
    letter-spacing: 0.06em;
    flex-shrink: 0;
}

.row-info {
    display: flex;
    flex-direction: column;
    gap: var(--sp-1);
    min-width: 0;
}

.row-name {
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.row-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sp-1);
}

.tag {
    font-size: 10px;
    font-weight: 500;
    color: var(--text-muted);
    background: var(--surface-2);
    border: 1px solid var(--border-soft);
    border-radius: var(--r-full);
    padding: 1px 8px;
}

.row-right {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
    flex-shrink: 0;
}

.sets-badge {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
}

.sets-val {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 700;
    color: var(--accent);
    line-height: 1;
}

.sets-lbl {
    font-size: 9px;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
}

.chevron {
    color: var(--text-muted);
    transition: transform var(--t-base) var(--ease-out);
}

.expanded .chevron {
    transform: rotate(180deg);
}

.row-body {
    padding: var(--sp-4) var(--sp-5);
    border-top: 1px solid var(--border-soft);
}

.tip-block {
    display: flex;
    gap: var(--sp-3);
    align-items: flex-start;
    background: var(--surface-2);
    border-radius: var(--r-md);
    padding: var(--sp-4);
}

.tip-icon {
    font-size: 16px;
    flex-shrink: 0;
    margin-top: 1px;
}

.tip-text {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.6;
}

/* Slide transition */
.slide-enter-active,
.slide-leave-active {
    transition: all var(--t-base) var(--ease-out);
    overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
    opacity: 0;
    max-height: 0;
}

.slide-enter-to,
.slide-leave-from {
    opacity: 1;
    max-height: 200px;
}
</style>
