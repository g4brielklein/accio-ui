import styles from './EmptyState.module.css';

import emptyState from '../assets/empty-state.svg';

export function EmptyState() {
    return <div className={styles.emptyState}>
        <img src={emptyState} />
        <div className={styles.emptyStateInfos}>
            <strong>You don't have created tasks yet</strong>
            <p>Create tasks and organize your ToDo</p>
        </div>
    </div>
}
