import { useState } from 'react';

import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';

import type { Task } from './components/TaskItem';

import './global.css';
import styles from './App.module.css';

export function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  function addTask(newTaskProps: Task) {
    setTasks([...tasks, newTaskProps])
  }

  return (
    <div className={styles.app}>
      <Header />

      <div className={styles.taskInputWrapper}>
        <TaskInput onAddTask={addTask} />
      </div>

      <div className={styles.taskListWrapper}>
        <TaskList tasks={tasks} />
      </div>
    </div>
  )
}
