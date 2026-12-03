import styles from './page.module.css';
import Logo from '@/ui/logo';
import LoginForm from '@/ui/login-form';
import { Suspense } from 'react';

export default function LoginPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.logoBanner}>
          <div className={styles.logo}>
            <Logo />
          </div>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
