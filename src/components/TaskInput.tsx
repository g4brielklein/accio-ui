import { PlusCircleIcon } from "@phosphor-icons/react";

import styles from './TaskInput.module.css';

export function TaskInput() {
    return (
        <form className={styles.taskInput}>
            <input
                className={styles.inputField}
                type="text"
                placeholder="Add a new task"
            />
            <button
                className={styles.inputButton}
                type="submit"
            >
                Create
                <PlusCircleIcon size={16} />
            </button>
        </form>
    )
}
