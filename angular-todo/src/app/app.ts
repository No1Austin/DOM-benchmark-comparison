import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  name: string;
  priority: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  tasks: Task[] = [];
  taskName = '';
  priority = 'Medium';
  editingId: number | null = null;

  makeTasks(count: number): Task[] {
    const priorities = ['Low', 'Medium', 'High'];
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      name: `Task ${i + 1}`,
      priority: priorities[i % 3]
    }));
  }

  async logTimedUpdate(label: string, updater: () => void) {
    const start = performance.now();
    updater();
    await new Promise(resolve => setTimeout(resolve, 0));
    const end = performance.now();
    console.log(`${label}: ${(end - start).toFixed(2)} ms`);
  }

  addTask() {
    if (!this.taskName.trim()) return;

    this.tasks = [
      ...this.tasks,
      {
        id: Date.now(),
        name: this.taskName,
        priority: this.priority
      }
    ];

    this.taskName = '';
    this.priority = 'Medium';
  }

  startEdit(task: Task) {
    this.editingId = task.id;
    this.taskName = task.name;
    this.priority = task.priority;
  }

  updateTask() {
    this.tasks = this.tasks.map(task =>
      task.id === this.editingId
        ? { ...task, name: this.taskName, priority: this.priority }
        : task
    );

    this.editingId = null;
    this.taskName = '';
    this.priority = 'Medium';
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  loadTasks(count: number) {
    this.logTimedUpdate(`Initial render (${count} tasks)`, () => {
      this.tasks = this.makeTasks(count);
    });
  }

  update50Tasks() {
    this.logTimedUpdate('Update 50 tasks', () => {
      this.tasks = this.tasks.map((task, index) =>
        index < 50
          ? { ...task, name: `${task.name} Updated`, priority: 'High' }
          : task
      );
    });
  }

  delete50Tasks() {
    this.logTimedUpdate('Delete 50 tasks', () => {
      this.tasks = this.tasks.slice(50);
    });
  }
}