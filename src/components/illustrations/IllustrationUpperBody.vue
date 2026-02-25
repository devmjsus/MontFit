<!-- IllustrationUpperBody.vue — Nanobanana person doing bench press -->
<template>
    <svg
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="section-illustration"
        role="img"
        aria-label="Ilustración tren superior — press de banca"
    >
        <!-- Bench -->
        <rect
            x="60"
            y="145"
            width="200"
            height="14"
            rx="7"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="1.5"
        />
        <rect
            x="80"
            y="159"
            width="12"
            height="28"
            rx="4"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.06)"
            stroke-width="1"
        />
        <rect
            x="228"
            y="159"
            width="12"
            height="28"
            rx="4"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.06)"
            stroke-width="1"
        />

        <!-- Body (lying) -->
        <rect
            x="90"
            y="118"
            width="140"
            height="30"
            rx="15"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.12)"
            stroke-width="1.5"
        />

        <!-- Head -->
        <circle
            cx="240"
            cy="127"
            r="18"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.14)"
            stroke-width="1.5"
        />
        <!-- Face detail -->
        <circle cx="236" cy="125" r="2" fill="rgba(255,255,255,0.3)" />
        <path
            d="M234 131 Q240 134 246 131"
            stroke="rgba(255,255,255,0.3)"
            stroke-width="1.5"
            stroke-linecap="round"
        />

        <!-- Left arm up -->
        <line
            x1="110"
            y1="120"
            x2="94"
            y2="85"
            stroke="rgba(255,255,255,0.18)"
            stroke-width="10"
            stroke-linecap="round"
        />
        <!-- Right arm up -->
        <line
            x1="170"
            y1="120"
            x2="186"
            y2="85"
            stroke="rgba(255,255,255,0.18)"
            stroke-width="10"
            stroke-linecap="round"
        />

        <!-- Barbell bar -->
        <line
            x1="60"
            y1="82"
            x2="260"
            y2="82"
            stroke="#F0F0F5"
            stroke-width="5"
            stroke-linecap="round"
        />

        <!-- Left weight plate (orange accent) -->
        <rect x="52" y="65" width="18" height="34" rx="4" fill="#F97316" />
        <rect x="38" y="69" width="14" height="26" rx="3" fill="#FB923C" />
        <!-- Right weight plate -->
        <rect x="250" y="65" width="18" height="34" rx="4" fill="#F97316" />
        <rect x="268" y="69" width="14" height="26" rx="3" fill="#FB923C" />

        <!-- Hands grip -->
        <circle
            cx="94"
            cy="82"
            r="6"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.2)"
            stroke-width="1.5"
        />
        <circle
            cx="186"
            cy="82"
            r="6"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.2)"
            stroke-width="1.5"
        />

        <!-- Legs -->
        <rect
            x="72"
            y="140"
            width="52"
            height="18"
            rx="9"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.1)"
            stroke-width="1.5"
        />
        <!-- Feet on floor -->
        <line
            x1="72"
            y1="158"
            x2="64"
            y2="185"
            stroke="rgba(255,255,255,0.14)"
            stroke-width="9"
            stroke-linecap="round"
        />
        <line
            x1="124"
            y1="158"
            x2="132"
            y2="185"
            stroke="rgba(255,255,255,0.14)"
            stroke-width="9"
            stroke-linecap="round"
        />
        <!-- Shoes -->
        <rect
            x="52"
            y="182"
            width="22"
            height="8"
            rx="4"
            fill="#F97316"
            opacity="0.8"
        />
        <rect
            x="130"
            y="182"
            width="22"
            height="8"
            rx="4"
            fill="#F97316"
            opacity="0.8"
        />

        <!-- Label hint -->
        <text
            x="160"
            y="196"
            text-anchor="middle"
            font-size="10"
            fill="rgba(255,255,255,0.2)"
            font-family="Inter, sans-serif"
            letter-spacing="0.1em"
        >
            PRESS DE BANCA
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
