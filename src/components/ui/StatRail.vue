<template>
    <div class="stat-rail">
        <span class="rail-label">{{ label }}</span>
        <div class="rail-center">
            <span class="rail-value">{{ value }}</span>
            <span class="rail-unit">{{ unit }}</span>
        </div>
        <span class="rail-trend" :class="trend">{{ trendLabel }}</span>
    </div>
</template>

<script setup>
defineProps({
    label: { type: String, required: true },
    value: { type: [String, Number], required: true },
    unit: { type: String, default: "" },
    trend: { type: String, default: "neutral" }, // 'up' | 'down' | 'neutral'
    trendLabel: { type: String, default: "" },
});
</script>

<style scoped>
.stat-rail {
    display: flex;
    align-items: center;
    gap: var(--sp-4);
    padding: var(--sp-4) var(--sp-5);
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-lg);
}

.rail-label {
    font-size: 12px;
    color: var(--text-secondary);
    font-weight: 500;
    flex: 1;
}

.rail-center {
    display: flex;
    align-items: baseline;
    gap: 3px;
}

.rail-value {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1;
}

.rail-unit {
    font-size: 11px;
    color: var(--text-muted);
}

.rail-trend {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: var(--r-full);
}

.rail-trend.up {
    background: var(--success-dim);
    color: var(--success);
}

.rail-trend.neutral {
    background: var(--surface-2);
    color: var(--text-muted);
}

.rail-trend.accent {
    background: var(--accent-dim);
    color: var(--accent);
}
</style>
