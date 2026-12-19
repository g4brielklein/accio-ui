import { useState } from 'react';

import { TaskItem, type Task } from './TaskItem';
import { EmptyState } from './EmptyState';

import styles from './TaskList.module.css';

const tasks: Task[] = [ 
    {
        id: crypto.randomUUID(),
        title: 'Create TaskInput component',
        isDone: false,
    },
    {
        id: crypto.randomUUID(),
        title: 'Create TaskList component with a big title to see how the task card behaves when the title is bigger then one line only ',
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
                { !tasks.length && <EmptyState /> }
                {
                    !!tasks.length &&
                    tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                        />
                    ))
                }
            </div>
        </main>
    )
}
