import styles from './EmptyState.module.css';

export function EmptyState() {
    return <div className={styles.emptyState}>
        <strong>You don't have created tasks yet</strong>
    </div>
}
