<!-- IllustrationLower.vue — Nanobanana person doing barbell squat -->
<template>
    <svg
        viewBox="0 0 320 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="section-illustration"
        role="img"
        aria-label="Ilustración tren inferior — sentadilla"
    >
        <!-- Floor -->
        <line
            x1="40"
            y1="188"
            x2="280"
            y2="188"
            stroke="rgba(255,255,255,0.05)"
            stroke-width="1.5"
        />

        <!-- Squat rack (subtle) -->
        <rect
            x="58"
            y="50"
            width="8"
            height="140"
            rx="3"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.06)"
            stroke-width="1"
        />
        <rect
            x="254"
            y="50"
            width="8"
            height="140"
            rx="3"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.06)"
            stroke-width="1"
        />

        <!-- Legs (bent at 90°) -->
        <!-- Upper legs (thighs) -->
        <line
            x1="140"
            y1="148"
            x2="114"
            y2="174"
            stroke="rgba(255,255,255,0.2)"
            stroke-width="18"
            stroke-linecap="round"
        />
        <line
            x1="180"
            y1="148"
            x2="206"
            y2="174"
            stroke="rgba(255,255,255,0.2)"
            stroke-width="18"
            stroke-linecap="round"
        />
        <!-- Lower legs (shins) -->
        <line
            x1="114"
            y1="174"
            x2="120"
            y2="188"
            stroke="rgba(255,255,255,0.18)"
            stroke-width="14"
            stroke-linecap="round"
        />
        <line
            x1="206"
            y1="174"
            x2="200"
            y2="188"
            stroke="rgba(255,255,255,0.18)"
            stroke-width="14"
            stroke-linecap="round"
        />
        <!-- Shoes (orange) -->
        <rect
            x="104"
            y="184"
            width="28"
            height="10"
            rx="5"
            fill="#F97316"
            opacity="0.9"
        />
        <rect
            x="188"
            y="184"
            width="28"
            height="10"
            rx="5"
            fill="#F97316"
            opacity="0.9"
        />

        <!-- Torso (upright) -->
        <rect
            x="136"
            y="95"
            width="48"
            height="56"
            rx="22"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.13)"
            stroke-width="1.5"
        />

        <!-- Head -->
        <circle
            cx="160"
            cy="78"
            r="20"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.15)"
            stroke-width="1.5"
        />
        <!-- Face — focused look -->
        <line
            x1="152"
            y1="73"
            x2="158"
            y2="71"
            stroke="rgba(255,255,255,0.4)"
            stroke-width="1.5"
            stroke-linecap="round"
        />
        <line
            x1="162"
            y1="71"
            x2="168"
            y2="73"
            stroke="rgba(255,255,255,0.4)"
            stroke-width="1.5"
            stroke-linecap="round"
        />
        <path
            d="M154 83 Q160 86 166 83"
            stroke="rgba(255,255,255,0.25)"
            stroke-width="1.5"
            stroke-linecap="round"
        />

        <!-- Arms holding bar -->
        <line
            x1="136"
            y1="105"
            x2="100"
            y2="100"
            stroke="rgba(255,255,255,0.16)"
            stroke-width="10"
            stroke-linecap="round"
        />
        <line
            x1="184"
            y1="105"
            x2="220"
            y2="100"
            stroke="rgba(255,255,255,0.16)"
            stroke-width="10"
            stroke-linecap="round"
        />

        <!-- Barbell across shoulders -->
        <line
            x1="58"
            y1="100"
            x2="262"
            y2="100"
            stroke="#F0F0F5"
            stroke-width="5"
            stroke-linecap="round"
        />

        <!-- Left plates (orange) -->
        <rect x="66" y="82" width="14" height="36" rx="4" fill="#F97316" />
        <rect x="52" y="86" width="14" height="28" rx="3" fill="#FB923C" />
        <!-- Right plates -->
        <rect x="240" y="82" width="14" height="36" rx="4" fill="#F97316" />
        <rect x="254" y="86" width="14" height="28" rx="3" fill="#FB923C" />

        <!-- Depth indicator arrow -->
        <path
            d="M88 130 L80 148 L72 130"
            stroke="rgba(249,115,22,0.5)"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
        <text
            x="66"
            y="126"
            font-size="8"
            fill="rgba(249,115,22,0.5)"
            font-family="Inter"
            letter-spacing="0"
        >
            90°
        </text>

        <text
            x="160"
            y="204"
            text-anchor="middle"
            font-size="10"
            fill="rgba(255,255,255,0.2)"
            font-family="Inter, sans-serif"
            letter-spacing="0.1em"
        >
            SENTADILLA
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
