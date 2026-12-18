import type { ComponentProps, ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import { PlusIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import styles from './buttons.module.css';

type CreateLinkProps = ComponentProps<typeof Link>;
type SubmitButtonProps = ComponentProps<'button'>;

export function CreateLink({ children, className, ...rest }: CreateLinkProps) {
  return (
    <Link {...rest} className={clsx(styles.primary, className)}>
      {children}
      <PlusIcon className={styles.icon} />
    </Link>
  );
}

export function SubmitButton({ children, className, type = 'submit', ...rest }: SubmitButtonProps) {
  return (
    <button {...rest} type={type} className={clsx(styles.primary, className)}>
      {children}
    </button>
  );
}
