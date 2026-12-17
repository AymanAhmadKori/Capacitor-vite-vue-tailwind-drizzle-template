<script setup lang="ts">
import { RouterView, useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <router-view />
  <div v-if="route.name !== 'tasks'">
    <router-link to="tasks">Go to tasks</router-link>
  </div>
</template>
