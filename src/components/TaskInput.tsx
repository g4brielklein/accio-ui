import { useState, type ChangeEvent, type MouseEvent } from "react";

import { PlusCircleIcon } from "@phosphor-icons/react";

import type { Task } from "./TaskItem";

import styles from './TaskInput.module.css';

interface TaskInputProps {
    onAddTask: (newTask: Task) => void,
}

export function TaskInput(props: TaskInputProps) {
    const { onAddTask } = props;

    const [taskTitle, setTaskTitle] = useState('');

    function handleAddTask(event: MouseEvent) {
        event?.preventDefault();

        if (!taskTitle) return

        const newTaskProps = {
            id: crypto.randomUUID(),
            title: taskTitle,
            isDone: false,
        };

        onAddTask(newTaskProps);
        setTaskTitle('');
    }

    function handleChangeTaskTitle(event: ChangeEvent<HTMLInputElement>) {
        setTaskTitle(event?.target?.value)
    }

    return (
        <form className={styles.taskInput}>
            <input
                className={`${styles.inputField} ${taskTitle ? styles.filled : ''}`}
                type="text"
                placeholder="Add a new task"
                value={taskTitle}
                onChange={handleChangeTaskTitle}
            />
            <button
                className={styles.inputButton}
                type="submit"
                onClick={handleAddTask}
            >
                Create
                <PlusCircleIcon size={16} />
            </button>
        </form>
    )
}
