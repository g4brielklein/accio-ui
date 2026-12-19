import styles from './TaskItem.module.css';

export function TaskItem(props) {
    const { task } = props;

    return (
        <div className={styles.taskItem}>
            <p className={styles.taskTitle}>{task.title}</p>
        </div>
    )
}
