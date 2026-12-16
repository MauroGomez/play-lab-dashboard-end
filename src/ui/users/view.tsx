import type { UsersTableType } from '@/model/definitions';
import Header from '@/ui/header';
import Search from '@/ui/search';
import UsersTable from './table';
import styles from './view.module.css';

export default function UsersView({ users }: { users: UsersTableType[] }) {
  return (
    <main className={styles.container}>
      <Header title="Users" />
      <div className={styles.toolbar}>
        <Search placeholder="Search users..." />
      </div>
      <UsersTable users={users} />
    </main>
  );
}
