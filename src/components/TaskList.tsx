import { useState } from 'react';

import { TaskItem, type Task } from './TaskItem';
import { EmptyState } from './EmptyState';

import styles from './TaskList.module.css';

interface TaskListProps {
    tasks: Task[];
    doneToggleTask: (taskId: string) => void;
}

export function TaskList(props: TaskListProps) {
    const { tasks, doneToggleTask } = props;

    const [doneTasksCount, setDoneTasksCount] = useState(2);

    const tasksCount = tasks.length;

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
                            onDoneToggleTask={doneToggleTask}
                        />
                    ))
                }
            </div>
        </main>
    )
}
