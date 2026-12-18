import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';

import './global.css';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.app}>
      <Header />

      <div className={styles.taskInputWrapper}>
        <TaskInput />
      </div>

      <div className={styles.taskListWrapper}>
        <TaskList />
      </div>
    </div>
  )
}
