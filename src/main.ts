import { createApp } from "vue";
import App from "./App.vue";
import { initDatabase } from "@db";
import "./style.css";
import router from "./router/index.ts";
import { Capacitor } from "@capacitor/core";
import { defineCustomElements } from "jeep-sqlite/loader";

// Init database & run migrations
if (Capacitor.getPlatform() === "web") {
  defineCustomElements(window);
}
await initDatabase();

console.log(Capacitor.getPlatform());

// Create View App
createApp(App).use(router).mount("#app");
