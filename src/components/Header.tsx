import styles from './Header.module.css';

import accioLogo from '../assets/accio-logo.svg'

export function Header() {
    return (
        <header className={styles.header}>
            <img className={styles.logo} src={accioLogo} />
            <h1>accio</h1>
        </header>
    )
}
