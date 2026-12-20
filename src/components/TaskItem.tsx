import { TrashIcon, CircleIcon, CheckCircleIcon } from "@phosphor-icons/react";

import styles from './TaskItem.module.css';

export interface Task {
    id: string;
    title: string;
    isDone: boolean;
}

interface TaskItemProps {
    task: Task
    onDoneToggleTask: (taskId: string) => void
    onDeleteTask: (taskId: string) => void
}

export function TaskItem(props: TaskItemProps) {
    const { task, onDoneToggleTask, onDeleteTask } = props;

    function handleDoneToggleTask() {
        onDoneToggleTask(task.id);
    }

    function handleDeleteTask() {
        onDeleteTask(task.id);
    }

    return (
        <div className={`${styles.taskItem} ${task.isDone ? styles.done : ''}`}>
            <div className={styles.taskInfo}>
                <button
                    onClick={handleDoneToggleTask}
                >
                    { !task.isDone && <CircleIcon className={styles.undoneTaskButtonIcon} size={24} color="var(--blue)" /> }
                    { task.isDone && <CheckCircleIcon className={styles.doneTaskButtonIcon} size={24} color="var(--purple-dark)" weight="fill" /> }
                </button>
                <p className={styles.taskTitle}>{task.title}</p>
            </div>
            <button
                onClick={handleDeleteTask}
            >
                <TrashIcon
                    size={24}
                    color="var(--grey-300)"
                    className={styles.deleteButtonIcon}
                />
            </button>
        </div>
    )
}
