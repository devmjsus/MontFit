import { createRouter, createWebHashHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import UpperBodyView from "@/views/UpperBodyView.vue";
import BackView from "@/views/BackView.vue";
import LowerBodyView from "@/views/LowerBodyView.vue";
import NutritionView from "@/views/NutritionView.vue";
import RecoveryView from "@/views/RecoveryView.vue";

const routes: RouteRecordRaw[] = [
    { path: "/", name: "home", component: HomeView },
    { path: "/tren-superior", name: "upper", component: UpperBodyView },
    { path: "/parte-posterior", name: "back", component: BackView },
    { path: "/tren-inferior", name: "lower", component: LowerBodyView },
    { path: "/nutricion", name: "nutrition", component: NutritionView },
    { path: "/descanso", name: "recovery", component: RecoveryView },
];

const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior: () => ({ top: 0 }),
});

export default router;
