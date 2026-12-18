'use client';

import styles from './login-form.module.css';
import { lusitana } from '@/ui/fonts';
import {
  AtSymbolIcon,
  KeyIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { SubmitButton } from '@/ui/buttons';
import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';
import { useSearchParams } from 'next/navigation';

export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

  return (
    <form action={formAction} className={styles.form}>
      <div className={styles.surface}>
        <h1 className={`${lusitana.className} ${styles.title}`}>
          Please log in to continue.
        </h1>
        <div className={styles.fields}>
          <div>
            <label
              className={styles.label}
              htmlFor="email"
            >
              Email
            </label>
            <div className={styles.inputWrapper}>
              <input
                className={styles.input}
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                required
              />
              <AtSymbolIcon className={styles.inputIcon} />
            </div>
          </div>
          <div className={styles.passwordField}>
            <label
              className={styles.label}
              htmlFor="password"
            >
              Password
            </label>
            <div className={styles.inputWrapper}>
              <input
                className={styles.input}
                id="password"
                type="password"
                name="password"
                placeholder="Enter password"
                required
                minLength={6}
              />
              <KeyIcon className={styles.inputIcon} />
            </div>
          </div>
        </div>
        <input type="hidden" name="redirectTo" value={callbackUrl} />
        <SubmitButton className={styles.submit} aria-disabled={isPending}>
          Log in <ArrowRightIcon className={styles.submitIcon} />
        </SubmitButton>
        <div
          className={styles.feedback}
          aria-live="polite"
          aria-atomic="true"
        >
          {errorMessage && (
            <>
              <ExclamationCircleIcon className={styles.errorIcon} />
              <p className={styles.error}>{errorMessage}</p>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
