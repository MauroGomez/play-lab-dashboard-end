import type { ComponentProps } from 'react';
import Link from 'next/link';
import { ArrowPathIcon, PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import styles from './buttons.module.css';

type CreateLinkProps = ComponentProps<typeof Link>;
type SubmitButtonProps = ComponentProps<'button'>;
type EditLinkProps = ComponentProps<typeof Link>;
type DeleteButtonProps = ComponentProps<'button'> & {
  inProgress?: boolean;
};

export function CreateLink({ children, className, 'aria-label': label, ...rest }: CreateLinkProps) {
  return (
    <Link
      {...rest}
      className={clsx(styles.primary, styles.create, className)}
      aria-label={label ?? (typeof children === 'string' ? children : undefined)}
    >
      <span className={styles.createLabel}>{children}</span>
      <PlusIcon className={styles.icon} aria-hidden="true" />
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

export function EditLink({ children = 'Edit', className, ...rest }: EditLinkProps) {
  return (
    <Link {...rest} className={clsx(styles.action, className)}>
      <PencilIcon className={styles.icon} aria-hidden="true" />
      <span className={styles.srOnly}>{children}</span>
    </Link>
  );
}

export function DeleteButton({
  children,
  className,
  type = 'button',
  inProgress = false,
  ...rest
}: DeleteButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={clsx(styles.action, className)}
    >
      {inProgress ? (
        <ArrowPathIcon className={clsx(styles.icon, styles.spinner)} aria-hidden="true" />
      ) : (
        <TrashIcon className={styles.icon} aria-hidden="true" />
      )}
      <span className={styles.srOnly}>{children ?? (inProgress ? 'Deleting...' : 'Delete')}</span>
    </button>
  );
}
