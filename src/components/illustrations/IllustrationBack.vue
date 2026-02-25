<!-- IllustrationBack.vue — Nanobanana person doing barbell row -->
<template>
    <svg
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="section-illustration"
        role="img"
        aria-label="Ilustración parte posterior — remo con barra"
    >
        <!-- Floor line -->
        <line
            x1="40"
            y1="182"
            x2="280"
            y2="182"
            stroke="rgba(255,255,255,0.05)"
            stroke-width="1.5"
        />

        <!-- Legs (bent at hips) -->
        <!-- Left leg -->
        <line
            x1="130"
            y1="182"
            x2="130"
            y2="142"
            stroke="rgba(255,255,255,0.16)"
            stroke-width="13"
            stroke-linecap="round"
        />
        <!-- Right leg -->
        <line
            x1="175"
            y1="182"
            x2="175"
            y2="142"
            stroke="rgba(255,255,255,0.16)"
            stroke-width="13"
            stroke-linecap="round"
        />
        <!-- Shoes -->
        <rect
            x="118"
            y="178"
            width="24"
            height="10"
            rx="5"
            fill="#F97316"
            opacity="0.8"
        />
        <rect
            x="163"
            y="178"
            width="24"
            height="10"
            rx="5"
            fill="#F97316"
            opacity="0.8"
        />

        <!-- Torso (bent forward ~45°) -->
        <rect
            x="115"
            y="100"
            width="80"
            height="44"
            rx="20"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.12)"
            stroke-width="1.5"
            transform="rotate(-40 155 122)"
        />

        <!-- Head -->
        <circle
            cx="202"
            cy="87"
            r="19"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.14)"
            stroke-width="1.5"
        />
        <!-- Face -->
        <circle cx="208" cy="84" r="2.5" fill="rgba(255,255,255,0.3)" />
        <!-- Determined expression -->
        <path
            d="M204 91 Q208 88 212 91"
            stroke="rgba(255,255,255,0.3)"
            stroke-width="1.5"
            stroke-linecap="round"
        />

        <!-- Left arm pulling up -->
        <line
            x1="132"
            y1="115"
            x2="110"
            y2="92"
            stroke="rgba(255,255,255,0.18)"
            stroke-width="11"
            stroke-linecap="round"
        />
        <!-- Right arm pulling up -->
        <line
            x1="158"
            y1="110"
            x2="136"
            y2="86"
            stroke="rgba(255,255,255,0.16)"
            stroke-width="11"
            stroke-linecap="round"
        />

        <!-- Barbell bar hanging down then pulled up -->
        <line
            x1="76"
            y1="130"
            x2="190"
            y2="98"
            stroke="#F0F0F5"
            stroke-width="5"
            stroke-linecap="round"
        />

        <!-- Left plate (orange) -->
        <rect x="62" y="115" width="16" height="30" rx="4" fill="#F97316" />
        <rect x="48" y="119" width="14" height="22" rx="3" fill="#FB923C" />
        <!-- Right plate -->
        <rect x="188" y="83" width="16" height="30" rx="4" fill="#F97316" />
        <rect x="204" y="87" width="14" height="22" rx="3" fill="#FB923C" />

        <!-- Motion lines (pulling action) -->
        <line
            x1="98"
            y1="118"
            x2="86"
            y2="118"
            stroke="rgba(249,115,22,0.3)"
            stroke-width="2"
            stroke-linecap="round"
            stroke-dasharray="4 3"
        />
        <line
            x1="98"
            y1="124"
            x2="82"
            y2="124"
            stroke="rgba(249,115,22,0.2)"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-dasharray="4 3"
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
            REMO CON BARRA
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
