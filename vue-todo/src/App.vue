<script setup>
import { ref, nextTick } from "vue";

function makeTasks(count) {
  const priorities = ["Low", "Medium", "High"];
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Task ${i + 1}`,
    priority: priorities[i % 3],
  }));
}

const tasks = ref([]);
const taskName = ref("");
const priority = ref("Medium");
const editingId = ref(null);

async function logTimedUpdate(label, updater) {
  const start = performance.now();
  updater();
  await nextTick();
  const end = performance.now();
  console.log(`${label}: ${(end - start).toFixed(2)} ms`);
}

function addTask() {
  if (!taskName.value.trim()) return;

  tasks.value.push({
    id: Date.now(),
    name: taskName.value,
    priority: priority.value,
  });

  taskName.value = "";
  priority.value = "Medium";
}

function startEdit(task) {
  editingId.value = task.id;
  taskName.value = task.name;
  priority.value = task.priority;
}

function updateTask() {
  tasks.value = tasks.value.map((task) =>
    task.id === editingId.value
      ? { ...task, name: taskName.value, priority: priority.value }
      : task
  );

  editingId.value = null;
  taskName.value = "";
  priority.value = "Medium";
}

function deleteTask(id) {
  tasks.value = tasks.value.filter((task) => task.id !== id);
}

function loadTasks(count) {
  logTimedUpdate(`Initial render (${count} tasks)`, () => {
    tasks.value = makeTasks(count);
  });
}

function update50Tasks() {
  logTimedUpdate("Update 50 tasks", () => {
    tasks.value = tasks.value.map((task, index) =>
      index < 50
        ? { ...task, name: `${task.name} Updated`, priority: "High" }
        : task
    );
  });
}

function delete50Tasks() {
  logTimedUpdate("Delete 50 tasks", () => {
    tasks.value = tasks.value.slice(50);
  });
}
</script>

<template>
  <div class="container">
    <h1>Vue To-Do Benchmark</h1>

    <div class="controls">
      <input v-model="taskName" type="text" placeholder="Task name" />

      <select v-model="priority">
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button v-if="editingId" @click="updateTask">Update Task</button>
      <button v-else @click="addTask">Add Task</button>
    </div>

    <div class="benchmarks">
      <button @click="loadTasks(100)">Render 100</button>
      <button @click="loadTasks(500)">Render 500</button>
      <button @click="loadTasks(1000)">Render 1000</button>
      <button @click="update50Tasks">Update 50</button>
      <button @click="delete50Tasks">Delete 50</button>
    </div>

    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item">
        <span>{{ task.name }} - <strong>{{ task.priority }}</strong></span>
        <div>
          <button @click="startEdit(task)">Edit</button>
          <button @click="deleteTask(task.id)">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style>
.container {
  max-width: 900px;
  margin: 20px auto;
  font-family: Arial, sans-serif;
}

.controls,
.benchmarks {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

input,
select,
button {
  padding: 8px;
}

.task-list {
  list-style: none;
  padding: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ccc;
  padding: 10px;
  margin-bottom: 8px;
}
</style>
