import { createRouter, createWebHashHistory } from "vue-router";
import TasksView from "../features/Tasks/views/TasksView.vue";

export type RouteName = (typeof routes)[number]["name"];
const routes = [
  // Home
  {
    path: "/tasks",
    name: "tasks",
    component: TasksView,
  },
] as const;

const router = createRouter({
  history: createWebHashHistory("./"),
  routes,
});

export default router;
