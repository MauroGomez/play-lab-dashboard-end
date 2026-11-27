import styles from './header.module.css';
import { lusitana } from "@/ui/fonts";

export default function Header({ title }: { title: string }) {
    return (
        <div className={styles.header}>
            <h1 className={` ${styles.title} ${lusitana.className}`}>{title}</h1>
        </div>
    );
}