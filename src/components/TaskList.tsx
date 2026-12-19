import { TaskItem, type Task } from './TaskItem';
import { EmptyState } from './EmptyState';

import styles from './TaskList.module.css';

interface TaskListProps {
    tasks: Task[];
    doneToggleTask: (taskId: string) => void;
    deleteTask: (taskId: string) => void;
}

export function TaskList(props: TaskListProps) {
    const { tasks, doneToggleTask, deleteTask } = props;

    const tasksCount = tasks.length;
    const doneTasksCount = tasks.filter(task => task.isDone).length;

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
                { !tasksCount && <EmptyState /> }
                {
                    !!tasksCount &&
                    tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onDoneToggleTask={doneToggleTask}
                            onDeleteTask={deleteTask}
                        />
                    ))
                }
            </div>
        </main>
    )
}
