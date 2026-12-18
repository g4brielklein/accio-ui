import { useState } from 'react';

import styles from './TaskList.module.css';

const tasks = [ 
    {
        id: crypto.randomUUID(),
        title: 'Create TaskInput component',
        isDone: false,
    },
    {
        id: crypto.randomUUID(),
        title: 'Create TaskList component',
        isDone: false,
    },
    {
        id: crypto.randomUUID(),
        title: 'Create TaskItem component',
        isDone: false,
    }
];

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
                <div className={`${styles.listInfo} ${styles.secondary}`}>
                    <p>Done</p>
                    <span>{doneTasksCount} of {tasksCount}</span>
                </div>
            </header>
            <div className={styles.tasksContainer}>
                {
                    tasks.map(task => (
                        <div 
                            key={task.id}
                            style={{background: 'var(--grey-500)', borderRadius: '8px', padding: '1rem'}}
                        >{task.title}</div>)
                    )
                }
            </div>
        </main>
    )
}
