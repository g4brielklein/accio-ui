import { useState } from 'react';

import styles from './TaskList.module.css';

export function TaskList() {
    const [tasksCount, setTasksCount] = useState(5);
    const [doneTasksCount, setDoneTasksCount] = useState(2);

    return (
        <main className={styles.taskList}>
            <header>
                <div className={styles.listInfo}>
                    <p>Created tasks</p>
                    <span>{tasksCount}</span>
                </div>
                <div className={styles.listInfo}>
                    <p>Done</p>
                    <span>{doneTasksCount} of {tasksCount}</span>
                </div>
            </header>
        </main>
    )
}
