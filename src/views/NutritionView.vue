<template>
    <div class="nutrition-view">
        <!-- Hero con ilustración -->
        <div class="view-hero">
            <div class="hero-content">
                <div class="hero-tag">Nutrición</div>
                <h1 class="view-title">Combustible para el Rendimiento</h1>
                <p class="view-desc">
                    La nutrición es la mitad del entrenamiento. Lo que comes
                    antes y después define cuánto progresas.
                </p>
            </div>
            <div class="hero-illustration">
                <IllustrationNutrition />
            </div>
        </div>

        <!-- Macros -->
        <section class="section">
            <h2 class="section-label">Macronutrientes Esenciales</h2>
            <div class="macro-grid">
                <div
                    class="macro-card"
                    v-for="macro in macros"
                    :key="macro.name"
                >
                    <span class="macro-icon">{{ macro.icon }}</span>
                    <div class="macro-info">
                        <h3 class="macro-name">{{ macro.name }}</h3>
                        <p class="macro-desc">{{ macro.desc }}</p>
                    </div>
                    <div class="macro-amount" :style="{ color: macro.color }">
                        <span class="amount-val">{{ macro.amount }}</span>
                        <span class="amount-unit">{{ macro.unit }}</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Timing -->
        <section class="section">
            <h2 class="section-label">Timing de Nutrientes</h2>
            <div class="timing-list">
                <div class="timing-item" v-for="t in timing" :key="t.time">
                    <div class="timing-dot" :class="t.type"></div>
                    <div class="timing-content">
                        <div class="timing-header">
                            <span class="timing-label">{{ t.time }}</span>
                            <span class="timing-badge" :class="t.type">{{
                                t.badge
                            }}</span>
                        </div>
                        <p class="timing-desc">{{ t.desc }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Key Foods -->
        <section class="section">
            <h2 class="section-label">Alimentos Clave</h2>
            <div class="foods-grid">
                <div
                    class="food-category"
                    v-for="cat in foodCategories"
                    :key="cat.name"
                >
                    <h3 class="food-cat-title">
                        {{ cat.icon }} {{ cat.name }}
                    </h3>
                    <ul class="food-list">
                        <li
                            v-for="food in cat.foods"
                            :key="food"
                            class="food-item"
                        >
                            {{ food }}
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import IllustrationNutrition from "@/components/illustrations/IllustrationNutrition.vue";

interface Macro {
    icon: string;
    name: string;
    desc: string;
    amount: string;
    unit: string;
    color: string;
}
interface TimingEntry {
    time: string;
    badge: string;
    desc: string;
    type: "pre" | "during" | "post";
}
interface FoodCategory {
    icon: string;
    name: string;
    foods: string[];
}

const macros: Macro[] = [
    {
        icon: "🥩",
        name: "Proteínas",
        desc: "Reparación y construcción muscular",
        amount: "1.6–2.2",
        unit: "g/kg peso corporal",
        color: "#F97316",
    },
    {
        icon: "🍚",
        name: "Carbohidratos",
        desc: "Energía primaria para entrenos intensos",
        amount: "4–7",
        unit: "g/kg en días de entreno",
        color: "#FBBF24",
    },
    {
        icon: "🥑",
        name: "Grasas",
        desc: "Hormonas, salud articular y absorción de vitaminas",
        amount: "0.8–1.2",
        unit: "g/kg peso corporal",
        color: "#4ADE80",
    },
];

const timing: TimingEntry[] = [
    {
        time: "2–3 horas antes",
        badge: "Pre-entreno",
        type: "pre",
        desc: "Comida completa: carbohidratos complejos + proteína. Evita grasas en exceso.",
    },
    {
        time: "30–60 min antes",
        badge: "Pre-entreno",
        type: "pre",
        desc: "Snack ligero: banana + proteína rápida o carbohidrato simple si el entreno es intenso.",
    },
    {
        time: "Durante el entreno",
        badge: "Intra-entreno",
        type: "during",
        desc: "Hidratación constante. En sesiones +90 min, electrolitos y carbohidratos rápidos.",
    },
    {
        time: "Primeros 30 min después",
        badge: "Post-entreno",
        type: "post",
        desc: "Ventana anabólica: proteína de rápida absorción + carbohidratos simples para reponer glucógeno.",
    },
    {
        time: "1–2 horas después",
        badge: "Post-entreno",
        type: "post",
        desc: "Comida completa balanceada: proteína + carbohidratos complejos + vegetales.",
    },
];

const foodCategories: FoodCategory[] = [
    {
        icon: "🏆",
        name: "Proteínas Premium",
        foods: [
            "Pechuga de pollo",
            "Atún en agua",
            "Huevos enteros",
            "Yogur griego",
            "Proteína whey",
            "Salmón",
        ],
    },
    {
        icon: "⚡",
        name: "Carbos para Entreno",
        foods: [
            "Arroz integral",
            "Avena",
            "Batata / Camote",
            "Plátano",
            "Pasta integral",
        ],
    },
    {
        icon: "🌱",
        name: "Grasas Saludables",
        foods: [
            "Aguacate",
            "Aceite de oliva",
            "Nueces",
            "Chía y linaza",
            "Aceite de coco",
        ],
    },
];
</script>

<style scoped>
.nutrition-view {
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
    color: #4ade80;
    background: rgba(74, 222, 128, 0.1);
    border: 1px solid rgba(74, 222, 128, 0.2);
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

.macro-grid {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
}

.macro-card {
    display: flex;
    align-items: center;
    gap: var(--sp-4);
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-lg);
    padding: var(--sp-4) var(--sp-5);
}

.macro-icon {
    font-size: 24px;
    flex-shrink: 0;
}
.macro-info {
    flex: 1;
}
.macro-name {
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
}
.macro-desc {
    font-size: 12px;
    color: var(--text-secondary);
    margin-top: 2px;
}
.macro-amount {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
}
.amount-val {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
}
.amount-unit {
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
    margin-top: 2px;
}

.timing-list {
    display: flex;
    flex-direction: column;
}

.timing-item {
    display: flex;
    gap: var(--sp-4);
    position: relative;
    padding-bottom: var(--sp-6);
}

.timing-item:last-child {
    padding-bottom: 0;
}

.timing-item:not(:last-child)::before {
    content: "";
    position: absolute;
    left: 7px;
    top: 16px;
    bottom: 0;
    width: 1px;
    background: var(--border);
}

.timing-dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 3px;
    border: 2px solid;
}
.timing-dot.pre {
    border-color: var(--accent);
    background: var(--accent-dim);
}
.timing-dot.during {
    border-color: var(--warning);
    background: rgba(251, 191, 36, 0.1);
}
.timing-dot.post {
    border-color: var(--success);
    background: var(--success-dim);
}

.timing-header {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
    margin-bottom: var(--sp-1);
}
.timing-label {
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
}
.timing-badge {
    font-size: 10px;
    font-weight: 600;
    border-radius: var(--r-full);
    padding: 1px 8px;
}
.timing-badge.pre {
    background: var(--accent-dim);
    color: var(--accent);
}
.timing-badge.during {
    background: rgba(251, 191, 36, 0.1);
    color: var(--warning);
}
.timing-badge.post {
    background: var(--success-dim);
    color: var(--success);
}
.timing-desc {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.6;
}

.foods-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--sp-4);
}
.food-category {
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--r-lg);
    padding: var(--sp-4);
}
.food-cat-title {
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: var(--sp-3);
}
.food-list {
    display: flex;
    flex-direction: column;
    gap: var(--sp-1);
}
.food-item {
    font-size: 12px;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: var(--sp-2);
}
.food-item::before {
    content: "";
    width: 4px;
    height: 4px;
    background: var(--accent);
    border-radius: 50%;
    flex-shrink: 0;
}
</style>
