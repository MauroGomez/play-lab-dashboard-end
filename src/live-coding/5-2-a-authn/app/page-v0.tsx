import styles from '@/app/page.module.css';
import Logo from '@/ui/logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { lusitana } from '@/ui/fonts';
import Image from 'next/image';

export default function Page() {
  return (
    <main className={styles.main}>
      <div className={styles.logoBanner}>
        <Logo />
      </div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <p
            className={`${lusitana.className} ${styles.description}`}
          >
            <strong>Welcome to PlayLab.</strong> This is the example for the{' '}
            <a href="https://nextjs.org/learn/" className={styles.courseLink}>
              LTW Course.
            </a>
          </p>
          <Link
            href="/dashboard"
            className={styles.loginButton}
          >
            <span>Open dashboard</span> <ArrowRightIcon className={styles.loginIcon} />
          </Link>

        </div>
        <div className={styles.preview}>
          {/* Add Hero Images Here */}
          <Image
            src="/hero-desktop.png"
            width={1000}
            height={760}
            alt="Screenshots of the dashboard project showing desktop version"
            className={styles.desktopPreview}
          />
          <Image
            src="/hero-mobile.png"
            width={560}
            height={620}
            alt="Screenshot of the dashboard project showing mobile version"
            className={styles.mobilePreview}
          />
        </div>
      </div>
    </main>
  );
}
