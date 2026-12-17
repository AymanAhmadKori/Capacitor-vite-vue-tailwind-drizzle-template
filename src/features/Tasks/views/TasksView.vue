<template>
  <h1>Tasks View</h1>

  <div class="flex gap-2 p-2 flex-col border-2 border-solid rounded-2xl">
    <div class="flex gap-3">
      <input v-model="title" type="text" class="border-2" />
      <button @click="saveTask">Save</button>
    </div>

    <div class="flex flex-col gap-0.5">
      <p>Tasks</p>
      <ul>
        <template v-for="task in allTasks">
          <li>{{ task.title }}</li>
        </template>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { db } from "@db";
import { Tasks } from "@db/schema";
import { onMounted, ref } from "vue";

const title = ref<string>("");
async function saveTask() {
  await db.insert(Tasks).values({
    title: title.value,
  });

  loadAll();
}

const allTasks = ref<Array<typeof Tasks.$inferSelect>>([]);
async function loadAll() {
  allTasks.value = await db.select().from(Tasks);
  console.log(allTasks.value);
}
onMounted(() => loadAll());
</script>
