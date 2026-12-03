import styles from './header.module.css';

export default function Header({ title }: { title: string }) {
  return (
    <div className={styles.container}>
      <h1>{title}</h1>
    </div>
  );
}
