<!-- IllustrationRecovery.vue — Nanobanana person sleeping with ZZZs -->
<template>
    <svg
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="section-illustration"
        role="img"
        aria-label="Ilustración descanso — sueño y recuperación"
    >
        <!-- Bed frame -->
        <rect
            x="40"
            y="130"
            width="240"
            height="16"
            rx="8"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="1.5"
        />
        <!-- Headboard -->
        <rect
            x="220"
            y="106"
            width="60"
            height="40"
            rx="10"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.07)"
            stroke-width="1.5"
        />
        <!-- Bed feet -->
        <rect
            x="52"
            y="146"
            width="10"
            height="20"
            rx="4"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.05)"
            stroke-width="1"
        />
        <rect
            x="258"
            y="146"
            width="10"
            height="20"
            rx="4"
            fill="#1E1E26"
            stroke="rgba(255,255,255,0.05)"
            stroke-width="1"
        />

        <!-- Pillow -->
        <rect
            x="210"
            y="110"
            width="56"
            height="26"
            rx="10"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.09)"
            stroke-width="1.5"
        />

        <!-- Blanket / body shape -->
        <path
            d="M60 130 Q100 108 160 112 Q220 116 248 122 L248 130 Z"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="1"
        />
        <!-- Blanket fold detail -->
        <path
            d="M60 126 Q120 114 200 118"
            stroke="rgba(255,255,255,0.06)"
            stroke-width="1.5"
            stroke-linecap="round"
        />

        <!-- Person's head on pillow -->
        <circle
            cx="236"
            cy="118"
            r="17"
            fill="#2A2A32"
            stroke="rgba(255,255,255,0.13)"
            stroke-width="1.5"
        />
        <!-- Closed eyes (sleeping) -->
        <path
            d="M228 116 Q232 119 236 116"
            stroke="rgba(255,255,255,0.4)"
            stroke-width="1.5"
            stroke-linecap="round"
        />
        <path
            d="M236 116 Q240 119 244 116"
            stroke="rgba(255,255,255,0.4)"
            stroke-width="1.5"
            stroke-linecap="round"
        />
        <!-- Small smile -->
        <path
            d="M232 122 Q236 125 240 122"
            stroke="rgba(255,255,255,0.25)"
            stroke-width="1"
            stroke-linecap="round"
        />

        <!-- ZZZ letters (purple toned — sleep) -->
        <text
            x="198"
            y="96"
            font-size="18"
            fill="#A78BFA"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
            opacity="0.9"
        >
            Z
        </text>
        <text
            x="178"
            y="76"
            font-size="14"
            fill="#A78BFA"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
            opacity="0.6"
        >
            Z
        </text>
        <text
            x="163"
            y="58"
            font-size="10"
            fill="#A78BFA"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
            opacity="0.35"
        >
            Z
        </text>

        <!-- Moon icon -->
        <path
            d="M100 52 Q84 66 90 84 Q100 96 116 88 Q92 86 92 68 Q92 56 100 52Z"
            fill="#A78BFA"
            opacity="0.6"
        />

        <!-- Stars -->
        <circle cx="68" cy="72" r="2" fill="#A78BFA" opacity="0.5" />
        <circle cx="136" cy="44" r="2.5" fill="#A78BFA" opacity="0.4" />
        <circle cx="152" cy="66" r="1.5" fill="#F0F0F5" opacity="0.3" />
        <circle cx="84" cy="52" r="1.5" fill="#F0F0F5" opacity="0.3" />

        <!-- GH label (growth hormone) -->
        <rect
            x="42"
            y="94"
            width="42"
            height="22"
            rx="6"
            fill="#1E1E26"
            stroke="rgba(167,139,250,0.3)"
            stroke-width="1"
        />
        <text
            x="63"
            y="104"
            text-anchor="middle"
            font-size="7"
            fill="#A78BFA"
            font-family="Inter"
            letter-spacing="0.04em"
            font-weight="600"
        >
            HORMONA
        </text>
        <text
            x="63"
            y="113"
            text-anchor="middle"
            font-size="8"
            fill="rgba(255,255,255,0.6)"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
        >
            GH↑
        </text>

        <text
            x="160"
            y="196"
            text-anchor="middle"
            font-size="10"
            fill="rgba(255,255,255,0.2)"
            font-family="Inter, sans-serif"
            letter-spacing="0.1em"
        >
            SUEÑO Y RECUPERACIÓN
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
