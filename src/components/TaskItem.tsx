import { TrashIcon, CircleIcon, CheckCircleIcon } from "@phosphor-icons/react";

import styles from './TaskItem.module.css';

export interface Task {
    id: string;
    title: string;
    isDone: boolean;
}

interface TaskItemProps {
    task: Task
}

export function TaskItem(props: TaskItemProps) {
    const { task } = props;

    return (
        <div className={styles.taskItem}>
            <div className={styles.taskInfo}>
                <button>
                    <CircleIcon size={24} color="var(--blue)" />
                </button>
                <p className={styles.taskTitle}>{task.title}</p>
            </div>
            <button>
                <TrashIcon size={24} color="var(--grey-300)" />
            </button>
        </div>
    )
}
