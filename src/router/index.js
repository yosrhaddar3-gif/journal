import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Journal from "../views/Journal.vue";

const routes = [
  { path: "/", name: "dashboard", component: Dashboard },
  { path: "/journal", name: "journal", component: Journal },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});

