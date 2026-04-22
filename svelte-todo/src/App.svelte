<script>
  import { tick } from "svelte";

  function makeTasks(count) {
    const priorities = ["Low", "Medium", "High"];
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      name: `Task ${i + 1}`,
      priority: priorities[i % 3],
    }));
  }

  let tasks = [];
  let taskName = "";
  let priority = "Medium";
  let editingId = null;

  async function logTimedUpdate(label, updater) {
    const start = performance.now();
    updater();
    await tick();
    const end = performance.now();
    console.log(`${label}: ${(end - start).toFixed(2)} ms`);
  }

  function addTask() {
    if (!taskName.trim()) return;

    tasks = [
      ...tasks,
      {
        id: Date.now(),
        name: taskName,
        priority,
      },
    ];

    taskName = "";
    priority = "Medium";
  }

  function startEdit(task) {
    editingId = task.id;
    taskName = task.name;
    priority = task.priority;
  }

  function updateTask() {
    tasks = tasks.map((task) =>
      task.id === editingId
        ? { ...task, name: taskName, priority }
        : task
    );

    editingId = null;
    taskName = "";
    priority = "Medium";
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
  }

  function loadTasks(count) {
    logTimedUpdate(`Initial render (${count} tasks)`, () => {
      tasks = makeTasks(count);
    });
  }

  function update50Tasks() {
    logTimedUpdate("Update 50 tasks", () => {
      tasks = tasks.map((task, index) =>
        index < 50
          ? { ...task, name: `${task.name} Updated`, priority: "High" }
          : task
      );
    });
  }

  function delete50Tasks() {
    logTimedUpdate("Delete 50 tasks", () => {
      tasks = tasks.slice(50);
    });
  }
</script>

<svelte:head>
  <title>Svelte To-Do Benchmark</title>
</svelte:head>

<div class="container">
  <h1>Svelte To-Do Benchmark</h1>

  <div class="controls">
    <input bind:value={taskName} type="text" placeholder="Task name" />

    <select bind:value={priority}>
      <option>Low</option>
      <option>Medium</option>
      <option>High</option>
    </select>

    {#if editingId}
      <button on:click={updateTask}>Update Task</button>
    {:else}
      <button on:click={addTask}>Add Task</button>
    {/if}
  </div>

  <div class="benchmarks">
    <button on:click={() => loadTasks(100)}>Render 100</button>
    <button on:click={() => loadTasks(500)}>Render 500</button>
    <button on:click={() => loadTasks(1000)}>Render 1000</button>
    <button on:click={update50Tasks}>Update 50</button>
    <button on:click={delete50Tasks}>Delete 50</button>
  </div>

  <ul class="task-list">
    {#each tasks as task (task.id)}
      <li class="task-item">
        <span>{task.name} - <strong>{task.priority}</strong></span>
        <div>
          <button on:click={() => startEdit(task)}>Edit</button>
          <button on:click={() => deleteTask(task.id)}>Delete</button>
        </div>
      </li>
    {/each}
  </ul>
</div>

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