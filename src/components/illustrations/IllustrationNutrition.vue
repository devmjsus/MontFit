<!-- IllustrationNutrition.vue — Nanobanana plate with food macro balance -->
<template>
    <svg
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="section-illustration"
        role="img"
        aria-label="Ilustración nutrición — macronutrientes"
    >
        <!-- Plate -->
        <circle
            cx="160"
            cy="108"
            r="78"
            fill="#141418"
            stroke="rgba(255,255,255,0.07)"
            stroke-width="2"
        />
        <circle
            cx="160"
            cy="108"
            r="64"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.05)"
            stroke-width="1"
        />

        <!-- Protein section (orange — big) -->
        <path
            d="M160 108 L160 44 A64 64 0 0 1 215 152 Z"
            fill="#F97316"
            opacity="0.85"
        />
        <!-- Carbs section (yellow) -->
        <path
            d="M160 108 L215 152 A64 64 0 0 1 108 152 Z"
            fill="#FBBF24"
            opacity="0.75"
        />
        <!-- Fats section (green) -->
        <path
            d="M160 108 L108 152 A64 64 0 0 1 160 44 Z"
            fill="#4ADE80"
            opacity="0.7"
        />

        <!-- Center circle overlay -->
        <circle
            cx="160"
            cy="108"
            r="32"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="1.5"
        />
        <text
            x="160"
            y="104"
            text-anchor="middle"
            font-size="9"
            fill="rgba(255,255,255,0.5)"
            font-family="Inter"
            letter-spacing="0.06em"
        >
            MACROS
        </text>
        <text
            x="160"
            y="118"
            text-anchor="middle"
            font-size="11"
            font-weight="700"
            fill="rgba(255,255,255,0.85)"
            font-family="Space Grotesk, sans-serif"
        >
            3:5:2
        </text>

        <!-- Macro labels -->
        <!-- Protein -->
        <circle
            cx="200"
            cy="68"
            r="16"
            fill="#1E1E26"
            stroke="rgba(249,115,22,0.4)"
            stroke-width="1.5"
        />
        <text
            x="200"
            y="64"
            text-anchor="middle"
            font-size="7"
            fill="#F97316"
            font-family="Inter"
            letter-spacing="0.04em"
            font-weight="600"
        >
            PROT
        </text>
        <text
            x="200"
            y="75"
            text-anchor="middle"
            font-size="8"
            fill="rgba(255,255,255,0.7)"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
        >
            40%
        </text>

        <!-- Carbs -->
        <circle
            cx="210"
            cy="162"
            r="16"
            fill="#1E1E26"
            stroke="rgba(251,191,36,0.4)"
            stroke-width="1.5"
        />
        <text
            x="210"
            y="158"
            text-anchor="middle"
            font-size="7"
            fill="#FBBF24"
            font-family="Inter"
            letter-spacing="0.04em"
            font-weight="600"
        >
            CARBS
        </text>
        <text
            x="210"
            y="169"
            text-anchor="middle"
            font-size="8"
            fill="rgba(255,255,255,0.7)"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
        >
            35%
        </text>

        <!-- Fats -->
        <circle
            cx="108"
            cy="162"
            r="16"
            fill="#1E1E26"
            stroke="rgba(74,222,128,0.4)"
            stroke-width="1.5"
        />
        <text
            x="108"
            y="158"
            text-anchor="middle"
            font-size="7"
            fill="#4ADE80"
            font-family="Inter"
            letter-spacing="0.04em"
            font-weight="600"
        >
            GRASAS
        </text>
        <text
            x="108"
            y="169"
            text-anchor="middle"
            font-size="8"
            fill="rgba(255,255,255,0.7)"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
        >
            25%
        </text>

        <!-- Fork and knife -->
        <line
            x1="54"
            y1="68"
            x2="54"
            y2="140"
            stroke="rgba(255,255,255,0.12)"
            stroke-width="4"
            stroke-linecap="round"
        />
        <line
            x1="50"
            y1="72"
            x2="50"
            y2="88"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="2"
            stroke-linecap="round"
        />
        <line
            x1="58"
            y1="72"
            x2="58"
            y2="88"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="2"
            stroke-linecap="round"
        />
        <!-- Knife -->
        <line
            x1="266"
            y1="68"
            x2="266"
            y2="140"
            stroke="rgba(255,255,255,0.12)"
            stroke-width="4"
            stroke-linecap="round"
        />
        <path
            d="M266 68 Q278 80 266 100"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="2"
            fill="none"
        />

        <text
            x="160"
            y="196"
            text-anchor="middle"
            font-size="10"
            fill="rgba(255,255,255,0.2)"
            font-family="Inter, sans-serif"
            letter-spacing="0.1em"
        >
            BALANCE DE MACROS
        </text>
    </svg>
</template>

<style scoped>
.section-illustration {
    width: 100%;
    max-width: 320px;
    height: auto;
}
</style>
